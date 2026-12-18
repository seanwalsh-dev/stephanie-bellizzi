import './Footer.css';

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
              <span>STEPHANIE BELLIZZI</span>
            </a>
            <p className="site-footer__subline">
              Therapy for Growth & Healing
            </p>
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