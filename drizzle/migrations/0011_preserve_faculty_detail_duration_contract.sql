DO $$
DECLARE def text;
BEGIN
 SELECT pg_get_functiondef('public.faculty_get_student_detail(uuid)'::regprocedure) INTO def;
 IF position('    r.duration_ms' || chr(10) in def) = 0 THEN RAISE EXCEPTION 'Duration patch did not match'; END IF;
 EXECUTE replace(def, '    r.duration_ms' || chr(10), '    r.duration_ms::bigint' || chr(10));
END $$;