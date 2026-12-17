import './ServicesPreview.css';
import branchIcon from '../../../../assets/icons/Home/branch.png'
import leafAndStemIcon from '../../../../assets/icons/Home/leafs-and-stem.webp'
import windIcon from '../../../../assets/icons/Home/gust-of-wind.webp'

const DEFAULT_AREAS = [
  {
    id: 'individual-therapy',
    title: 'Individual Therapy',
    description:
      'Personalized, compassionate care for anxiety, depression, self-discovery, and navigating life transitions.',
    href: '#services-individual',
    Icon: branchIcon,
  },
  {
    id: 'teens-and-families',
    title: 'Teens & Families',
    description:
      'Specialized support for school struggles, teen emotional wellness, and nurturing healthy family dynamics.',
    href: '#services-teens-families',
    Icon: leafAndStemIcon,
  },
  {
    id: 'anxiety-and-life-transitions',
    title: 'Anxiety & Life Transitions',
    description:
      'Grounded strategies, ACT, and CBT to handle overwhelm, stress, and navigate changing life seasons.',
    href: '#services-transitions',
    Icon: windIcon,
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
                {Icon && 
                  <img  
                    className="support-card__icon" 
                    src={Icon}
                    alt=""
                    aria-hidden="true" 
                  />}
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