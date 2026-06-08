
-- Allow users to insert their own role row, but only as 'admin' AND only if no admin exists yet,
-- OR if the caller is already an admin (promotes others).
CREATE POLICY "bootstrap or admin can assign roles"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (
  (
    -- bootstrap: first admin, self-assigned, only if no admin yet
    role = 'admin'
    AND user_id = auth.uid()
    AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin')
  )
  OR public.has_role(auth.uid(), 'admin')
);

CREATE POLICY "admins delete roles"
ON public.user_roles
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));
