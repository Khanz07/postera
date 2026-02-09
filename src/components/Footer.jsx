import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <nav className="footer-nav" aria-label="Legal and contact">
        <a href="/privacy.html">Privacy</a>
        <a href="/terms.html">Terms</a>
        <a href="mailto:hello@postera.app">Contact</a>
      </nav>
      <p className="footer-copy">Postera – event poster prompt generator</p>
    </footer>
  )
}
