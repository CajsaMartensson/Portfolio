import { useEffect, useState } from 'react'
import { About } from './components/About/About'
import { Contact } from './components/Contact/Contact'
import { Education } from './components/Education/Education'
import { Experience } from './components/Experience/Experience'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { Navbar } from './components/Navbar/Navbar'
import { Projects } from './components/Projects/Projects'
import { Skills } from './components/Skills/Skills'
import {
  getEducations,
  getExperiences,
  getProfile,
  getProjects,
} from './services/api'
import type {
  EducationDto,
  ExperienceDto,
  ProfileInfoDto,
  ProjectDto,
} from './types/portfolio'

interface PortfolioData {
  profile: ProfileInfoDto
  projects: ProjectDto[]
  experiences: ExperienceDto[]
  educations: EducationDto[]
}

function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      getProfile(controller.signal),
      getProjects(controller.signal),
      getExperiences(controller.signal),
      getEducations(controller.signal),
    ])
      .then(([profile, projects, experiences, educations]) => {
        setPortfolio({ profile, projects, experiences, educations })
      })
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
        <div className="status-card">
          <p className="eyebrow">Portfolio</p>
          <h1>Kunde inte hämta portfolion</h1>
          <p className="error-message">{error}</p>
        </div>
      </main>
    )
  }

  if (!portfolio) {
    return (
      <main className="status-page" aria-live="polite">
        <p className="loading-message">Laddar portfolio...</p>
      </main>
    )
  }

  const { profile, projects, experiences, educations } = portfolio

  return (
    <>
      <Navbar name={profile.fullName} />
      <main id="top">
        <Hero profile={profile} />
        <About profile={profile} />
        <Projects projects={projects} />
        <Skills />
        <Experience experiences={experiences} />
        <Education educations={educations} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  )
}

export default App
