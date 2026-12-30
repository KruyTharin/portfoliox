import { createFileRoute } from "@tanstack/react-router";
import { pageSeo } from "../lib/seo";
import { Education } from "../components/Education";

export const Route = createFileRoute("/education")({
  head: () =>
    pageSeo(
      "/education",
      "Education | Tharin Kruy (Rasen)",
      "Tharin Kruy earned a Bachelor of Software Engineering at Norton University. Explore his coursework in system design, databases, and web development.",
    ),
  component: EducationPage,
});

function EducationPage() {
  return <Education />;
}
