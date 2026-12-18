import './MeetStephanie.css';
import stephanieImg from '../../../../assets/images/shared/steph-headshot.jpeg';

const OliveSprigIcon = ({ className = '' }) => (
  <svg
    className={className}
    width="28"
    height="28"
    viewBox="0 0 36 36"
    fill="none"
    stroke="#626B56"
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

const HIGHLIGHTS = [
  '10 years of experience supporting children, teens, adults, families & older adults (65+)',
  'M.S.Ed. in School Psychology — CUNY Queens College',
  'Advanced Certificates in Mental Health Counseling (Alfred University) & ABA (CUNY Hunter College)',
  'In-person in Lake Grove & Wantagh, NY · Telehealth across New York',
];

export default function MeetStephanie({
  imageSrc = stephanieImg,
  imageAlt = 'Portrait of Stephanie Bellizzi, LMHC, MSEd',
  ctaHref = '#contact',
}) {
  return (
    <section className="meet-section" id="about" aria-labelledby="meet-heading">
      <div className="meet-section__container">
        <div className="meet-section__media">
          <div className="meet-section__frame">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="meet-section__image"
              loading="lazy"
            />
          </div>
        </div>

        <div className="meet-section__content">
          <OliveSprigIcon className="meet-section__icon" />

          <h2 id="meet-heading" className="meet-section__title">
            Meet Stephanie
          </h2>
          <p className="meet-section__credentials">
            Stephanie Bellizzi, LMHC, MSEd
          </p>

          <p className="meet-section__bio">
            I believe therapy should feel like a calm, collaborative space where
            you feel genuinely heard and supported. With a decade of experience
            in school psychology and mental health counseling, I draw from
            Person-Centered, CBT, Solution-Focused, ACT, and Family Systems
            approaches to meet you right where you are.
          </p>

          <p className="meet-section__bio">
            Whether you are navigating anxiety, depression, relationship
            challenges, school struggles, or a new season of life, we will work
            together at your pace to build practical tools and lasting
            resilience.
          </p>

          <ul className="meet-section__highlights">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="meet-section__highlight-item">
                {item}
              </li>
            ))}
          </ul>

          <div className="meet-section__actions">
            <a href={ctaHref} className="meet-section__btn">
              Book a Free 15-Min Consultation <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}