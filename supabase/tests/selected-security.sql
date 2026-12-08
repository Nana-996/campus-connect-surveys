-- Run with a privileged database connection; the exception rolls back fixtures.
DO $$
DECLARE faculty public.profiles; other_student public.profiles; peer public.profiles;
  denied boolean; n integer; target uuid; target_role public.app_role;
BEGIN
 BEGIN
  PERFORM set_config('request.jwt.claims', '{}', true);
  PERFORM set_config('request.jwt.claim.sub', '', true);
  PERFORM set_config('request.jwt.claim.role', '', true);
  SELECT user_id, role INTO target, target_role FROM public.user_roles LIMIT 1;
  IF target IS NULL THEN RAISE EXCEPTION 'Role fixture missing'; END IF;
  IF public.has_role(target, target_role) IS DISTINCT FROM false THEN RAISE EXCEPTION 'Signed-out role lookup must deny'; END IF;
  SELECT * INTO faculty FROM public.profiles p WHERE user_type='student' AND public.is_academic_domain(university_domain) AND nullif(index_number,'') IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id=p.id AND r.role='admin') LIMIT 1;
  SELECT * INTO other_student FROM public.profiles WHERE user_type='student' AND public.is_academic_domain(university_domain) AND university_domain <> faculty.university_domain AND nullif(index_number,'') IS NOT NULL LIMIT 1;
  IF faculty.id IS NULL OR other_student.id IS NULL THEN RAISE EXCEPTION 'Cross-campus fixtures missing'; END IF;
  SELECT * INTO peer FROM public.profiles WHERE user_type='student' AND university_domain=faculty.university_domain AND nullif(index_number,'') IS NOT NULL LIMIT 1;
  IF peer.id IS NULL THEN RAISE EXCEPTION 'Same-campus fixture missing'; END IF;
  -- Create only temporary role/watchlist fixtures; never edit existing profiles.
  INSERT INTO public.user_roles(user_id,role) VALUES(faculty.id,'faculty') ON CONFLICT DO NOTHING;
  INSERT INTO public.faculty_student_watchlist(faculty_user_id,student_user_id) VALUES(faculty.id,other_student.id),(faculty.id,peer.id) ON CONFLICT DO NOTHING;
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub',faculty.id,'role','authenticated')::text, true);
  PERFORM set_config('request.jwt.claim.sub',faculty.id::text,true);
  PERFORM set_config('request.jwt.claim.role','authenticated',true);
  IF public.has_role(faculty.id,'faculty') IS DISTINCT FROM true THEN RAISE EXCEPTION 'Own faculty role must remain readable'; END IF;
  IF target <> faculty.id AND public.has_role(target,target_role) IS DISTINCT FROM false THEN RAISE EXCEPTION 'Other users role must remain private'; END IF;
  SELECT count(*) INTO n FROM public.faculty_search_student_by_index(other_student.index_number) WHERE student_id=other_student.id;
  IF n <> 0 THEN RAISE EXCEPTION 'Cross-campus search exposed a student'; END IF;
  SELECT count(*) INTO n FROM public.faculty_search_student_by_index(peer.index_number) WHERE student_id=peer.id;
  IF n <> 1 THEN RAISE EXCEPTION 'Same-campus search broken'; END IF;
  denied := false;
  BEGIN PERFORM public.faculty_add_to_watchlist(other_student.id);
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM <> 'You can only add students from your own university' THEN RAISE; END IF;
    denied := true;
  END;
  IF NOT denied THEN RAISE EXCEPTION 'Cross-campus watchlist addition permitted'; END IF;
  denied := false;
  BEGIN PERFORM * FROM public.faculty_get_student_detail(other_student.id);
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM <> 'Student is outside your authorized university' THEN RAISE; END IF;
    denied := true;
  END;
  IF NOT denied THEN RAISE EXCEPTION 'Stale cross-campus watchlist exposed detail'; END IF;
  PERFORM * FROM public.faculty_get_student_detail(peer.id);
  SELECT count(*) INTO n FROM public.faculty_list_watchlist() WHERE student_id=other_student.id;
  IF n <> 0 THEN RAISE EXCEPTION 'Cross-campus watchlist listing exposed student'; END IF;
  RAISE NOTICE 'PASS: own roles, private roles, domain-scoped search, watchlist and details';
  RAISE EXCEPTION USING ERRCODE = 'Z0001', MESSAGE = 'Rollback security fixtures';
 EXCEPTION WHEN SQLSTATE 'Z0001' THEN NULL;
 END;
END $$;