import { Github, Linkedin, Mail, Send } from "lucide-react";

export const email = "kruytharin17@gmail.com";

export const SOCIAL_LINKS = [
  {
    Icon: Github,
    label: "GitHub",
    href: "https://github.com/KruyTharin",
    external: true,
  },
  {
    Icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tharin-kruy-26469b261/",
    external: true,
  },
  {
    Icon: Send,
    label: "Telegram",
    href: "https://t.me/k3_rin",
    external: true,
  },
  {
    Icon: Mail,
    label: "Email",
    href: `mailto:${email}`,
    external: false,
  },
] as const;
