import { HeadContent, Link, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router";
import { ThemeToggle } from "../components/ThemeToggle";
import { ArrowLeft } from "lucide-react";
import { Skyline } from "../components/Skyline";
import { profileImage } from "../lib/seo";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { name: "author", content: "Tharin Kruy" },
      { property: "og:site_name", content: "Tharin Kruy (Rasen)" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: profileImage },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1254" },
      { property: "og:image:height", content: "1254" },
      { property: "og:image:alt", content: "Tharin Kruy (Rasen)" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:image", content: profileImage },
      { name: "twitter:image:alt", content: "Tharin Kruy (Rasen)" },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/png",
        href: "/profile-rounded.png",
      },
      {
        rel: "shortcut icon",
        type: "image/png",
        href: "/profile-rounded.png",
      },
    ],
  }),

  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const isHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });

  return (
    <html lang="en" prefix="og: https://ogp.me/ns#">
      <head>
        <HeadContent />
      </head>
      <body>
        <Skyline />
        <main className={isHome ? undefined : "subpage"}>
          <ThemeToggle />
          {!isHome && (
            <Link to="/" className="back-link">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to home
            </Link>
          )}
          {children}
        </main>
        <Scripts />
      </body>
    </html>
  );
}
