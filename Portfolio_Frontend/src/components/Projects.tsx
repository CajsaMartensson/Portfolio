import type { ProjectDto } from '../types/portfolio'
import { SectionHeading } from './SectionHeading'

interface ProjectsProps {
  projects: ProjectDto[]
}

function getTechnologyTags(technologies: string): string[] {
  return technologies
    .split(/[,;|]/)
    .map((technology) => technology.trim())
    .filter(Boolean)
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section className="content-section page-shell" id="projekt">
      <SectionHeading
        number="02"
        eyebrow="Utvalda arbeten"
        title="Projekt"
        description="Saker jag har byggt, utforskat och lärt mig längs vägen."
      />
      {projects.length === 0 ? (
        <div className="empty-projects">
          <span className="empty-mark" aria-hidden="true">
            ✳
          </span>
          <p>
            Projekt och LIA-case läggs upp här inom kort. Håll gärna utkik.
          </p>
        </div>
      ) : (
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.id}>
              {project.imageUrl && (
                <img
                  className="project-image"
                  src={project.imageUrl}
                  alt=""
                  loading="lazy"
                />
              )}
              <div className="project-card-topline">
                <span>Projekt {String(index + 1).padStart(2, '0')}</span>
                {project.isFeatured && <span>Utvalt</span>}
              </div>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.shortDescription}</p>
              <p className="project-description">{project.fullDescription}</p>
              <ul className="tag-list" aria-label="Tekniker">
                {getTechnologyTags(project.technologies).map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <div className="project-links">
                {project.gitHubUrl && (
                  <a
                    className="text-link"
                    href={project.gitHubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    className="text-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
