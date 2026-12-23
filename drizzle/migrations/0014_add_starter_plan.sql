-- Starter plan (₹99/month) for heavy tool users, between Free and Pro.
ALTER TABLE public.plan_payments DROP CONSTRAINT plan_payments_plan_name_check;
ALTER TABLE public.plan_payments ADD CONSTRAINT plan_payments_plan_name_check
  CHECK (plan_name IN ('Starter', 'Pro', 'Team'));

ALTER TABLE public.user_plans DROP CONSTRAINT user_plans_plan_name_check;
ALTER TABLE public.user_plans ADD CONSTRAINT user_plans_plan_name_check
  CHECK (plan_name IN ('Free', 'Starter', 'Pro', 'Team'));

-- Server-side amount stays authoritative: Starter is charged ₹99 whatever
-- amount the browser sends.
CREATE OR REPLACE FUNCTION public.prepare_plan_payment()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  NEW.amount := CASE NEW.plan_name WHEN 'Starter' THEN 99 WHEN 'Pro' THEN 499 WHEN 'Team' THEN 1499 END;
  NEW.utr_number := btrim(NEW.utr_number);
  SELECT u.email INTO NEW.user_email FROM auth.users u WHERE u.id = NEW.user_id;
  IF (SELECT count(*) FROM public.plan_payments p WHERE p.user_id = NEW.user_id AND p.status = 'pending') >= 3 THEN
    RAISE EXCEPTION 'Too many payments are waiting for verification';
  END IF;
  RETURN NEW;
END;
$$;
