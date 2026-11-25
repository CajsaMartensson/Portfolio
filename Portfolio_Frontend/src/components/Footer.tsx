interface FooterProps {
  name: string
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a href="#top">{name}</a>
        <p>© {new Date().getFullYear()} {name}. Alla rättigheter förbehållna.</p>
        <a href="#top" className="back-to-top">
          Till toppen ↑
        </a>
      </div>
    </footer>
  )
}
