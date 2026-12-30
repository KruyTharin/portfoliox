import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import { SOCIAL_LINKS } from "../data/socials";
import { pageSeo, profileImage, siteUrl } from "../lib/seo";

const homepage = pageSeo(
  "/",
  "Tharin Kruy (Rasen) | Software Engineer",
  "I’m Tharin Kruy, also known as Rasen. I build backend services at Wing Bank. Explore my work in conversational AI, mobile banking, and logistics.",
);

export const Route = createFileRoute("/")({
  head: () => ({
    ...homepage,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: siteUrl + "/",
          mainEntity: {
            "@type": "Person",
            name: "Tharin Kruy",
            alternateName: "Rasen",
            jobTitle: "Software Engineer",
            image: profileImage,
            sameAs: SOCIAL_LINKS.filter(({ external }) => external).map(({ href }) => href),
          },
        }),
      },
    ],
  }),
  component: App,
});

function App() {
  return <Hero />;
}
