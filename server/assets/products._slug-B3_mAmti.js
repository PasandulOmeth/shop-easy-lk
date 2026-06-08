import { jsxs, jsx } from "react/jsx-runtime";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import "@tanstack/react-router";
import "react";
import "lucide-react";
import "./use-admin-D4NiQE4o.js";
import "./client-Bfcdt1ZO.js";
import "@supabase/supabase-js";
const SplitErrorComponent = ({
  error
}) => /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
  /* @__PURE__ */ jsx(Navbar, {}),
  /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-24 text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: "Something went wrong" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: error.message })
  ] }),
  /* @__PURE__ */ jsx(Footer, {})
] });
export {
  SplitErrorComponent as errorComponent
};
