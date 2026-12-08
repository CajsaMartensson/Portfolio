import type { EducationDto } from '../../types/portfolio'
import { SectionHeading } from '../SectionHeading/SectionHeading'
import '../Experience/Experience.css'
import './Education.css'

interface EducationProps {
  educations: EducationDto[]
}

export function Education({ educations }: EducationProps) {
  return (
    <section className="content-section page-shell" id="utbildning">
      <SectionHeading
        number="05"
        eyebrow="Kunskap & nyfikenhet"
        title="Utbildning"
      />
      {educations.length === 0 ? (
        <p className="empty-state">Utbildning läggs till här inom kort.</p>
      ) : (
        <div className="timeline">
          {educations.map((education) => (
            <article className="timeline-item" key={education.id}>
              <p className="timeline-date">
                {education.startYear} – {education.endYear ?? 'Pågående'}
              </p>
              <div className="timeline-content">
                <h3>{education.program}</h3>
                <p className="timeline-organization">{education.school}</p>
                <p>{education.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
