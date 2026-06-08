import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { Toaster as Toaster$1 } from "sonner";
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
const appCss = "/assets/styles-DVK10L1K.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$a = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ShopEase — Sri Lanka's friendly online store" },
      { name: "description", content: "Shop electronics, fashion, home, beauty and more with fast island-wide delivery. Pay cash on delivery." },
      { name: "author", content: "ShopEase" },
      { property: "og:title", content: "ShopEase — Sri Lanka's friendly online store" },
      { property: "og:description", content: "Shop electronics, fashion, home, beauty and more with fast island-wide delivery." },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$a.useRouteContext();
  return /* @__PURE__ */ jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Toaster, { position: "top-right", richColors: true, closeButton: true })
  ] });
}
const $$splitComponentImporter$9 = () => import("./profile-BbZ6RcRY.js");
const Route$9 = createFileRoute("/profile")({
  head: () => ({
    meta: [{
      title: "My account — ShopEase"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./products-BvgrMIyp.js");
const Route$8 = createFileRoute("/products")({
  validateSearch: (s) => ({
    q: typeof s.q === "string" ? s.q : void 0,
    category: typeof s.category === "string" ? s.category : void 0,
    sort: typeof s.sort === "string" ? s.sort : void 0,
    min: s.min != null ? Number(s.min) : void 0,
    max: s.max != null ? Number(s.max) : void 0
  }),
  head: () => ({
    meta: [{
      title: "All products — ShopEase"
    }, {
      name: "description",
      content: "Browse all products available on ShopEase Sri Lanka."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./checkout-7I6i-HRo.js");
const Route$7 = createFileRoute("/checkout")({
  head: () => ({
    meta: [{
      title: "Checkout — ShopEase"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./cart-BZ8QWNoi.js");
const Route$6 = createFileRoute("/cart")({
  head: () => ({
    meta: [{
      title: "Your Cart — ShopEase"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./auth-DqFMgDx1.js");
const Route$5 = createFileRoute("/auth")({
  validateSearch: (s) => ({
    redirect: typeof s.redirect === "string" ? s.redirect : void 0
  }),
  head: () => ({
    meta: [{
      title: "Sign in — ShopEase"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitNotFoundComponentImporter$2 = () => import("./admin-CWdd4dIh.js");
const $$splitErrorComponentImporter$2 = () => import("./admin-KV5RxfDu.js");
const $$splitComponentImporter$4 = () => import("./admin-CM6tLBtx.js");
const Route$4 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$2, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$2, "notFoundComponent")
});
const $$splitComponentImporter$3 = () => import("./index-DtQSKMlO.js");
const Route$3 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "ShopEase — Shop online in Sri Lanka"
    }, {
      name: "description",
      content: "Discover trending electronics, fashion, home and beauty products. Cash on delivery & fast shipping across Sri Lanka."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitErrorComponentImporter$1 = () => import("./products._slug-B3_mAmti.js");
const $$splitNotFoundComponentImporter$1 = () => import("./products._slug-DwC-Sve_.js");
const $$splitComponentImporter$2 = () => import("./products._slug-DOvmiOiK.js");
const Route$2 = createFileRoute("/products/$slug")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent")
});
const $$splitComponentImporter$1 = () => import("./order-confirmation._id-CNTG608e.js");
const Route$1 = createFileRoute("/order-confirmation/$id")({
  head: () => ({
    meta: [{
      title: "Order confirmed — ShopEase"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitNotFoundComponentImporter = () => import("./admin.login-CWdd4dIh.js");
const $$splitErrorComponentImporter = () => import("./admin.login-KV5RxfDu.js");
const $$splitComponentImporter = () => import("./admin.login-E3lSo2XN.js");
const Route = createFileRoute("/admin/login")({
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
const ProfileRoute = Route$9.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => Route$a
});
const ProductsRoute = Route$8.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => Route$a
});
const CheckoutRoute = Route$7.update({
  id: "/checkout",
  path: "/checkout",
  getParentRoute: () => Route$a
});
const CartRoute = Route$6.update({
  id: "/cart",
  path: "/cart",
  getParentRoute: () => Route$a
});
const AuthRoute = Route$5.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$a
});
const AdminRoute = Route$4.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$a
});
const IndexRoute = Route$3.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$a
});
const ProductsSlugRoute = Route$2.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => ProductsRoute
});
const OrderConfirmationIdRoute = Route$1.update({
  id: "/order-confirmation/$id",
  path: "/order-confirmation/$id",
  getParentRoute: () => Route$a
});
const AdminLoginRoute = Route.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => AdminRoute
});
const AdminRouteChildren = {
  AdminLoginRoute
};
const AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
const ProductsRouteChildren = {
  ProductsSlugRoute
};
const ProductsRouteWithChildren = ProductsRoute._addFileChildren(
  ProductsRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AdminRoute: AdminRouteWithChildren,
  AuthRoute,
  CartRoute,
  CheckoutRoute,
  ProductsRoute: ProductsRouteWithChildren,
  ProfileRoute,
  OrderConfirmationIdRoute
};
const routeTree = Route$a._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$8 as R,
  Route$5 as a,
  Route$2 as b,
  Route$1 as c,
  router as r
};
