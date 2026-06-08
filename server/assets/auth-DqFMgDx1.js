import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { u as useAuth } from "./use-admin-D4NiQE4o.js";
import { Store, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { a as Route } from "./router-BNPD66Lj.js";
import "@supabase/supabase-js";
import "@tanstack/react-query";
const signInSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6)
});
const signUpSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  password: z.string().min(6, "At least 6 characters").max(72)
});
function AuthPage() {
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const {
    redirect
  } = Route.useSearch();
  const [mode, setMode] = useState("signin");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: ""
  });
  useEffect(() => {
    if (user) navigate({
      to: redirect ?? "/"
    });
  }, [user, navigate, redirect]);
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signin") {
        const parsed = signInSchema.parse(form);
        const {
          error
        } = await supabase.auth.signInWithPassword(parsed);
        if (error) throw error;
        toast.success("Welcome back!");
      } else {
        const parsed = signUpSchema.parse(form);
        const {
          error
        } = await supabase.auth.signUp({
          email: parsed.email,
          password: parsed.password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: parsed.full_name
            }
          }
        });
        if (error) throw error;
        toast.success("Account created! Check your email to confirm.");
      }
    } catch (err) {
      const m = err instanceof z.ZodError ? err.issues[0]?.message : err instanceof Error ? err.message : "Something went wrong";
      toast.error(m ?? "Error");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-md flex-col items-center px-4 py-14 sm:px-6", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground", children: /* @__PURE__ */ jsx(Store, { className: "h-7 w-7" }) }),
      /* @__PURE__ */ jsx("h1", { className: "mt-5 text-3xl font-bold", children: mode === "signin" ? "Welcome back" : "Create account" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: mode === "signin" ? "Sign in to your ShopEase account" : "Join ShopEase and start shopping" }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 flex w-full rounded-full bg-surface p-1", children: ["signin", "signup"].map((m) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setMode(m), className: `flex-1 rounded-full py-2 text-sm font-medium transition ${mode === m ? "bg-card shadow-sm" : "text-muted-foreground"}`, children: m === "signin" ? "Sign in" : "Sign up" }, m)) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-6 w-full space-y-4 rounded-2xl border bg-card p-6", children: [
        mode === "signup" && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Full name" }),
          /* @__PURE__ */ jsx("input", { value: form.full_name, onChange: (e) => setForm({
            ...form,
            full_name: e.target.value
          }), className: "w-full rounded-xl border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Email" }),
          /* @__PURE__ */ jsx("input", { type: "email", value: form.email, onChange: (e) => setForm({
            ...form,
            email: e.target.value
          }), className: "w-full rounded-xl border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Password" }),
          /* @__PURE__ */ jsx("input", { type: "password", value: form.password, onChange: (e) => setForm({
            ...form,
            password: e.target.value
          }), className: "w-full rounded-xl border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" })
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "submit", disabled: loading, className: "flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50", children: [
          loading ? /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }) : null,
          mode === "signin" ? "Sign in" : "Create account"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  AuthPage as component
};
