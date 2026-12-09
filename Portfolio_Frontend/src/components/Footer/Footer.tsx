import type { ProfileInfoDto } from '../../types/portfolio'
import './Footer.css'

interface FooterProps {
  profile: ProfileInfoDto
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a href="#top">{profile.fullName}</a>
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <p className="footer-about">
          <strong>Om sidan:</strong> Byggd med React och TypeScript, ett .NET
          Web API och SQL Server med Entity Framework. I den publicerade
          versionen visas innehållet från statisk data i frontenden, medan hela
          backend och databas finns i koden på{' '}
          <a
            href="https://github.com/CajsaMartensson/Portfolio"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          .
        </p>
        <a href="#top" className="back-to-top">
          Till toppen ↑
        </a>
      </div>
    </footer>
  )
}
