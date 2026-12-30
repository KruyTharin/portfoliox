export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements?: string[];
  tags: string[];
  website?: string;
}

export const EXPERIENCES: Experience[] = [
  {
    company: "Wing Bank",
    role: "Full Stack Engineer",
    period: "Aug 2025 — Present",
    website: "https://www.wingbank.com.kh/en",
    description:
      "Researching, integrating, and deploying AI-powered backend services for facial recognition, identity verification, and conversational AI systems.",
    achievements: [
      "Developed backend APIs for AI-powered facial recognition and identity verification.",
      "Integrated facial recognition models with Qdrant for high-dimensional vector storage and similarity search.",
      "Migrated chatbot data from Firebase Firestore to PostgreSQL, transitioning from NoSQL to relational storage.",
      "Implemented chatbot memory migration by converting historical chat sessions from PostgreSQL into vector embeddings and storing them in Qdrant.",
    ],
    tags: ["Nest.js", "Vault", "Qdrant", "PostgreSQL"],
  },
  {
    company: "Chip Mong Bank",
    role: "Web Developer",
    period: "Aug 2024 — Aug 2025",
    website: "https://www.chipmongbank.com/en",
    description:
      "Developed banking mini-apps and internal management portals, integrating with core banking and loan management systems.",
    achievements: [
      "Developed a CRM mini-app for loan operations with end-to-end eKYC integration and offline functionality across multiple devices.",
      "Developed an internal management portal for managing configurations across mobile and internet banking platforms.",
      "Developed core JavaScript Bridge (JSBridge) libraries to enable communication between web mini-apps and native mobile applications, integrating them with various banking services.",
    ],
    tags: ["Java Spring", "Nest.Js", "Vue.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    company: "Mantisy",
    role: "Web Developer",
    period: "Jul 2023 — Aug 2024",
    description:
      "Focused on building back-office management tools and mobile mini-apps for parking systems and booking apps.",
    achievements: [
      "Built a mini-app for booking places that includes payment integration with local ABA Bank.",
      "Developed back-office applications to manage data for parking and booking services.",
      "Created and maintained websites for organizations and several government projects.",
    ],
    tags: ["Nest.js", "Vue.js", "Nuxt.js", "Tailwind CSS"],
  },
  {
    company: "OneWorld Technology",
    role: "Web Developer",
    period: "Nov 2022 — Jun 2023",
    website: "https://www.oneworldsoftware.com/home",
    description:
      "Started by building various website designs and implementing content management systems for web projects.",
    achievements: [
      "Designed and developed multiple responsive websites with a focus on clean user interfaces.",
      "Implemented Strapi CMS to allow clients to easily manage and update their website content.",
    ],
    tags: ["Next.js", "Strapi", "Tailwind CSS"],
  },
];
