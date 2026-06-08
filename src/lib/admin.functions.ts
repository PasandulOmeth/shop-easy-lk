import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ADMIN_CODES = ["1010", "1101", "1110", "0011"] as const;

const signupSchema = z.object({
  code: z.string().trim().refine((v) => (ADMIN_CODES as readonly string[]).includes(v), "Invalid admin ID"),
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  password: z.string().min(6).max(72),
});

export const adminSignup = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => signupSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Verify code unused
    const { data: codeRow, error: codeErr } = await supabaseAdmin
      .from("admin_codes")
      .select("code, used_by")
      .eq("code", data.code)
      .maybeSingle();
    if (codeErr) throw new Error(codeErr.message);
    if (!codeRow) throw new Error("Invalid admin ID");
    if (codeRow.used_by) throw new Error("This admin ID has already been claimed");

    // Create confirmed user
    const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.full_name },
    });
    if (createErr || !created.user) throw new Error(createErr?.message ?? "Could not create user");
    const userId = created.user.id;

    // Assign admin role (handle_new_user trigger already adds 'customer')
    const { error: roleErr } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: userId, role: "admin" });
    if (roleErr && !roleErr.message.includes("duplicate")) {
      // rollback user
      await supabaseAdmin.auth.admin.deleteUser(userId);
      throw new Error(roleErr.message);
    }

    // Mark code as used
    const { error: updErr } = await supabaseAdmin
      .from("admin_codes")
      .update({ used_by: userId, used_at: new Date().toISOString() })
      .eq("code", data.code)
      .is("used_by", null);
    if (updErr) throw new Error(updErr.message);

    return { ok: true, email: data.email };
  });
