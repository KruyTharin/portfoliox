import { TECH_STACK } from "../data/tech-stack";
import { SubpageHeader } from "./SubpageHeader";
import { Card } from "./Card";

export function TechStack() {
  return (
    <section id="tech">
      <SubpageHeader
        title="Tech Stack"
        description="Tools and technologies I work with regularly to build modern web applications."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {TECH_STACK.map((tech) => (
          <Card key={tech.name}>
            <div className="flex items-center gap-3">
              {tech.customUrl ? (
                <img
                  src={tech.customUrl}
                  alt=""
                  className="w-6 h-6 grayscale dark:invert opacity-60 group-hover:opacity-100 transition-opacity"
                />
              ) : (
                <img
                  src={`https://cdn.simpleicons.org/${
                    tech.slug || tech.name.toLowerCase().replace(".", "dot")
                  }`}
                  alt=""
                  className="w-6 h-6 grayscale dark:invert opacity-60 group-hover:opacity-100 transition-opacity"
                />
              )}
              <span className="text-sm font-medium text-foreground/70 group-hover:text-foreground transition-colors">
                {tech.name}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
