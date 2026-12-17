import './ServicesPreview.css';

const IndividualTherapyIcon = ({ className = '' }) => (
  <svg
    className={className}
    width="44"
    height="44"
    viewBox="0 0 48 48"
    fill="none"
    stroke="#626B56"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M10 38C18 30 27 21 37 11" />
    <path d="M22 26C17 26 14 22 14 17C19 17 22 21 22 26Z" />
    <path d="M29 19C24 19 21 15 21 10C26 10 29 14 29 19Z" />
    <path d="M27 21C32 21 36 25 36 30C31 30 27 26 27 21Z" />
    <path d="M19 29C24 29 28 33 28 38C23 38 19 34 19 29Z" />
  </svg>
);

const TeensAndFamiliesIcon = ({ className = '' }) => (
  <svg
    className={className}
    width="44"
    height="44"
    viewBox="0 0 48 48"
    fill="none"
    stroke="#626B56"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M24 39V22" />
    <path d="M24 31C17 31 12 26 12 19C19 19 24 24 24 31Z" />
    <path d="M24 26C31 26 36 21 36 14C29 14 24 19 24 26Z" />
    <path d="M24 18C21 15 21 11 24 9C27 11 27 15 24 18Z" />
  </svg>
);

const AnxietyAndTransitionsIcon = ({ className = '' }) => (
  <svg
    className={className}
    width="44"
    height="44"
    viewBox="0 0 48 48"
    fill="none"
    stroke="#626B56"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M8 21H31C34.3 21 37 18.3 37 15C37 12 34.6 9.5 31.6 9.1C29.4 8.8 27.4 10.3 27 12.5" />
    <path d="M11 27H35C38.9 27 42 30.1 42 34C42 37.3 39.3 40 36 40C33.1 40 30.7 37.9 30.1 35.1" />
    <path d="M6 33H22" />
  </svg>
);

const DEFAULT_AREAS = [
  {
    id: 'individual-therapy',
    title: 'Individual Therapy',
    description:
      'Personalized, compassionate care for anxiety, depression, self-discovery, and navigating life transitions.',
    href: '#services-individual',
    Icon: IndividualTherapyIcon,
  },
  {
    id: 'teens-and-families',
    title: 'Teens & Families',
    description:
      'Specialized support for school struggles, teen emotional wellness, and nurturing healthy family dynamics.',
    href: '#services-teens-families',
    Icon: TeensAndFamiliesIcon,
  },
  {
    id: 'anxiety-and-life-transitions',
    title: 'Anxiety & Life Transitions',
    description:
      'Grounded strategies, ACT, and CBT to handle overwhelm, stress, and navigate changing life seasons.',
    href: '#services-transitions',
    Icon: AnxietyAndTransitionsIcon,
  },
];

export default function ServicesPreview({ areas = DEFAULT_AREAS }) {
  return (
    <section className="support-section" id="services" aria-label="Areas of Support">
      <div className="support-section__container">
        <h2 className="support-section__heading">Areas of Support</h2>

        <div className="support-section__grid">
          {areas.map(({ id, title, description, href, Icon }) => (
            <article key={id} className="support-card">
              <div className="support-card__icon-wrap">
                {Icon && <Icon className="support-card__icon" />}
              </div>

              <h3 className="support-card__title">{title}</h3>

              <p className="support-card__description">{description}</p>

              <a href={href} className="support-card__link">
                Learn more <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}