import { createFileRoute } from "@tanstack/react-router";
import { pageSeo } from "../lib/seo";

export const Route = createFileRoute("/projects")({
  head: () =>
    pageSeo(
      "/projects",
      "Projects | Tharin Kruy (Rasen)",
      "Explore software built by Tharin Kruy (Rasen), including ST Cargo Express, chatbot memory at Wing Bank, and a JavaScript bridge for banking mini-apps.",
    ),
  component: Projects,
});

const projects = [
  {
    title: "ST Cargo Express",
    company: "Freelance",
    description:
      "Developed an end-to-end logistics platform for shipping between China and Cambodia, including operational management, shipment tracking, and customer-facing mobile applications for iOS and Android.",
  },
  {
    title: "Chatbot System",
    company: "Wing Bank",
    description:
      "Migrated chatbot data from Firebase Firestore to PostgreSQL and implemented semantic retrieval of historical conversations using vector embeddings and Qdrant.",
  },
  {
    title: "Facial Recognition & Identity Verification",
    company: "Wing Bank",
    description:
      "Developed backend APIs for identity verification and integrated facial recognition models with Qdrant for face embedding storage and similarity search.",
  },
  {
    title: "Banking JavaScript Bridge",
    company: "Chip Mong Bank",
    description:
      "Developed core JavaScript bridge libraries that enable communication between web mini-apps and native mobile applications, providing access to banking services.",
  },
  {
    title: "Loan CRM Mini-App",
    company: "Chip Mong Bank",
    description:
      "Developed a loan management mini-app with end-to-end electronic identity verification (eKYC) and offline support across multiple devices.",
  },
  {
    title: "Venue Booking Mini-App",
    company: "Mantisy",
    description:
      "Developed a mini-app that enables users to book venues and make payments through ABA Bank.",
  },
];

function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <p className="mb-10">
        A selection of software I've built and systems I've contributed to.
      </p>
      {projects.map(({ title, company, description }) => (
        <article className="entry" key={title}>
          <h2>{title}</h2>
          <p className="entry-meta">{company}</p>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}
