import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import "react";
import "lucide-react";
import "./use-admin-D4NiQE4o.js";
import "./client-Bfcdt1ZO.js";
import "@supabase/supabase-js";
const SplitNotFoundComponent = () => /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
  /* @__PURE__ */ jsx(Navbar, {}),
  /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-24 text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: "Product not found" }),
    /* @__PURE__ */ jsx(Link, { to: "/products", className: "mt-4 inline-block text-primary hover:underline", children: "Back to shop" })
  ] }),
  /* @__PURE__ */ jsx(Footer, {})
] });
export {
  SplitNotFoundComponent as notFoundComponent
};
