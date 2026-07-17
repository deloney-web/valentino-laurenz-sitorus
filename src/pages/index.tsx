import { PageContent } from "@/components/PageContent";
import { PageWrapper } from "@/components/PageWrapper";
import Link from "next/link";

interface Project {
  name: string;
  role: string;
  period: string;
}

const PROJECTS: Project[] = [
  {
    name: "jadi fluent",
    role: "ceo, founder",
    period: "2026 - present",
  },
  {
    name: "stealth startup",
    role: "ceo, founder",
    period: "2024 - 2025",
  },
  {
    name: "outcomp studio",
    role: "ceo, founder",
    period: "2024 - 2024",
  },
];

export default function Home() {
  return (
    <PageWrapper>
      <PageContent>
        <main className="text-primary flex h-full flex-col gap-6 text-sm max-md:pb-14">
          <header className="flex flex-col">
            <p className="mb-2">
              founder and full-stack developer building AI products.
              <br />
              self-taught builder obsessed with clean design and great user
              experiences.
              <br />
              currently building{" "}
              <span className="font-medium">Jadi Fluent</span>.
            </p>
            <nav className="flex flex-row flex-wrap gap-6 gap-y-1" aria-label="Social links">
              <a
                className="text-tertiary hover:text-primary cursor-pointer whitespace-nowrap transition-colors duration-100"
                href="https://github.com/deloney-web"
                target="_blank"
                rel="noopener noreferrer"
              >
                github
              </a>
              <a
                href="mailto:valenlangia@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tertiary hover:text-primary cursor-pointer whitespace-nowrap transition-colors duration-100"
              >
                message
              </a>
            </nav>
          </header>

          <section id="projects" className="flex flex-col gap-2" aria-label="Experience">
            <h3 className="leading-none font-bold">experience</h3>

            <div className="text-primary relative ml-3 flex flex-col gap-1.5">
              {PROJECTS.map((project) => (
                <article key={project.name} className="flex flex-col">
                  <p>
                    <span className="font-medium">{project.name}</span>{" "}
                    <span className="font-normal italic">
                      ({project.period})
                    </span>
                  </p>
                  <p className="text-tertiary">{project.role}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="flex flex-col gap-2" aria-label="Contact">
            <h3 className="leading-none font-bold">contact</h3>
            <div className="ml-3">
              <p>
                reach out at{" "}
                <a
                  href="mailto:valenlangia@gmail.com"
                  className="font-medium hover:text-secondary underline underline-offset-2"
                >
                  valenlangia@gmail.com
                </a>
              </p>
            </div>
          </section>
        </main>
      </PageContent>
    </PageWrapper>
  );
}
