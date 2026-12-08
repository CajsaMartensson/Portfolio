import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from '../SectionHeading/SectionHeading'
import './Skills.css'

const skillCategories = [
  {
    name: 'Backend',
    skills: ['C#', '.NET', 'ASP.NET Core (MVC, WebAPI)', 'Entity Framework', 'ADO.NET'],
    className: 'skills-card-backend',
  },
  {
    name: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS'],
    className: 'skills-card-frontend',
  },
  {
    name: 'DevOps, Moln & Databas',
    skills: ['SQL Server', 'Azure', 'Docker', 'GitHub Actions', 'Git'],
    className: 'skills-card-devops',
  },
  {
    name: 'AI-integration',
    skills: ['AI-integration i .NET (Gemini, Ollama)'],
    className: 'skills-card-ai',
  },
  {
    name: 'Arbetssätt',
    skills: ['Agilt / Scrum'],
    className: 'skills-card-work',
  },
]

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current

    if (!section || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -120px 0px',
      },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="content-section page-shell"
      id="kompetenser"
      ref={sectionRef}
    >
      <SectionHeading
        number="03"
        eyebrow="Teknik & arbetssätt"
        title="Kompetenser"
        description="Verktyg och tekniker jag arbetar med."
      />
      <div className="skills-grid">
        {skillCategories.map(({ name, skills, className }, index) => (
          <article
            className={`skills-category-card ${className}`}
            key={name}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(90px)',
              transition: `all 0.95s cubic-bezier(0.16, 1, 0.3, 1) ${index * 150}ms`,
            }}
          >
            <h3>{name}</h3>
            <ul className="skill-list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
