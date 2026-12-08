CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
 SELECT (_user_id = auth.uid() OR auth.role() = 'service_role' OR EXISTS (
   SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
 )) AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Patch existing functions without changing their return contracts.
DO $patch$
DECLARE def text; before text; after text; name text;
BEGIN
 FOR name IN SELECT unnest(ARRAY['faculty_search_student_by_index','faculty_add_to_watchlist']) LOOP
   SELECT pg_get_functiondef(p.oid) INTO def FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.proname=name;
   before := def;
   def := replace(def, 'NULLIF(TRIM(LOWER(university_name)), '''')', 'NULLIF(TRIM(LOWER(university_domain)), '''')');
   def := replace(def, 'lower(trim(p.university_name)) = _uni', 'lower(trim(p.university_domain)) = _uni');
   IF name = 'faculty_search_student_by_index' THEN
     def := replace(def, 'IF _uni IS NULL THEN', 'IF _uni IS NULL OR NOT public.is_academic_domain(_uni) THEN');
   ELSE
     def := replace(def, 'IF _faculty_uni IS NULL THEN', 'IF _faculty_uni IS NULL OR NOT public.is_academic_domain(_faculty_uni) THEN');
   END IF;
   IF def = before OR position('LOWER(university_name)' in def) > 0 THEN RAISE EXCEPTION 'Faculty patch did not match: %', name; END IF;
   EXECUTE def;
 END LOOP;
 SELECT pg_get_functiondef('public.faculty_get_student_detail(uuid)'::regprocedure) INTO def;
 before := 'SELECT university_domain INTO _domain FROM public.profiles WHERE id = _uid;';
 after := before || E'\n  IF NULLIF(trim(_domain), '''') IS NULL OR NOT public.is_academic_domain(_domain) OR NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = _student_user_id AND p.user_type = ''student'' AND p.university_domain = _domain) THEN RAISE EXCEPTION ''Student is outside your authorized university''; END IF;';
 IF position(before in def) = 0 THEN RAISE EXCEPTION 'Faculty detail patch did not match'; END IF;
 EXECUTE replace(def, before, after);
 SELECT pg_get_functiondef('public.faculty_list_watchlist()'::regprocedure) INTO def;
 IF position(before in def) = 0 THEN RAISE EXCEPTION 'Faculty list patch did not match'; END IF;
 EXECUTE replace(def, before, before || E'\n  IF NULLIF(trim(_domain), '''') IS NULL OR NOT public.is_academic_domain(_domain) THEN RETURN; END IF;');
 SELECT pg_get_functiondef('public.redeem_promo_code(text)'::regprocedure) INTO def;
 before := 'IF r.created_by IS NOT NULL AND r.created_by = _uid THEN';
 after := 'IF r.created_by = _uid OR (r.created_by IS NULL AND public.has_role(_uid, ''admin''::public.app_role)) THEN';
 IF position(before in def) = 0 THEN RAISE EXCEPTION 'Promo patch did not match'; END IF;
 EXECUTE replace(def, before, after);
END $patch$;

CREATE OR REPLACE FUNCTION public.enforce_promo_creator()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF auth.uid() IS NOT NULL THEN
   IF TG_OP = 'INSERT' THEN NEW.created_by := auth.uid();
   ELSIF NEW.created_by IS DISTINCT FROM OLD.created_by THEN RAISE EXCEPTION 'Promo creator cannot be changed';
   END IF;
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.enforce_promo_creator() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER enforce_promo_creator BEFORE INSERT OR UPDATE ON public.promo_codes FOR EACH ROW EXECUTE FUNCTION public.enforce_promo_creator();

CREATE OR REPLACE FUNCTION public.enforce_paid_boost_activation()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF auth.uid() IS NOT NULL AND NEW.tier = 'research_boost' AND NEW.is_active AND NOT EXISTS (
   SELECT 1 FROM public.research_boosts b WHERE b.survey_id = NEW.id AND b.user_id = NEW.creator_id
     AND b.status = 'active' AND b.activated_at IS NOT NULL AND b.expires_at > now()
 ) THEN RAISE EXCEPTION 'Complete Boost payment before activating this survey';
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.enforce_paid_boost_activation() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER z_enforce_paid_boost_activation BEFORE INSERT OR UPDATE ON public.surveys FOR EACH ROW EXECUTE FUNCTION public.enforce_paid_boost_activation();

-- Regression checks operate on temporary copies, never production records.
DO $tests$
DECLARE caller uuid := gen_random_uuid(); target uuid; expected_role public.app_role; failed boolean; claims text; uid_setting text; role_setting text;
BEGIN
 claims := current_setting('request.jwt.claims', true); uid_setting := current_setting('request.jwt.claim.sub', true); role_setting := current_setting('request.jwt.claim.role', true);
 SELECT user_id, role INTO target, expected_role FROM public.user_roles LIMIT 1;
 PERFORM set_config('request.jwt.claims', jsonb_build_object('sub',caller,'role','authenticated')::text,true);
 PERFORM set_config('request.jwt.claim.sub',caller::text,true); PERFORM set_config('request.jwt.claim.role','authenticated',true);
 IF target IS NOT NULL AND public.has_role(target,expected_role) IS TRUE THEN RAISE EXCEPTION 'Role enumeration regression'; END IF;
 IF target IS NOT NULL THEN
   PERFORM set_config('request.jwt.claim.sub',target::text,true);
   PERFORM set_config('request.jwt.claims',jsonb_build_object('sub',target,'role','authenticated')::text,true);
   IF public.has_role(target,expected_role) IS NOT TRUE THEN RAISE EXCEPTION 'Own role lookup regression'; END IF;
 END IF;
 PERFORM set_config('request.jwt.claim.sub',caller::text,true);
 PERFORM set_config('request.jwt.claims',jsonb_build_object('sub',caller,'role','authenticated')::text,true);
 CREATE TEMP TABLE security_test_promo (LIKE public.promo_codes INCLUDING DEFAULTS) ON COMMIT DROP;
 CREATE TRIGGER test_creator BEFORE INSERT OR UPDATE ON security_test_promo FOR EACH ROW EXECUTE FUNCTION public.enforce_promo_creator();
 INSERT INTO security_test_promo(code,bonus_credits,created_by) VALUES ('SECURITY-TEST',10,gen_random_uuid());
 IF (SELECT created_by FROM security_test_promo LIMIT 1) IS DISTINCT FROM caller THEN RAISE EXCEPTION 'Promo creator attribution regression'; END IF;
 failed := false;
 BEGIN UPDATE security_test_promo SET created_by = gen_random_uuid(); EXCEPTION WHEN raise_exception THEN failed := true; END;
 IF NOT failed THEN RAISE EXCEPTION 'Promo creator immutability regression'; END IF;
 CREATE TEMP TABLE security_test_boost (LIKE public.surveys INCLUDING DEFAULTS) ON COMMIT DROP;
 CREATE TRIGGER test_activation BEFORE INSERT OR UPDATE ON security_test_boost FOR EACH ROW EXECUTE FUNCTION public.enforce_paid_boost_activation();
 failed := false;
 BEGIN
   INSERT INTO security_test_boost(creator_id,university_domain,title,description,questions,tier,is_active) VALUES(caller,'example.edu','Test','Test','[]'::jsonb,'research_boost',true);
 EXCEPTION WHEN raise_exception THEN failed := true; END;
 IF NOT failed THEN RAISE EXCEPTION 'Unpaid Boost insert regression'; END IF;
 INSERT INTO security_test_boost(creator_id,university_domain,title,description,questions,tier,is_active) VALUES(caller,'example.edu','Test','Test','[]'::jsonb,'research_boost',false);
 failed := false;
 BEGIN UPDATE security_test_boost SET is_active=true; EXCEPTION WHEN raise_exception THEN failed := true; END;
 IF NOT failed THEN RAISE EXCEPTION 'Unpaid Boost update regression'; END IF;
 UPDATE security_test_boost SET tier='basic',is_active=true;
 PERFORM set_config('request.jwt.claims',coalesce(claims,''),true); PERFORM set_config('request.jwt.claim.sub',coalesce(uid_setting,''),true); PERFORM set_config('request.jwt.claim.role',coalesce(role_setting,''),true);
END $tests$;