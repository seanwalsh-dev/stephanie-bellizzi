import './Footer.css';

const OliveMarkIcon = ({ className = '' }) => (
  <svg
    className={className}
    width="26"
    height="26"
    viewBox="0 0 36 36"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 30C13 23 20 16 29 7" />
    <path d="M16 20C12 20 9 17 9 13C13 13 16 16 16 20Z" />
    <path d="M22 14C18 14 15 11 15 7C19 7 22 10 22 14Z" />
    <path d="M20 16C24 16 27 19 27 23C23 23 20 20 20 16Z" />
  </svg>
);

const NAV_LINKS = [
  { label: 'Welcome', href: '#welcome' },
  { label: 'Areas of Support', href: '#services' },
  { label: 'Meet Stephanie', href: '#about' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({
  phoneDisplay = '(631) 557-5521',
  phoneHref = 'tel:+16315575521',
  email = 'contact@example.com',
  currentYear = new Date().getFullYear(),
}) {
  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="site-footer__container">
        <div className="site-footer__grid">
          {/* Brand Column */}
          <div className="site-footer__brand">
            <a href="#welcome" className="site-footer__logo">
              <OliveMarkIcon className="site-footer__logo-icon" />
              <span>Stephanie Bellizzi, LMHC, MSEd</span>
            </a>
            <p className="site-footer__tagline">
              Compassionate, unhurried therapy for children, teens, adults,
              families, and older adults across New York.
            </p>
          </div>

          {/* Navigation Column */}
          <nav className="site-footer__column" aria-label="Footer navigation">
            <h3 className="site-footer__heading">Explore</h3>
            <ul className="site-footer__list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="site-footer__link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations & Hours Column */}
          <div className="site-footer__column">
            <h3 className="site-footer__heading">Locations & Access</h3>
            <ul className="site-footer__list site-footer__list--text">
              <li>Lake Grove, NY 11755</li>
              <li>Wantagh, NY 11793</li>
              <li>Telehealth across New York State</li>
              <li>NYSHIP / NY State Empire Plan & HSA accepted</li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="site-footer__column">
            <h3 className="site-footer__heading">Get in Touch</h3>
            <ul className="site-footer__list">
              <li>
                <a href={phoneHref} className="site-footer__link">
                  {phoneDisplay} (Call or Text)
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="site-footer__link">
                  {email}
                </a>
              </li>
              <li className="site-footer__note">
                Free 15-minute consultation available
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {currentYear} Stephanie Bellizzi, LMHC, MSEd. All rights reserved.
          </p>
          <p className="site-footer__crisis">
            In an emergency or immediate crisis, call or text{' '}
            <strong>988</strong> or visit your nearest emergency room.
          </p>
        </div>
      </div>
    </footer>
  );
}