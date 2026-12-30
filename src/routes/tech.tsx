import { createFileRoute } from "@tanstack/react-router";
import { pageSeo } from "../lib/seo";
import { TechStack } from "../components/TechStack";

export const Route = createFileRoute("/tech")({
  head: () =>
    pageSeo(
      "/tech",
      "Tech Stack | Tharin Kruy (Rasen)",
      "The tools Tharin Kruy uses to build web apps and backend services, including TypeScript, NestJS, PostgreSQL, Qdrant, and Vue.js.",
    ),
  component: TechPage,
});

function TechPage() {
  return <TechStack />;
}
