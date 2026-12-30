import { EXPERIENCES } from "../data/experiences";

export function WorkExperience() {
  return (
    <section id="experience">
      <h1>Experience</h1>
      {EXPERIENCES.map(({ company, website, role, period, description, achievements, tags }) => (
        <article className="entry" key={company}>
          <h2>
            {website ? (
              <a href={website} target="_blank" rel="noopener noreferrer">
                {company}
              </a>
            ) : company}
          </h2>
          <p className="entry-meta">{role} · {period}</p>
          <p>{description}</p>
          {achievements && (
            <ul>
              {achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          )}
          <p className="entry-meta">{tags.join(" · ")}</p>
        </article>
      ))}
    </section>
  );
}
