import { projects } from "../data/portfolio"

const tagColors: Record<string, string> = {
  "React": "text-sky-400",
  "Flutter": "text-sky-400",
  "Dart": "text-cyan-400",
  "TypeScript": "text-blue-400",
  "Node.js": "text-emerald-400",
  "PostgreSQL": "text-blue-300",
  "PostGIS": "text-teal-400",
  "MongoDB": "text-green-400",
  "Spring Boot": "text-emerald-300",
  "Java": "text-orange-400",
  "MySQL": "text-cyan-400",
  "Python": "text-yellow-400",
  "Flask": "text-gray-400",
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28 md:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10 sm:mb-14 md:mb-16">
          <span className="inline-block text-xs sm:text-sm font-semibold tracking-widest uppercase gradient-text mb-3">
            Portfólio
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Projetos em Destaque
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted max-w-md mx-auto">
            Projetos acadêmicos desenvolvidos na FATEC utilizando metodologia ágil e aprendizagem por projetos.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project number + title */}
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <span className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-xs sm:text-sm font-bold gradient-text border border-border bg-accent-soft">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-bold text-lg sm:text-xl text-primary group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto pt-4 sm:pt-5 border-t border-border/50">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md bg-accent-soft ${tagColors[tag] || "text-muted"}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-border/50">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  Código
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
