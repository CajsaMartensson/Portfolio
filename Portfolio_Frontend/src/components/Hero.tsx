import type { ProfileInfoDto } from '../types/portfolio'

interface HeroProps {
  profile: ProfileInfoDto
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero-video"
        aria-hidden="true"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-inner page-shell">
        <div className="hero-copy hero-centered">
          <p className="eyebrow">Systemutvecklare .NET</p>
          <h1 id="hero-title">
            {profile.fullName}
          </h1>
          <p className="hero-subtitle">
            Systemutvecklare .NET @ Campus Varberg (Söker LIA)
          </p>
          <p className="hero-background">Tidigare sjuksköterska på akuten</p>
        </div>
        <a
          className="hero-scroll-cue"
          href="#om-mig"
          aria-label="Skrolla till Om mig"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            focusable="false"
          >
            <path d="m5 9 7 7 7-7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
