import { useEffect, useState } from 'react'
import './App.css'
import { getOverview } from './services/api'
import type { OverviewResponse } from './types/portfolio'

function App() {
  const [overview, setOverview] = useState<OverviewResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    getOverview(controller.signal)
      .then(setOverview)
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) {
          return
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : 'Ett oväntat fel inträffade när portfolion skulle hämtas.',
        )
      })

    return () => controller.abort()
  }, [])

  if (error) {
    return (
      <main className="status-page">
        <div>
          <h1>Kunde inte hämta portfolion</h1>
          <p className="error-message">{error}</p>
        </div>
      </main>
    )
  }

  if (!overview) {
    return (
      <main className="status-page" aria-live="polite">
        <p>Laddar portfolio...</p>
      </main>
    )
  }

  const profile = overview.profileInfo

  return (
    <main className="portfolio">
      <header className="portfolio-header">
        <p className="eyebrow">Portfolio</p>
        <h1>{profile.fullName}</h1>
        <h2>{profile.title}</h2>
        <p className="bio">{profile.bio}</p>
        <ul className="contact-list" aria-label="Kontakt och sociala länkar">
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </li>
          <li>{profile.location}</li>
          <li>
            <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.gitHubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </header>

      <div className="section-list">
        <h2>Erfarenhet</h2>
        {overview.experiences.length === 0 ? (
          <p className="empty-state">Ingen erfarenhet har lagts till ännu.</p>
        ) : (
          overview.experiences.map((experience) => (
            <article className="card" key={experience.id}>
              <h3>{experience.role}</h3>
              <p className="card-subtitle">{experience.workplace}</p>
              <p className="card-years">
                {experience.startYear} – {experience.endYear ?? 'Nuvarande'}
              </p>
              <p className="card-description">{experience.description}</p>
              {experience.keyLearnings && (
                <p className="card-description">{experience.keyLearnings}</p>
              )}
            </article>
          ))
        )}

        <h2>Utbildning</h2>
        {overview.educations.length === 0 ? (
          <p className="empty-state">Ingen utbildning har lagts till ännu.</p>
        ) : (
          overview.educations.map((education) => (
            <article className="card" key={education.id}>
              <h3>{education.program}</h3>
              <p className="card-subtitle">{education.school}</p>
              <p className="card-years">
                {education.startYear} – {education.endYear ?? 'Pågående'}
              </p>
              <p className="card-description">{education.description}</p>
            </article>
          ))
        )}

        <h2>Projekt</h2>
        {overview.projects.length === 0 ? (
          <p className="empty-state">Inga projekt har lagts till ännu.</p>
        ) : (
          overview.projects.map((project) => (
            <article className="card" key={project.id}>
              <h3>{project.title}</h3>
              <p className="card-subtitle">{project.shortDescription}</p>
              <p className="card-description">{project.fullDescription}</p>
              <p className="card-years">Tekniker: {project.technologies}</p>
              <ul className="link-list">
                {project.gitHubUrl && (
                  <li>
                    <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  </li>
                )}
                {project.liveUrl && (
                  <li>
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Se projektet
                    </a>
                  </li>
                )}
              </ul>
            </article>
          ))
        )}
      </div>
    </main>
  )
}

export default App
