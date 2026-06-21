import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand-group">
        <span className="footer__brand">UserHub</span>
        <span className="footer__copyright">
          © 2026 UserHub. All rights reserved.
        </span>
      </div>

      <nav className="footer__links" aria-label="Footer navigation">
        <a href="#" className="footer__link">
          Privacy Policy
        </a>
        <a href="#" className="footer__link">
          Terms of Service
        </a>
      </nav>
    </footer>
  )
}

export default Footer
