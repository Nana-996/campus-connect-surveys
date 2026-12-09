CREATE OR REPLACE FUNCTION private.school_admin_grant_survey_tracking(_survey_id uuid, _recipient_email text, _scope text, _department text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _uid uuid := auth.uid();
  _school public.schools%ROWTYPE;
  _recipient auth.users%ROWTYPE;
  _recipient_domain text;
  _grant_id uuid;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF _scope NOT IN ('department', 'university') THEN RAISE EXCEPTION 'Choose department or university access'; END IF;
  IF _scope = 'department' AND coalesce(btrim(_department), '') = '' THEN RAISE EXCEPTION 'Choose a department'; END IF;

  SELECT * INTO _school
  FROM public.schools s
  WHERE s.admin_user_id = _uid
    AND s.is_active = true
    AND s.subscription_status IN ('trial', 'active')
    AND (s.valid_until IS NULL OR s.valid_until > now())
  ORDER BY s.created_at
  LIMIT 1;
  IF _school.id IS NULL THEN RAISE EXCEPTION 'An active school partnership is required'; END IF;

  IF NOT public.school_survey_is_linked(_survey_id, _school.domain) THEN
    RAISE EXCEPTION 'This survey is not linked to your school';
  END IF;

  SELECT * INTO _recipient
  FROM auth.users u
  WHERE lower(u.email) = lower(btrim(_recipient_email))
  LIMIT 1;
  IF _recipient.id IS NULL THEN RAISE EXCEPTION 'No registered account uses this email'; END IF;

  -- The grant gate exists so someone else receives access: an administrator
  -- must never issue tracking access to their own account.
  IF _recipient.id = _uid THEN
    RAISE EXCEPTION 'You cannot grant tracking access to yourself';
  END IF;

  IF _recipient.email_confirmed_at IS NULL THEN RAISE EXCEPTION 'The recipient must confirm their email first'; END IF;

  _recipient_domain := lower(split_part(_recipient.email, '@', 2));
  IF NOT public.school_domain_matches(_recipient_domain, _school.domain) THEN
    RAISE EXCEPTION 'The recipient must use an email from your school';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = _recipient.id AND public.school_domain_matches(p.university_domain, _school.domain)
  ) THEN
    RAISE EXCEPTION 'The recipient must have a CampusVerify profile for your school';
  END IF;

  IF _scope = 'department' AND NOT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.user_type = 'student'
      AND public.school_domain_matches(p.university_domain, _school.domain)
      AND lower(btrim(p.department)) = lower(btrim(_department))
  ) THEN
    RAISE EXCEPTION 'Choose a department registered at your school';
  END IF;

  INSERT INTO public.school_survey_tracking_grants (
    school_id, survey_id, recipient_user_id, scope, department, granted_by
  ) VALUES (
    _school.id,
    _survey_id,
    _recipient.id,
    _scope,
    CASE WHEN _scope = 'department' THEN btrim(_department) ELSE NULL END,
    _uid
  )
  ON CONFLICT (school_id, survey_id, recipient_user_id) WHERE revoked_at IS NULL
  DO UPDATE SET
    scope = EXCLUDED.scope,
    department = EXCLUDED.department,
    granted_by = EXCLUDED.granted_by,
    updated_at = now()
  RETURNING id INTO _grant_id;

  RETURN _grant_id;
END;
$function$;