import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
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
        <div className="status-card">
          <p className="eyebrow">Portfolio</p>
          <h1>Kunde inte hämta portfolion</h1>
          <p className="error-message">{error}</p>
        </div>
      </main>
    )
  }

  if (!overview) {
    return (
      <main className="status-page" aria-live="polite">
        <p className="loading-message">Laddar portfolio...</p>
      </main>
    )
  }

  const { profileInfo, experiences, educations, projects } = overview

  return (
    <>
      <Navbar name={profileInfo.fullName} />
      <main id="top">
        <Hero profile={profileInfo} />
        <About profile={profileInfo} />
        <Projects projects={projects} />
        <Skills />
        <Experience experiences={experiences} />
        <Education educations={educations} />
        <Contact profile={profileInfo} />
      </main>
      <Footer name={profileInfo.fullName} />
    </>
  )
}

export default App
