(exports.id = 480),
  (exports.ids = [480]),
  (exports.modules = {
    2826: (a, b, c) => {
      Promise.resolve().then(c.bind(c, 67920));
    },
    4824: (a, b, c) => {
      "use strict";
      c.r(b), c.d(b, { default: () => l });
      var d = c(37413),
        e = c(50417),
        f = c(20067),
        g = c(94189),
        h = c(54861);
      async function i() {
        return (0, d.jsxs)(e.Sidebar, {
          collapsible: "icon",
          variant: "floating",
          children: [
            (0, d.jsx)(e.SidebarHeader, {
              children: (0, d.jsx)(f.default, {}),
            }),
            (0, d.jsx)(e.SidebarContent, {
              children: (0, d.jsx)(h.default, {}),
            }),
            (0, d.jsx)(e.SidebarFooter, {
              children: (0, d.jsx)(g.default, {}),
            }),
            (0, d.jsx)(e.SidebarRail, {}),
          ],
        });
      }
      var j = c(75986),
        k = c(8974);
      c(61120);
      let l = ({ children: a }) =>
        (0, d.jsxs)(e.SidebarProvider, {
          children: [
            (0, d.jsx)(i, {}),
            (0, d.jsx)("div", {
              id: "content",
              className: (function (...a) {
                return (0, k.QP)((0, j.$)(a));
              })(
                "ml-auto w-full max-w-full",
                "peer-data-[state=collapsed]:w-[calc(100%-var(--sidebar-width-icon)-1rem)]",
                "transition-[width] duration-200 ease-linear",
                "flex h-svh flex-col",
                "group-data-[scroll-locked=1]/body:h-full",
                "group-data-[scroll-locked=1]/body:has-[main.fixed-main]:h-svh"
              ),
              children: a,
            }),
          ],
        });
    },
    14315: (a, b, c) => {
      Promise.resolve().then(c.bind(c, 73659)),
        Promise.resolve().then(c.bind(c, 31405)),
        Promise.resolve().then(c.bind(c, 93858)),
        Promise.resolve().then(c.bind(c, 23205));
    },
    19891: (a, b, c) => {
      Promise.resolve().then(c.bind(c, 54861)),
        Promise.resolve().then(c.bind(c, 20067)),
        Promise.resolve().then(c.bind(c, 94189)),
        Promise.resolve().then(c.bind(c, 50417));
    },
    20067: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => d });
      let d = (0, c(61369).registerClientReference)(
        function () {
          throw Error(
            "Attempted to call the default export of \"/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/nav-header.client.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
          );
        },
        "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/nav-header.client.tsx",
        "default"
      );
    },
    23205: (a, b, c) => {
      "use strict";
      c.r(b),
        c.d(b, {
          Sidebar: () => E,
          SidebarContent: () => M,
          SidebarFooter: () => K,
          SidebarGroup: () => N,
          SidebarGroupAction: () => P,
          SidebarGroupContent: () => Q,
          SidebarGroupLabel: () => O,
          SidebarHeader: () => J,
          SidebarInput: () => I,
          SidebarInset: () => H,
          SidebarMenu: () => R,
          SidebarMenuAction: () => V,
          SidebarMenuBadge: () => W,
          SidebarMenuButton: () => U,
          SidebarMenuItem: () => S,
          SidebarMenuSkeleton: () => X,
          SidebarMenuSub: () => Y,
          SidebarMenuSubButton: () => $,
          SidebarMenuSubItem: () => Z,
          SidebarProvider: () => D,
          SidebarRail: () => G,
          SidebarSeparator: () => L,
          SidebarTrigger: () => F,
          useSidebar: () => C,
        });
      var d = c(60687),
        e = c(43210),
        f = c(8730),
        g = c(24224),
        h = c(51214),
        i = c(4780),
        j = c(29523),
        k = c(89667),
        l = c(35950),
        m = c(26134),
        n = c(11860);
      function o({ ...a }) {
        return (0, d.jsx)(m.bL, { "data-slot": "sheet", ...a });
      }
      function p({ ...a }) {
        return (0, d.jsx)(m.ZL, { "data-slot": "sheet-portal", ...a });
      }
      function q({ className: a, ...b }) {
        return (0, d.jsx)(m.hJ, {
          "data-slot": "sheet-overlay",
          className: (0, i.cn)(
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
            a
          ),
          ...b,
        });
      }
      function r({ className: a, children: b, side: c = "right", ...e }) {
        return (0, d.jsxs)(p, {
          children: [
            (0, d.jsx)(q, {}),
            (0, d.jsxs)(m.UC, {
              "data-slot": "sheet-content",
              className: (0, i.cn)(
                "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
                "right" === c &&
                  "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
                "left" === c &&
                  "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
                "top" === c &&
                  "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
                "bottom" === c &&
                  "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
                a
              ),
              ...e,
              children: [
                b,
                (0, d.jsxs)(m.bm, {
                  className:
                    "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",
                  children: [
                    (0, d.jsx)(n.A, { className: "size-4" }),
                    (0, d.jsx)("span", {
                      className: "sr-only",
                      children: "Close",
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      function s({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "sheet-header",
          className: (0, i.cn)("flex flex-col gap-1.5 p-4", a),
          ...b,
        });
      }
      function t({ className: a, ...b }) {
        return (0, d.jsx)(m.hE, {
          "data-slot": "sheet-title",
          className: (0, i.cn)("text-foreground font-semibold", a),
          ...b,
        });
      }
      function u({ className: a, ...b }) {
        return (0, d.jsx)(m.VY, {
          "data-slot": "sheet-description",
          className: (0, i.cn)("text-muted-foreground text-sm", a),
          ...b,
        });
      }
      function v({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "skeleton",
          className: (0, i.cn)("bg-accent animate-pulse rounded-md", a),
          ...b,
        });
      }
      var w = c(20158);
      function x({ delayDuration: a = 0, ...b }) {
        return (0, d.jsx)(w.Kq, {
          "data-slot": "tooltip-provider",
          delayDuration: a,
          ...b,
        });
      }
      function y({ ...a }) {
        return (0, d.jsx)(x, {
          children: (0, d.jsx)(w.bL, { "data-slot": "tooltip", ...a }),
        });
      }
      function z({ ...a }) {
        return (0, d.jsx)(w.l9, { "data-slot": "tooltip-trigger", ...a });
      }
      function A({ className: a, sideOffset: b = 0, children: c, ...e }) {
        return (0, d.jsx)(w.ZL, {
          children: (0, d.jsxs)(w.UC, {
            "data-slot": "tooltip-content",
            sideOffset: b,
            className: (0, i.cn)(
              "bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-xs text-balance",
              a
            ),
            ...e,
            children: [
              c,
              (0, d.jsx)(w.i3, {
                className:
                  "bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]",
              }),
            ],
          }),
        });
      }
      let B = e.createContext(null);
      function C() {
        let a = e.useContext(B);
        if (!a)
          throw Error("useSidebar must be used within a SidebarProvider.");
        return a;
      }
      function D({
        defaultOpen: a = !0,
        open: b,
        onOpenChange: c,
        className: f,
        style: g,
        children: h,
        ...j
      }) {
        let k = (function () {
            let [a, b] = e.useState(void 0);
            return (
              e.useEffect(() => {
                let a = window.matchMedia("(max-width: 767px)"),
                  c = () => {
                    b(window.innerWidth < 768);
                  };
                return (
                  a.addEventListener("change", c),
                  b(window.innerWidth < 768),
                  () => a.removeEventListener("change", c)
                );
              }, []),
              !!a
            );
          })(),
          [l, m] = e.useState(!1),
          [n, o] = e.useState(a),
          p = b ?? n,
          q = e.useCallback(
            (a) => {
              let b = "function" == typeof a ? a(p) : a;
              c ? c(b) : o(b),
                (document.cookie = `sidebar_state=${b}; path=/; max-age=604800`);
            },
            [c, p]
          ),
          r = e.useCallback(() => (k ? m((a) => !a) : q((a) => !a)), [k, q, m]);
        e.useEffect(() => {
          let a = (a) => {
            "b" === a.key &&
              (a.metaKey || a.ctrlKey) &&
              (a.preventDefault(), r());
          };
          return (
            window.addEventListener("keydown", a),
            () => window.removeEventListener("keydown", a)
          );
        }, [r]);
        let s = p ? "expanded" : "collapsed",
          t = e.useMemo(
            () => ({
              state: s,
              open: p,
              setOpen: q,
              isMobile: k,
              openMobile: l,
              setOpenMobile: m,
              toggleSidebar: r,
            }),
            [s, p, q, k, l, m, r]
          );
        return (0, d.jsx)(B.Provider, {
          value: t,
          children: (0, d.jsx)(x, {
            delayDuration: 0,
            children: (0, d.jsx)("div", {
              "data-slot": "sidebar-wrapper",
              style: {
                "--sidebar-width": "16rem",
                "--sidebar-width-icon": "3rem",
                ...g,
              },
              className: (0, i.cn)(
                "group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full",
                f
              ),
              ...j,
              children: h,
            }),
          }),
        });
      }
      function E({
        side: a = "left",
        variant: b = "sidebar",
        collapsible: c = "offcanvas",
        className: e,
        children: f,
        ...g
      }) {
        let { isMobile: h, state: j, openMobile: k, setOpenMobile: l } = C();
        return "none" === c
          ? (0, d.jsx)("div", {
              "data-slot": "sidebar",
              className: (0, i.cn)(
                "bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col",
                e
              ),
              ...g,
              children: f,
            })
          : h
          ? (0, d.jsx)(o, {
              open: k,
              onOpenChange: l,
              ...g,
              children: (0, d.jsxs)(r, {
                "data-sidebar": "sidebar",
                "data-slot": "sidebar",
                "data-mobile": "true",
                className:
                  "bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden",
                style: { "--sidebar-width": "18rem" },
                side: a,
                children: [
                  (0, d.jsxs)(s, {
                    className: "sr-only",
                    children: [
                      (0, d.jsx)(t, { children: "Sidebar" }),
                      (0, d.jsx)(u, {
                        children: "Displays the mobile sidebar.",
                      }),
                    ],
                  }),
                  (0, d.jsx)("div", {
                    className: "flex h-full w-full flex-col",
                    children: f,
                  }),
                ],
              }),
            })
          : (0, d.jsxs)("div", {
              className: "group peer text-sidebar-foreground hidden md:block",
              "data-state": j,
              "data-collapsible": "collapsed" === j ? c : "",
              "data-variant": b,
              "data-side": a,
              "data-slot": "sidebar",
              children: [
                (0, d.jsx)("div", {
                  "data-slot": "sidebar-gap",
                  className: (0, i.cn)(
                    "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
                    "group-data-[collapsible=offcanvas]:w-0",
                    "group-data-[side=right]:rotate-180",
                    "floating" === b || "inset" === b
                      ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
                      : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
                  ),
                }),
                (0, d.jsx)("div", {
                  "data-slot": "sidebar-container",
                  className: (0, i.cn)(
                    "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
                    "left" === a
                      ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
                      : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
                    "floating" === b || "inset" === b
                      ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
                      : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
                    e
                  ),
                  ...g,
                  children: (0, d.jsx)("div", {
                    "data-sidebar": "sidebar",
                    "data-slot": "sidebar-inner",
                    className:
                      "bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm",
                    children: f,
                  }),
                }),
              ],
            });
      }
      function F({ className: a, onClick: b, ...c }) {
        let { toggleSidebar: e } = C();
        return (0, d.jsxs)(j.$, {
          "data-sidebar": "trigger",
          "data-slot": "sidebar-trigger",
          variant: "ghost",
          size: "icon",
          className: (0, i.cn)("size-7", a),
          onClick: (a) => {
            b?.(a), e();
          },
          ...c,
          children: [
            (0, d.jsx)(h.A, {}),
            (0, d.jsx)("span", {
              className: "sr-only",
              children: "Toggle Sidebar",
            }),
          ],
        });
      }
      function G({ className: a, ...b }) {
        let { toggleSidebar: c } = C();
        return (0, d.jsx)("button", {
          "data-sidebar": "rail",
          "data-slot": "sidebar-rail",
          "aria-label": "Toggle Sidebar",
          tabIndex: -1,
          onClick: c,
          title: "Toggle Sidebar",
          className: (0, i.cn)(
            "hover:after:bg-sidebar-border absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex",
            "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
            "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
            "hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full",
            "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
            "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
            a
          ),
          ...b,
        });
      }
      function H({ className: a, ...b }) {
        return (0, d.jsx)("main", {
          "data-slot": "sidebar-inset",
          className: (0, i.cn)(
            "bg-background relative flex w-full flex-1 flex-col",
            "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
            a
          ),
          ...b,
        });
      }
      function I({ className: a, ...b }) {
        return (0, d.jsx)(k.p, {
          "data-slot": "sidebar-input",
          "data-sidebar": "input",
          className: (0, i.cn)("bg-background h-8 w-full shadow-none", a),
          ...b,
        });
      }
      function J({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "sidebar-header",
          "data-sidebar": "header",
          className: (0, i.cn)("flex flex-col gap-2 p-2", a),
          ...b,
        });
      }
      function K({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "sidebar-footer",
          "data-sidebar": "footer",
          className: (0, i.cn)("flex flex-col gap-2 p-2", a),
          ...b,
        });
      }
      function L({ className: a, ...b }) {
        return (0, d.jsx)(l.w, {
          "data-slot": "sidebar-separator",
          "data-sidebar": "separator",
          className: (0, i.cn)("bg-sidebar-border mx-2 w-auto", a),
          ...b,
        });
      }
      function M({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "sidebar-content",
          "data-sidebar": "content",
          className: (0, i.cn)(
            "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
            a
          ),
          ...b,
        });
      }
      function N({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "sidebar-group",
          "data-sidebar": "group",
          className: (0, i.cn)("relative flex w-full min-w-0 flex-col p-2", a),
          ...b,
        });
      }
      function O({ className: a, asChild: b = !1, ...c }) {
        let e = b ? f.DX : "div";
        return (0, d.jsx)(e, {
          "data-slot": "sidebar-group-label",
          "data-sidebar": "group-label",
          className: (0, i.cn)(
            "text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
            "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
            a
          ),
          ...c,
        });
      }
      function P({ className: a, asChild: b = !1, ...c }) {
        let e = b ? f.DX : "button";
        return (0, d.jsx)(e, {
          "data-slot": "sidebar-group-action",
          "data-sidebar": "group-action",
          className: (0, i.cn)(
            "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
            "after:absolute after:-inset-2 md:after:hidden",
            "group-data-[collapsible=icon]:hidden",
            a
          ),
          ...c,
        });
      }
      function Q({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "sidebar-group-content",
          "data-sidebar": "group-content",
          className: (0, i.cn)("w-full text-sm", a),
          ...b,
        });
      }
      function R({ className: a, ...b }) {
        return (0, d.jsx)("ul", {
          "data-slot": "sidebar-menu",
          "data-sidebar": "menu",
          className: (0, i.cn)("flex w-full min-w-0 flex-col gap-1", a),
          ...b,
        });
      }
      function S({ className: a, ...b }) {
        return (0, d.jsx)("li", {
          "data-slot": "sidebar-menu-item",
          "data-sidebar": "menu-item",
          className: (0, i.cn)("group/menu-item relative", a),
          ...b,
        });
      }
      let T = (0, g.F)(
        "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
        {
          variants: {
            variant: {
              default:
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              outline:
                "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
            },
            size: {
              default: "h-8 text-sm",
              sm: "h-7 text-xs",
              lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
            },
          },
          defaultVariants: { variant: "default", size: "default" },
        }
      );
      function U({
        asChild: a = !1,
        isActive: b = !1,
        variant: c = "default",
        size: e = "default",
        tooltip: g,
        className: h,
        ...j
      }) {
        let k = a ? f.DX : "button",
          { isMobile: l, state: m } = C(),
          n = (0, d.jsx)(k, {
            "data-slot": "sidebar-menu-button",
            "data-sidebar": "menu-button",
            "data-size": e,
            "data-active": b,
            className: (0, i.cn)(T({ variant: c, size: e }), h),
            ...j,
          });
        return g
          ? ("string" == typeof g && (g = { children: g }),
            (0, d.jsxs)(y, {
              children: [
                (0, d.jsx)(z, { asChild: !0, children: n }),
                (0, d.jsx)(A, {
                  side: "right",
                  align: "center",
                  hidden: "collapsed" !== m || l,
                  ...g,
                }),
              ],
            }))
          : n;
      }
      function V({ className: a, asChild: b = !1, showOnHover: c = !1, ...e }) {
        let g = b ? f.DX : "button";
        return (0, d.jsx)(g, {
          "data-slot": "sidebar-menu-action",
          "data-sidebar": "menu-action",
          className: (0, i.cn)(
            "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
            "after:absolute after:-inset-2 md:after:hidden",
            "peer-data-[size=sm]/menu-button:top-1",
            "peer-data-[size=default]/menu-button:top-1.5",
            "peer-data-[size=lg]/menu-button:top-2.5",
            "group-data-[collapsible=icon]:hidden",
            c &&
              "peer-data-[active=true]/menu-button:text-sidebar-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0",
            a
          ),
          ...e,
        });
      }
      function W({ className: a, ...b }) {
        return (0, d.jsx)("div", {
          "data-slot": "sidebar-menu-badge",
          "data-sidebar": "menu-badge",
          className: (0, i.cn)(
            "text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none",
            "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
            "peer-data-[size=sm]/menu-button:top-1",
            "peer-data-[size=default]/menu-button:top-1.5",
            "peer-data-[size=lg]/menu-button:top-2.5",
            "group-data-[collapsible=icon]:hidden",
            a
          ),
          ...b,
        });
      }
      function X({ className: a, showIcon: b = !1, ...c }) {
        let f = e.useMemo(() => `${Math.floor(40 * Math.random()) + 50}%`, []);
        return (0, d.jsxs)("div", {
          "data-slot": "sidebar-menu-skeleton",
          "data-sidebar": "menu-skeleton",
          className: (0, i.cn)(
            "flex h-8 items-center gap-2 rounded-md px-2",
            a
          ),
          ...c,
          children: [
            b &&
              (0, d.jsx)(v, {
                className: "size-4 rounded-md",
                "data-sidebar": "menu-skeleton-icon",
              }),
            (0, d.jsx)(v, {
              className: "h-4 max-w-(--skeleton-width) flex-1",
              "data-sidebar": "menu-skeleton-text",
              style: { "--skeleton-width": f },
            }),
          ],
        });
      }
      function Y({ className: a, ...b }) {
        return (0, d.jsx)("ul", {
          "data-slot": "sidebar-menu-sub",
          "data-sidebar": "menu-sub",
          className: (0, i.cn)(
            "border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5",
            "group-data-[collapsible=icon]:hidden",
            a
          ),
          ...b,
        });
      }
      function Z({ className: a, ...b }) {
        return (0, d.jsx)("li", {
          "data-slot": "sidebar-menu-sub-item",
          "data-sidebar": "menu-sub-item",
          className: (0, i.cn)("group/menu-sub-item relative", a),
          ...b,
        });
      }
      function $({
        asChild: a = !1,
        size: b = "md",
        isActive: c = !1,
        className: e,
        ...g
      }) {
        let h = a ? f.DX : "a";
        return (0, d.jsx)(h, {
          "data-slot": "sidebar-menu-sub-button",
          "data-sidebar": "menu-sub-button",
          "data-size": b,
          "data-active": c,
          className: (0, i.cn)(
            "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 outline-hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
            "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
            "sm" === b && "text-xs",
            "md" === b && "text-sm",
            "group-data-[collapsible=icon]:hidden",
            e
          ),
          ...g,
        });
      }
    },
    31405: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => g });
      var d = c(60687);
      c(43210);
      var e = c(23205),
        f = c(92363);
      let g = () =>
        (0, d.jsx)(e.SidebarMenu, {
          children: (0, d.jsx)(e.SidebarMenuItem, {
            children: (0, d.jsxs)(e.SidebarMenuButton, {
              size: "lg",
              className:
                "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
              children: [
                (0, d.jsx)("div", {
                  className:
                    "flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary dark:bg-sidebar-accent text-sidebar-primary-foreground",
                  children: (0, d.jsx)(f.A, { className: "size-4" }),
                }),
                (0, d.jsxs)("div", {
                  className: "grid flex-1 text-left text-sm leading-tight",
                  children: [
                    (0, d.jsx)("span", {
                      className: "truncate font-semibold",
                      children: "Terry",
                    }),
                    (0, d.jsx)("span", {
                      className: "truncate text-xs",
                      children: "SUPER ADMIN",
                    }),
                  ],
                }),
              ],
            }),
          }),
        });
    },
    35950: (a, b, c) => {
      "use strict";
      c.d(b, { w: () => g });
      var d = c(60687);
      c(43210);
      var e = c(62369),
        f = c(4780);
      function g({
        className: a,
        orientation: b = "horizontal",
        decorative: c = !0,
        ...g
      }) {
        return (0, d.jsx)(e.b, {
          "data-slot": "separator",
          decorative: c,
          orientation: b,
          className: (0, f.cn)(
            "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
            a
          ),
          ...g,
        });
      }
    },
    50417: (a, b, c) => {
      "use strict";
      c.r(b),
        c.d(b, {
          Sidebar: () => e,
          SidebarContent: () => f,
          SidebarFooter: () => g,
          SidebarGroup: () => h,
          SidebarGroupAction: () => i,
          SidebarGroupContent: () => j,
          SidebarGroupLabel: () => k,
          SidebarHeader: () => l,
          SidebarInput: () => m,
          SidebarInset: () => n,
          SidebarMenu: () => o,
          SidebarMenuAction: () => p,
          SidebarMenuBadge: () => q,
          SidebarMenuButton: () => r,
          SidebarMenuItem: () => s,
          SidebarMenuSkeleton: () => t,
          SidebarMenuSub: () => u,
          SidebarMenuSubButton: () => v,
          SidebarMenuSubItem: () => w,
          SidebarProvider: () => x,
          SidebarRail: () => y,
          SidebarSeparator: () => z,
          SidebarTrigger: () => A,
          useSidebar: () => B,
        });
      var d = c(61369);
      let e = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call Sidebar() from the server but Sidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "Sidebar"
        ),
        f = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarContent() from the server but SidebarContent is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarContent"
        ),
        g = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarFooter() from the server but SidebarFooter is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarFooter"
        ),
        h = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarGroup() from the server but SidebarGroup is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarGroup"
        ),
        i = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarGroupAction() from the server but SidebarGroupAction is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarGroupAction"
        ),
        j = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarGroupContent() from the server but SidebarGroupContent is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarGroupContent"
        ),
        k = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarGroupLabel() from the server but SidebarGroupLabel is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarGroupLabel"
        ),
        l = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarHeader() from the server but SidebarHeader is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarHeader"
        ),
        m = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarInput() from the server but SidebarInput is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarInput"
        ),
        n = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarInset() from the server but SidebarInset is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarInset"
        ),
        o = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenu() from the server but SidebarMenu is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenu"
        ),
        p = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuAction() from the server but SidebarMenuAction is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuAction"
        ),
        q = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuBadge() from the server but SidebarMenuBadge is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuBadge"
        ),
        r = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuButton() from the server but SidebarMenuButton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuButton"
        ),
        s = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuItem() from the server but SidebarMenuItem is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuItem"
        ),
        t = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuSkeleton() from the server but SidebarMenuSkeleton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuSkeleton"
        ),
        u = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuSub() from the server but SidebarMenuSub is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuSub"
        ),
        v = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuSubButton() from the server but SidebarMenuSubButton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuSubButton"
        ),
        w = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarMenuSubItem() from the server but SidebarMenuSubItem is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarMenuSubItem"
        ),
        x = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarProvider() from the server but SidebarProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarProvider"
        ),
        y = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarRail() from the server but SidebarRail is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarRail"
        ),
        z = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarSeparator() from the server but SidebarSeparator is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarSeparator"
        ),
        A = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call SidebarTrigger() from the server but SidebarTrigger is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "SidebarTrigger"
        ),
        B = (0, d.registerClientReference)(
          function () {
            throw Error(
              "Attempted to call useSidebar() from the server but useSidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
            );
          },
          "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/ui/sidebar.tsx",
          "useSidebar"
        );
    },
    54861: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => d });
      let d = (0, c(61369).registerClientReference)(
        function () {
          throw Error(
            "Attempted to call the default export of \"/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/nav-group.client.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
          );
        },
        "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/nav-group.client.tsx",
        "default"
      );
    },
    65874: (a, b, c) => {
      Promise.resolve().then(c.bind(c, 75941));
    },
    67920: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => d });
      let d = (0, c(61369).registerClientReference)(
        function () {
          throw Error(
            "Attempted to call the default export of \"/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/sidebar-header.client.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
          );
        },
        "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/sidebar-header.client.tsx",
        "default"
      );
    },
    73659: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => I });
      var d = c(60687),
        e = c(23205),
        f = c(16189),
        g = c(43210),
        h = c(4780),
        i = c(85814),
        j = c.n(i),
        k = c(8730);
      let l = (0, c(24224).F)(
        "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
        {
          variants: {
            variant: {
              default:
                "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
              secondary:
                "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
              destructive:
                "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
              outline:
                "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
            },
          },
          defaultVariants: { variant: "default" },
        }
      );
      function m({ className: a, variant: b, asChild: c = !1, ...e }) {
        let f = c ? k.DX : "span";
        return (0, d.jsx)(f, {
          "data-slot": "badge",
          className: (0, h.cn)(l({ variant: b }), a),
          ...e,
        });
      }
      var n = c(95682);
      function o({ ...a }) {
        return (0, d.jsx)(n.bL, { "data-slot": "collapsible", ...a });
      }
      function p({ ...a }) {
        return (0, d.jsx)(n.R6, { "data-slot": "collapsible-trigger", ...a });
      }
      function q({ ...a }) {
        return (0, d.jsx)(n.Ke, { "data-slot": "collapsible-content", ...a });
      }
      var r = c(14952),
        s = c(21342),
        t = c(94888);
      let u = ({ children: a }) =>
          (0, d.jsx)(m, {
            className: "rounded-full px-1 py-0 text-xs",
            children: a,
          }),
        v = ({ href: a, item: b }) => {
          let { setOpenMobile: c } = (0, e.useSidebar)(),
            { isClient: f } = (0, t.A)();
          return (0, d.jsx)(e.SidebarMenuItem, {
            children: (0, d.jsx)(e.SidebarMenuButton, {
              asChild: !0,
              isActive: f ? (0, h.Z)(a, b) : void 0,
              tooltip: b.title,
              children: (0, d.jsxs)(j(), {
                href: b.url,
                onClick: () => c(!1),
                children: [
                  b.icon && (0, d.jsx)(b.icon, {}),
                  (0, d.jsx)("span", { children: b.title }),
                  b.badge && (0, d.jsx)(u, { children: b.badge }),
                ],
              }),
            }),
          });
        },
        w = ({ item: a, href: b }) => {
          let [c, f] = (0, g.useState)(!1),
            { isClient: i } = (0, t.A)(),
            { setOpenMobile: k } = (0, e.useSidebar)();
          return (
            (0, g.useEffect)(() => {
              i &&
                a.items.forEach((a) => {
                  (0, h.Z)(b, a) && f(!0);
                });
            }, [b, a, i]),
            (0, d.jsx)(o, {
              open: c,
              onOpenChange: f,
              asChild: !0,
              defaultOpen: (0, h.Z)(b, a),
              className: "group/collapsible",
              children: (0, d.jsxs)(e.SidebarMenuItem, {
                children: [
                  (0, d.jsx)(p, {
                    asChild: !0,
                    children: (0, d.jsxs)(e.SidebarMenuButton, {
                      tooltip: a.title,
                      children: [
                        a.icon && (0, d.jsx)(a.icon, {}),
                        (0, d.jsx)("span", { children: a.title }),
                        a.badge && (0, d.jsx)(u, { children: a.badge }),
                        (0, d.jsx)(r.A, {
                          className:
                            "ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90",
                        }),
                      ],
                    }),
                  }),
                  (0, d.jsx)(q, {
                    className: "CollapsibleContent",
                    children: (0, d.jsx)(e.SidebarMenuSub, {
                      children: a.items.map((a) =>
                        (0, d.jsx)(
                          e.SidebarMenuSubItem,
                          {
                            children: (0, d.jsx)(e.SidebarMenuSubButton, {
                              asChild: !0,
                              isActive: (0, h.Z)(b, a),
                              children: (0, d.jsxs)(j(), {
                                href: a.url,
                                onClick: () => k(!1),
                                children: [
                                  a.icon && (0, d.jsx)(a.icon, {}),
                                  (0, d.jsx)("span", { children: a.title }),
                                  a.badge &&
                                    (0, d.jsx)(u, { children: a.badge }),
                                ],
                              }),
                            }),
                          },
                          a.title
                        )
                      ),
                    }),
                  }),
                ],
              }),
            })
          );
        },
        x = ({ item: a, href: b }) =>
          (0, d.jsx)(e.SidebarMenuItem, {
            children: (0, d.jsxs)(s.rI, {
              children: [
                (0, d.jsx)(s.ty, {
                  asChild: !0,
                  children: (0, d.jsxs)(e.SidebarMenuButton, {
                    tooltip: a.title,
                    isActive: (0, h.Z)(b, a),
                    children: [
                      a.icon && (0, d.jsx)(a.icon, {}),
                      (0, d.jsx)("span", { children: a.title }),
                      a.badge && (0, d.jsx)(u, { children: a.badge }),
                      (0, d.jsx)(r.A, {
                        className:
                          "ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90",
                      }),
                    ],
                  }),
                }),
                (0, d.jsxs)(s.SQ, {
                  side: "right",
                  align: "start",
                  sideOffset: 4,
                  children: [
                    (0, d.jsxs)(s.lp, {
                      children: [a.title, " ", a.badge ? `(${a.badge})` : ""],
                    }),
                    (0, d.jsx)(s.mB, {}),
                    a.items.map((a) =>
                      (0, d.jsx)(
                        s._2,
                        {
                          asChild: !0,
                          children: (0, d.jsxs)(j(), {
                            href: a.url,
                            className: `${
                              (0, h.Z)(b, a) ? "bg-secondary" : ""
                            }`,
                            children: [
                              a.icon && (0, d.jsx)(a.icon, {}),
                              (0, d.jsx)("span", {
                                className: "max-w-52 text-wrap",
                                children: a.title,
                              }),
                              a.badge &&
                                (0, d.jsx)("span", {
                                  className: "ml-auto text-xs",
                                  children: a.badge,
                                }),
                            ],
                          }),
                        },
                        `${a.title}-${a.url}`
                      )
                    ),
                  ],
                }),
              ],
            }),
          });
      var y = c(49625),
        z = c(41312),
        A = c(84027),
        B = c(36038),
        C = c(82679),
        D = c(98971),
        E = c(95509),
        F = c(80015),
        G = c(44709);
      let H = [
        {
          title: "General",
          items: [{ title: "Dashboard", icon: y.A, url: "/dashboard" }],
        },
        {
          title: "Hinthar Property",
          items: [
            { title: "User", icon: z.A, url: "/dashboard/property/user" },
          ],
        },
        {
          title: "Other",
          items: [
            {
              title: "Setting",
              icon: A.A,
              items: [
                { title: "Profile", url: "/admin/setting/profile", icon: B.A },
                { title: "Account", url: "/admin/setting/account", icon: C.A },
                {
                  title: "Appearance",
                  url: "/admin/setting/appearance",
                  icon: D.A,
                },
                {
                  title: "Notification",
                  url: "/admin/setting/notification",
                  icon: E.A,
                },
                { title: "Display", url: "/admin/setting/display", icon: F.A },
              ],
            },
            { title: "Help Center", icon: G.A, url: "/admin/help-center" },
          ],
        },
      ];
      function I() {
        let { state: a } = (0, e.useSidebar)(),
          b = (0, f.usePathname)();
        return (0, d.jsx)(d.Fragment, {
          children: H.map(({ items: c, title: f }, g) =>
            (0, d.jsxs)(
              e.SidebarGroup,
              {
                children: [
                  (0, d.jsx)(e.SidebarGroupLabel, { children: f }),
                  (0, d.jsx)(e.SidebarMenu, {
                    children: c.map((c) => {
                      let e = `${c.title}-${c.url}`;
                      return c.items
                        ? "collapsed" === a
                          ? (0, d.jsx)(x, { item: c, href: b }, e)
                          : (0, d.jsx)(w, { item: c, href: b }, e)
                        : (0, d.jsx)(v, { item: c, href: b }, e);
                    }),
                  }),
                ],
              },
              g
            )
          ),
        });
      }
    },
    75941: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => u });
      var d = c(60687),
        e = c(43210),
        f = c.n(e),
        g = c(4780),
        h = c(35950),
        i = c(23205),
        j = c(16189),
        k = c(29523),
        l = c(21342),
        m = c(21134),
        n = c(363),
        o = c(13964);
      c(94888);
      let p = (0, e.createContext)({ theme: "system", setTheme: () => null });
      function q() {
        let { theme: a, setTheme: b } = (() => {
          let a = (0, e.useContext)(p);
          if (void 0 === a)
            throw Error("useTheme must be used within a ThemeProvider");
          return a;
        })();
        return (0, d.jsxs)(l.rI, {
          modal: !1,
          children: [
            (0, d.jsx)(l.ty, {
              asChild: !0,
              children: (0, d.jsxs)(k.$, {
                variant: "ghost",
                size: "icon",
                className: "scale-95 rounded-full",
                children: [
                  (0, d.jsx)(m.A, {
                    className:
                      "size-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0",
                  }),
                  (0, d.jsx)(n.A, {
                    className:
                      "absolute size-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100",
                  }),
                  (0, d.jsx)("span", {
                    className: "sr-only",
                    children: "Toggle theme",
                  }),
                ],
              }),
            }),
            (0, d.jsxs)(l.SQ, {
              align: "end",
              children: [
                (0, d.jsxs)(l._2, {
                  onClick: () => b("light"),
                  children: [
                    "Light",
                    (0, d.jsx)(o.A, {
                      size: 14,
                      className: (0, g.cn)(
                        "ml-auto",
                        "light" !== a && "hidden"
                      ),
                    }),
                  ],
                }),
                (0, d.jsxs)(l._2, {
                  onClick: () => b("dark"),
                  children: [
                    "Dark",
                    (0, d.jsx)(o.A, {
                      size: 14,
                      className: (0, g.cn)("ml-auto", "dark" !== a && "hidden"),
                    }),
                  ],
                }),
                (0, d.jsxs)(l._2, {
                  onClick: () => b("system"),
                  children: [
                    "System",
                    (0, d.jsx)(o.A, {
                      size: 14,
                      className: (0, g.cn)(
                        "ml-auto",
                        "system" !== a && "hidden"
                      ),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      var r = c(99270);
      let s = ({ className: a, placeholder: b }) =>
          (0, d.jsxs)(k.$, {
            variant: "outline",
            className: (0, g.cn)(
              "relative h-8 w-full flex-1 justify-start rounded-md bg-muted/25 text-sm font-normal text-muted-foreground shadow-none hover:bg-muted/50 sm:pr-12 md:w-40 md:flex-none lg:w-56 xl:w-64",
              a
            ),
            children: [
              (0, d.jsx)(r.A, {
                "aria-hidden": "true",
                className: "absolute left-1.5 top-1/2 -translate-y-1/2",
              }),
              (0, d.jsx)("span", { className: "ml-3", children: b }),
              (0, d.jsxs)("kbd", {
                className:
                  "pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex",
                children: [
                  (0, d.jsx)("span", { className: "text-xs", children: "⌘" }),
                  "K",
                ],
              }),
            ],
          }),
        t = ["Overview", "Product", " Settings", "Customer"],
        u = ({ className: a, fixed: b, ...c }) => {
          let [k, l] = (0, e.useState)(0),
            m = "/admin/dashboard" === (0, j.usePathname)();
          return (
            f().useEffect(() => {
              let a = () => {
                l(
                  document.body.scrollTop || document.documentElement.scrollTop
                );
              };
              return (
                document.addEventListener("scroll", a, { passive: !0 }),
                () => document.removeEventListener("scroll", a)
              );
            }, []),
            (0, d.jsxs)("header", {
              className: (0, g.cn)(
                "flex items-center gap-3 bg-background p-4 sm:gap-4",
                b &&
                  "header-fixed peer/header fixed z-50 w-[inherit] rounded-md",
                k > 10 && b ? "shadow" : "shadow-none",
                a
              ),
              ...c,
              children: [
                (0, d.jsx)(i.SidebarTrigger, {
                  variant: "outline",
                  className: "scale-125 sm:scale-100",
                }),
                (0, d.jsx)(h.w, { orientation: "vertical", className: "h-6" }),
                (0, d.jsxs)("div", {
                  className: `flex  w-full ${
                    m ? "justify-between" : "items-center"
                  }`,
                  children: [
                    m &&
                      (0, d.jsx)("div", {
                        className: "space-x-7 flex justify-center items-center",
                        children: t.map((a, b) =>
                          (0, d.jsx)(
                            "span",
                            {
                              className: (0, g.cn)(
                                "text-[14px] first:text-black first:dark:text-foreground font-medium text-neutral-500"
                              ),
                              children: a,
                            },
                            b
                          )
                        ),
                      }),
                    (0, d.jsxs)("div", {
                      className: `flex items-center gap-5 ${
                        m ? "justify-start" : "justify-between flex-1"
                      }`,
                      children: [
                        (0, d.jsx)(s, {
                          className: "hidden lg:flex",
                          placeholder: "Search...",
                          type: "text",
                        }),
                        (0, d.jsx)(q, {}),
                      ],
                    }),
                  ],
                }),
              ],
            })
          );
        };
    },
    93858: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => v });
      var d = c(60687),
        e = c(17971),
        f = c(56085),
        g = c(70742),
        h = c(85778),
        i = c(97051),
        j = c(40083);
      c(43210);
      var k = c(11096),
        l = c(4780);
      function m({ className: a, ...b }) {
        return (0, d.jsx)(k.bL, {
          "data-slot": "avatar",
          className: (0, l.cn)(
            "relative flex size-8 shrink-0 overflow-hidden rounded-full",
            a
          ),
          ...b,
        });
      }
      function n({ className: a, ...b }) {
        return (0, d.jsx)(k._V, {
          "data-slot": "avatar-image",
          className: (0, l.cn)("aspect-square size-full", a),
          ...b,
        });
      }
      function o({ className: a, ...b }) {
        return (0, d.jsx)(k.H4, {
          "data-slot": "avatar-fallback",
          className: (0, l.cn)(
            "bg-muted flex size-full items-center justify-center rounded-full",
            a
          ),
          ...b,
        });
      }
      var p = c(21342),
        q = c(23205),
        r = c(85814),
        s = c.n(r);
      let t = (0, c(25219).MB)({ baseURL: "http://localhost:3000" });
      var u = c(16189);
      let v = function () {
        let { isMobile: a } = (0, q.useSidebar)(),
          b = (0, u.useRouter)(),
          c = async () => {
            await t.signOut(), b.replace("/");
          };
        return (0, d.jsx)(q.SidebarMenu, {
          children: (0, d.jsx)(q.SidebarMenuItem, {
            children: (0, d.jsxs)(p.rI, {
              children: [
                (0, d.jsx)(p.ty, {
                  asChild: !0,
                  children: (0, d.jsxs)(q.SidebarMenuButton, {
                    size: "lg",
                    className:
                      "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
                    children: [
                      (0, d.jsxs)(m, {
                        className: "h-8 w-8 rounded-lg",
                        children: [
                          (0, d.jsx)(n, {
                            src: "https://i.pravatar.cc/300",
                            alt: "terry",
                          }),
                          (0, d.jsx)(o, {
                            className: "rounded-lg",
                            children: "SN",
                          }),
                        ],
                      }),
                      (0, d.jsx)("div", {
                        className:
                          "grid flex-1 text-left text-sm leading-tight",
                        children: (0, d.jsxs)(d.Fragment, {
                          children: [
                            (0, d.jsx)("span", {
                              className: "truncate font-semibold",
                              children: "Terry",
                            }),
                            (0, d.jsx)("span", {
                              className: "truncate text-xs",
                              children: "terry@gmail.com",
                            }),
                          ],
                        }),
                      }),
                      (0, d.jsx)(e.A, { className: "ml-auto size-4" }),
                    ],
                  }),
                }),
                (0, d.jsxs)(p.SQ, {
                  className:
                    "w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg",
                  side: a ? "bottom" : "right",
                  align: "end",
                  sideOffset: 4,
                  children: [
                    (0, d.jsx)(p.lp, {
                      className: "p-0 font-normal",
                      children: (0, d.jsxs)("div", {
                        className:
                          "flex items-center gap-2 px-1 py-1.5 text-left text-sm",
                        children: [
                          (0, d.jsxs)(m, {
                            className: "h-8 w-8 rounded-lg",
                            children: [
                              (0, d.jsx)(n, {
                                src: "https://i.pravatar.cc/300",
                                alt: "user",
                              }),
                              (0, d.jsx)(o, {
                                className: "rounded-lg",
                                children: "SN",
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className:
                              "grid flex-1 text-left text-sm leading-tight",
                            children: [
                              (0, d.jsx)("span", {
                                className: "truncate font-semibold",
                                children: "Terry",
                              }),
                              (0, d.jsx)("span", {
                                className: "truncate text-xs",
                                children: "terry@gmail.com",
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, d.jsx)(p.mB, {}),
                    (0, d.jsx)(p.I, {
                      children: (0, d.jsxs)(p._2, {
                        children: [(0, d.jsx)(f.A, {}), "Upgrade to Pro"],
                      }),
                    }),
                    (0, d.jsx)(p.mB, {}),
                    (0, d.jsxs)(p.I, {
                      children: [
                        (0, d.jsx)(p._2, {
                          asChild: !0,
                          children: (0, d.jsxs)(s(), {
                            href: "/settings/account",
                            children: [(0, d.jsx)(g.A, {}), "Account"],
                          }),
                        }),
                        (0, d.jsx)(p._2, {
                          asChild: !0,
                          children: (0, d.jsxs)(s(), {
                            href: "/settings",
                            children: [(0, d.jsx)(h.A, {}), "Billing"],
                          }),
                        }),
                        (0, d.jsx)(p._2, {
                          asChild: !0,
                          children: (0, d.jsxs)(s(), {
                            href: "/settings/notifications",
                            children: [(0, d.jsx)(i.A, {}), "Notifications"],
                          }),
                        }),
                      ],
                    }),
                    (0, d.jsx)(p.mB, {}),
                    (0, d.jsxs)(p._2, {
                      onClick: c,
                      children: [(0, d.jsx)(j.A, {}), "Log out"],
                    }),
                  ],
                }),
              ],
            }),
          }),
        });
      };
    },
    94189: (a, b, c) => {
      "use strict";
      c.d(b, { default: () => d });
      let d = (0, c(61369).registerClientReference)(
        function () {
          throw Error(
            "Attempted to call the default export of \"/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/nav-user.client.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
          );
        },
        "/Users/terry/Desktop/Projects/Ko Min Khant/admin/hinthar-property-admin-dashboard/src/components/layout/nav-user.client.tsx",
        "default"
      );
    },
    94888: (a, b, c) => {
      "use strict";
      c.d(b, { A: () => e });
      var d = c(43210);
      let e = () => {
        let [a, b] = (0, d.useState)(!1);
        return (
          (0, d.useEffect)(
            () => (
              b(!0),
              () => {
                b(!1);
              }
            ),
            []
          ),
          { isClient: a }
        );
      };
    },
  });
