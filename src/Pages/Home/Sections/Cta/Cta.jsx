import './Cta.css';


export default function Cta({
  phoneDisplay = '(631) 557-5521',
  phoneHref = 'tel:+16315575521',
  emailHref = '#contact',
}) {
  return (
    <section
      className="cta-banner"
      id="contact"
      aria-labelledby="cta-banner-heading"
    >
      <div className="cta-banner__container">
        {/* <BotanicalDividerIcon className="cta-banner__icon" /> */}

        <h2 id="cta-banner-heading" className="cta-banner__title">
          Ready for a free 15-minute consultation?
        </h2>

        <p className="cta-banner__copy">
          Take a calm first step toward support. Call or text Stephanie Bellizzi,
          LMHC, MSEd at{' '}
          <a href={phoneHref} className="cta-banner__inline-link">
            {phoneDisplay}
          </a>{' '}
          to talk through questions, availability, and fit.
        </p>

        <div className="cta-banner__actions">
          <a href={phoneHref} className="cta-banner__btn cta-banner__btn--primary">
            Call or Text {phoneDisplay}
          </a>
          <a href={emailHref} className="cta-banner__btn cta-banner__btn--secondary">
            Send a Message <span aria-hidden="true">→</span>
          </a>
        </div>

        <p className="cta-banner__meta">
          In-person in Lake Grove & Wantagh, NY · Telehealth across New York
          · NYSHIP / NY State Empire Plan & major cards/HSA accepted
        </p>
      </div>
    </section>
  );
}