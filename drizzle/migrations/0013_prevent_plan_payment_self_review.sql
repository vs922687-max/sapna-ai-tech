ALTER POLICY "Admins can review plan payments" ON public.plan_payments
USING (user_id <> auth.uid() AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'))
WITH CHECK (user_id <> auth.uid() AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'));

CREATE OR REPLACE FUNCTION public.validate_plan_payment_review()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    IF auth.uid() = OLD.user_id OR auth.uid() = NEW.user_id THEN
      RAISE EXCEPTION 'Another admin must review your payment';
    END IF;
    IF OLD.status <> 'pending' OR NEW.status NOT IN ('approved', 'rejected') THEN
      RAISE EXCEPTION 'Only pending payments can be approved or rejected';
    END IF;
    NEW.reviewed_at := now();
  END IF;
  RETURN NEW;
END;
$$;