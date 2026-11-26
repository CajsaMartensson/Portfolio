import { useEffect, useRef, useState } from 'react'
import type { ProfileInfoDto } from '../types/portfolio'
import { SectionHeading } from './SectionHeading'

interface AboutProps {
  profile: ProfileInfoDto
}

const skillCategories = [
  {
    name: 'Backend',
    skills: ['C#', '.NET', 'ASP.NET Core (MVC, WebAPI)', 'Entity Framework', 'ADO.NET'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS'],
  },
  {
    name: 'Databaser',
    skills: ['SQL Server'],
  },
  {
    name: 'DevOps & Moln',
    skills: ['Azure', 'Vercel', 'Docker', 'GitHub Actions', 'Git'],
  },
  {
    name: 'AI',
    skills: ['AI-integration i .NET (Gemini, Ollama)'],
  },
  {
    name: 'Arbetssätt',
    skills: ['Agilt / Scrum'],
  },
]

export function About({ profile }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false)

  useEffect(() => {
    const section = sectionRef.current

    if (!section || !('IntersectionObserver' in window)) {
      setHasEnteredViewport(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredViewport(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="content-section page-shell"
      id="om-mig"
      ref={sectionRef}
    >
      <SectionHeading
        number="01"
        eyebrow="Bakgrund & arbetssätt"
        title="Lär känna mig"
        description="En bakgrund som format hur jag möter både människor och problem."
      />
      <div
        className={`about-content${hasEnteredViewport ? ' is-visible' : ''}`}
      >
        <div className="about-main">
          <div className="about-copy">
            <p className="large-copy">
              Jag tar med mig lugnet från akuten in i varje rad kod.
            </p>
            <p>{profile.bio}</p>
            <p>
              Åren inom akutsjukvården har lärt mig att lyssna noga, samarbeta
              när tempot är högt och hitta struktur när mycket händer samtidigt.
              Nu använder jag samma nyfikenhet och problemlösningsförmåga för
              att skapa digitala lösningar som är genomtänkta och användbara.
            </p>
          </div>
          <div className="lia-card about-reveal-item">
            <p className="lia-status">
              <span className="lia-status-dot" aria-hidden="true" />
              Tillgänglig för LIA
            </p>
            <h3 className="lia-card-title">LIA-perioder</h3>
            <p className="lia-completed">
              <span aria-hidden="true">✓ </span>
              LIA 1 ({profile.liaPeriod1}) <span aria-hidden="true">•</span>{' '}
              Genomförd
            </p>
            <div className="lia-next">
              <h4>LIA 2: v. 8 – v. 17 2027 (10 veckor)</h4>
              <p>
                Söker praktikplats med sikte på examen och junior utvecklarroll
                juni 2027.
              </p>
            </div>
            <a className="lia-contact-link" href="#kontakt">
              Kontakta mig om LIA 2 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <aside className="about-aside" aria-label="Kompetenser">
          <div className="skills-block about-reveal-item">
            <p className="eyebrow">Kompetenser</p>
            <div className="skill-groups">
              {skillCategories.map(({ name, skills: categorySkills }) => (
                <section className="skill-category" key={name}>
                  <h3>{name}</h3>
                  <ul className="skill-list">
                    {categorySkills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
