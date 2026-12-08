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
        <a href="#top" className="back-to-top">
          Till toppen ↑
        </a>
      </div>
    </footer>
  )
}
