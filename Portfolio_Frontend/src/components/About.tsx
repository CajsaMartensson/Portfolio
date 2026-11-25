import type { ProfileInfoDto } from '../types/portfolio'
import { SectionHeading } from './SectionHeading'

interface AboutProps {
  profile: ProfileInfoDto
}

const skills = ['.NET', 'C#', 'SQL Server', 'React', 'TypeScript']

export function About({ profile }: AboutProps) {
  return (
    <section className="content-section page-shell" id="om-mig">
      <SectionHeading
        number="01"
        eyebrow="Bakgrund & arbetssätt"
        title="Lär känna mig"
        description="En bakgrund som format hur jag möter både människor och problem."
      />
      <div className="about-content">
        <div className="about-copy">
          <p className="large-copy">
            Jag tar med mig lugnet från akuten in i varje rad kod.
          </p>
          <p>{profile.bio}</p>
          <p>
            Åren inom akutsjukvården har lärt mig att lyssna noga, samarbeta när
            tempot är högt och hitta struktur när mycket händer samtidigt. Nu
            använder jag samma nyfikenhet och problemlösningsförmåga för att
            skapa digitala lösningar som är genomtänkta och användbara.
          </p>
        </div>
        <aside className="about-aside">
          <p className="eyebrow">Det jag arbetar med</p>
          <ul className="skill-list">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <p className="lia-note">
            <span className="eyebrow">LIA-perioder</span>
            <span>{profile.liaPeriod1}</span>
            <span>{profile.liaPeriod2}</span>
          </p>
        </aside>
      </div>
    </section>
  )
}
