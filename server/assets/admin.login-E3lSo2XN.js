import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { a as useAdmin } from "./use-admin-D4NiQE4o.js";
import "@supabase/supabase-js";
function AdminLogin() {
  const navigate = useNavigate();
  const {
    isAdmin,
    loading,
    user
  } = useAdmin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    if (!loading && user && isAdmin) {
      navigate({
        to: "/admin"
      });
    }
  }, [loading, user, isAdmin, navigate]);
  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setSubmitting(true);
    const {
      data,
      error
    } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error || !data.user) {
      setSubmitting(false);
      toast.error(error?.message ?? "Sign in failed");
      return;
    }
    const {
      data: role
    } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "admin").maybeSingle();
    setSubmitting(false);
    if (!role) {
      toast.error("This account is not an admin.");
      return;
    }
    toast.success("Welcome back, admin");
    navigate({
      to: "/admin"
    });
  };
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-surface to-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground", children: [
      /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }),
      " Back to store"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "rounded-3xl border bg-card p-8 shadow-card", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6 flex flex-col items-center text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsx(ShieldCheck, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsx("h1", { className: "mt-4 text-2xl font-bold", children: "Admin sign in" }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Restricted area — administrators only." })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsx("span", { className: "mb-1 block text-xs font-medium uppercase tracking-wide text-muted-foreground", children: "Email" }),
          /* @__PURE__ */ jsx("input", { type: "email", required: true, autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), className: "input" })
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsx("span", { className: "mb-1 block text-xs font-medium uppercase tracking-wide text-muted-foreground", children: "Password" }),
          /* @__PURE__ */ jsx("input", { type: "password", required: true, autoComplete: "current-password", value: password, onChange: (e) => setPassword(e.target.value), className: "input" })
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "submit", disabled: submitting, className: "inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50", children: [
          submitting && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
          "Sign in to admin"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "mt-6 text-center text-xs text-muted-foreground", children: [
        "Need a customer account?",
        " ",
        /* @__PURE__ */ jsx(Link, { to: "/auth", className: "text-primary hover:underline", children: "Sign in here" })
      ] })
    ] })
  ] }) });
}
export {
  AdminLogin as component
};
