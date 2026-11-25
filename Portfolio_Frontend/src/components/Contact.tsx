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
          number="05"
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
          <a href={`tel:${profile.phone}`}>
            <span>Telefon</span>
            <strong>{profile.phone}</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <strong>Hitta mig på LinkedIn</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.gitHubUrl} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <strong>Se vad jag bygger</strong>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
