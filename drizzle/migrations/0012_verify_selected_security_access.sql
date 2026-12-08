DO $$
DECLARE f public.profiles; s public.profiles; denied boolean; n integer; target uuid; r public.app_role;
BEGIN
 BEGIN
  PERFORM set_config('request.jwt.claims','{}',true); PERFORM set_config('request.jwt.claim.sub','',true); PERFORM set_config('request.jwt.claim.role','',true);
  SELECT user_id,role INTO target,r FROM public.user_roles LIMIT 1;
  IF target IS NULL THEN RAISE EXCEPTION 'Role fixture missing'; END IF;
  IF public.has_role(target,r) IS DISTINCT FROM false THEN RAISE EXCEPTION 'Signed-out role lookup allowed'; END IF;
  SELECT * INTO f FROM public.profiles p WHERE user_type='student' AND public.is_academic_domain(university_domain) AND nullif(index_number,'') IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.user_roles u WHERE u.user_id=p.id AND u.role='admin') LIMIT 1;
  SELECT * INTO s FROM public.profiles WHERE user_type='student' AND public.is_academic_domain(university_domain) AND university_domain<>f.university_domain AND nullif(index_number,'') IS NOT NULL LIMIT 1;
  IF f.id IS NULL OR s.id IS NULL THEN RAISE EXCEPTION 'School fixtures missing'; END IF;
  INSERT INTO public.user_roles(user_id,role) VALUES(f.id,'faculty') ON CONFLICT DO NOTHING;
  INSERT INTO public.faculty_student_watchlist(faculty_user_id,student_user_id) VALUES(f.id,s.id),(f.id,f.id) ON CONFLICT DO NOTHING;
  PERFORM set_config('request.jwt.claims',jsonb_build_object('sub',f.id,'role','authenticated')::text,true); PERFORM set_config('request.jwt.claim.sub',f.id::text,true); PERFORM set_config('request.jwt.claim.role','authenticated',true);
  IF public.has_role(f.id,'faculty') IS DISTINCT FROM true THEN RAISE EXCEPTION 'Own role lookup broken'; END IF;
  IF public.has_role(target,r) IS DISTINCT FROM false THEN RAISE EXCEPTION 'Other role disclosed'; END IF;
  SELECT count(*) INTO n FROM public.faculty_search_student_by_index(s.index_number) WHERE student_id=s.id;
  IF n<>0 THEN RAISE EXCEPTION 'Cross-campus search exposed student'; END IF;
  SELECT count(*) INTO n FROM public.faculty_search_student_by_index(f.index_number) WHERE student_id=f.id;
  IF n<>1 THEN RAISE EXCEPTION 'Same-campus search broken'; END IF;
  denied:=false;
  BEGIN PERFORM public.faculty_add_to_watchlist(s.id); EXCEPTION WHEN raise_exception THEN IF SQLERRM<>'You can only add students from your own university' THEN RAISE; END IF; denied:=true; END;
  IF NOT denied THEN RAISE EXCEPTION 'Cross-campus watchlist permitted'; END IF;
  denied:=false;
  BEGIN PERFORM * FROM public.faculty_get_student_detail(s.id); EXCEPTION WHEN raise_exception THEN IF SQLERRM<>'Student is outside your authorized university' THEN RAISE; END IF; denied:=true; END;
  IF NOT denied THEN RAISE EXCEPTION 'Stale watchlist exposed detail'; END IF;
  PERFORM * FROM public.faculty_get_student_detail(f.id);
  SELECT count(*) INTO n FROM public.faculty_list_watchlist() WHERE student_id=s.id;
  IF n<>0 THEN RAISE EXCEPTION 'Watchlist exposed cross-campus student'; END IF;
  RAISE EXCEPTION USING ERRCODE='Z0001',MESSAGE='Rollback passed fixtures';
 EXCEPTION WHEN SQLSTATE 'Z0001' THEN NULL;
 END;
END $$;