import type { ExperienceDto } from '../../types/portfolio'
import { SectionHeading } from '../SectionHeading/SectionHeading'
import './Experience.css'

interface ExperienceProps {
  experiences: ExperienceDto[]
}

export function Experience({ experiences }: ExperienceProps) {
  const sortedExperiences = [...experiences].sort((a, b) => {
    const aIsOngoing = a.isCurrent || a.endYear === null
    const bIsOngoing = b.isCurrent || b.endYear === null

    if (aIsOngoing !== bIsOngoing) {
      return aIsOngoing ? -1 : 1
    }

    const endYearDifference = (b.endYear ?? Infinity) - (a.endYear ?? Infinity)
    if (endYearDifference !== 0) {
      return endYearDifference
    }

    return b.startYear - a.startYear
  })

  return (
    <section className="content-section page-shell" id="erfarenhet">
      <SectionHeading
        number="04"
        eyebrow="Där jag har varit"
        title="Erfarenhet"
      />
      {experiences.length === 0 ? (
        <p className="empty-state">Erfarenhet läggs till här inom kort.</p>
      ) : (
        <div className="timeline">
          {sortedExperiences.map((experience) => (
            <article className="timeline-item" key={experience.id}>
              <p className="timeline-date">
                {experience.startYear} –{' '}
                {experience.endYear ?? (experience.isCurrent ? 'Nu' : 'Pågående')}
              </p>
              <div className="timeline-content">
                <h3>{experience.role}</h3>
                <p className="timeline-organization">{experience.workplace}</p>
                <p>{experience.description}</p>
                {experience.keyLearnings && (
                  <p className="timeline-detail">
                    <span className="eyebrow">Med mig vidare</span>
                    {experience.keyLearnings}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
