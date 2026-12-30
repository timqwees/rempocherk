import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import appCss from "@/index.css?url";
import { LOGOS } from "@/components/site/siteData";
import FloatingContact from "@/components/site/FloatingContact";
import GlobalLeadDialog from "@/components/site/GlobalLeadDialog";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Почерк ремонта" },
      { name: "publisher", content: "ООО «ПРОЕКТ КВАРТИРА»" },
      { name: "theme-color", content: "#f4f0e9" },
      { title: "Почерк ремонта — дизайн интерьера и ремонт в Москве" },
      {
        name: "description",
        content:
          "Студия «Почерк ремонта»: дизайн-проект, ремонт под ключ и комплектация квартир, офисов и ресторанов в Москве.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: LOGOS.markSvg },
      { rel: "apple-touch-icon", href: LOGOS.mark },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <Outlet />
      <FloatingContact />
      <GlobalLeadDialog />
      <Toaster />
    </>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
