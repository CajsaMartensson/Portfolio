import type { ProfileInfoDto } from '../types/portfolio'
import { SectionHeading } from './SectionHeading'

interface ContactProps {
  profile: ProfileInfoDto
}

export function Contact({ profile }: ContactProps) {
  return (
    <section className="contact-section" id="kontakt">
      <div className="page-shell">
        <SectionHeading
          number="06"
          eyebrow="Nästa steg"
          title="Ska vi skapa något tillsammans?"
          description="Jag söker LIA och är alltid nyfiken på meningsfulla samarbeten och framtida uppdrag. Hör gärna av dig."
        />
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <span>E-post</span>
            <strong>{profile.email}</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <strong>Hitta mig på LinkedIn</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.gitHubUrl} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <strong>Se vad jag bygger på GitHub</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-location">
            <span className="contact-location-label">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                focusable="false"
              >
                <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
                <circle cx="12" cy="10" r="2.25" />
              </svg>
              OMRÅDE
            </span>
            <strong>Halland, Göteborgsområdet &amp; Hybrid</strong>
          </div>
        </div>
      </div>
    </section>
  )
}
