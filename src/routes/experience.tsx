import { createFileRoute } from "@tanstack/react-router";
import { pageSeo } from "../lib/seo";
import { WorkExperience } from "../components/WorkExperience";

export const Route = createFileRoute("/experience")({
  head: () =>
    pageSeo(
      "/experience",
      "Experience | Tharin Kruy (Rasen)",
      "Explore Tharin Kruy’s work at Wing Bank, Chip Mong Bank, Mantisy, and OneWorld Technology, from banking mini-apps to AI-powered identity verification.",
    ),
  component: WorkPage,
});

function WorkPage() {
  return <WorkExperience />;
}
