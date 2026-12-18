import './MeetStephanie.css';
import stephanieImg from '../../../../assets/images/shared/steph-headshot.jpeg';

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

          <h2 id="meet-heading" className="meet-section__title">
            Meet <span className="meet-section__title-name">Stephanie Bellizzi</span>,
            <span className="meet-section__title-credentials">LMHC, MSEd</span>
          </h2>

          <p className="meet-section__credentials">
            Licensed Mental Health Counselor - Lake Grove & Wantagh, NY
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
              {/* Book a Free 15-Min Consultation <span aria-hidden="true">→</span> */}
              Read My Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}