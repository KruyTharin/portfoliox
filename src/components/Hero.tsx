import { Link } from "@tanstack/react-router";
import { email, SOCIAL_LINKS } from "../data/socials";

export function Hero() {
  return (
    <section className="intro">
      <h1>Tharin Kruy</h1>
      <p>
        Hi, I’m Tharin. I go by Rasen, a nickname inspired by Naruto’s
        Rasenshuriken. I’m a software engineer who loves figuring out how
        things work.
      </p>
      <p>
        I enjoy building software that solves real problems, from the first tap
        on a screen to the systems behind it.
      </p>
      <p>
        My academic background is in software development at{" "}
        <a href="https://www.norton-u.com/" target="_blank" rel="noopener noreferrer">
          NU
        </a>, and my professional experience
        spans backend engineering, system integration, banking technology, and
        mobile development.
      </p>
      <p>
        Explore my <Link to="/experience">experience</Link>,{" "}
        <Link to="/education">education</Link>, and the{" "}
        <Link to="/projects">projects</Link> I've worked on.
      </p>
      <p className="mt-10">What are you building? I'd love to hear about it.</p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {SOCIAL_LINKS.filter(({ external }) => external).map(({ label, href }, index) => (
          <span key={label} className="inline-flex items-center gap-3">
            {index > 0 && <span aria-hidden="true">·</span>}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>
          </span>
        ))}
      </div>
      <p className="mt-4">
        Or mail me at <a href={`mailto:${email}`}>{email}</a>
      </p>
    </section>
  );
}
