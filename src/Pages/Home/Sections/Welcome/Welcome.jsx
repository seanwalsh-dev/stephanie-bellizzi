// import React from 'react';
import './Welcome.css';
import welcomeImg from '../../../../assets/images/Home/Welcome/desk-journal-plant.jpeg'
import plantIcon from '../../../../assets/icons/Home/Welcome/welcome-plant-icon.png'

// const OliveBranchIcon = ({ className = '' }) => (
//   <svg
//     className={className}
//     width="44"
//     height="44"
//     viewBox="0 0 48 48"
//     fill="none"
//     stroke="#626B56"
//     strokeWidth="1.35"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     aria-hidden="true"
//   >
//     <path d="M8 40C17 31 27 21 38 10" />
//     <path d="M21 27C15 27 12 23 12 18C17 18 21 22 21 27Z" />
//     <path d="M28 20C23 20 20 16 20 11C25 11 28 15 28 20Z" />
//     <path d="M26 22C31 22 35 26 35 31C30 31 26 27 26 22Z" />
//     <path d="M18 30C23 30 27 34 27 39C22 39 18 35 18 30Z" />
//     <ellipse cx="17" cy="22" rx="2.2" ry="3.2" transform="rotate(-35 17 22)" />
//   </svg>
// );

export default function WelcomeSection({
  imageAlt = 'Sunlit oak desk with open journal, pen, and stoneware vase with an olive branch',
  ctaHref = '#services',
}) {
  return (
    <section className="welcome-section" id="welcome">
      <div className="welcome-section__container">
        <div className="welcome-section__card">
          {/* <OliveBranchIcon className="welcome-section__icon" /> */}
          <img src={plantIcon} alt='plant icon' className="welcome-section__icon" />

          <h2 className="welcome-section__title">You’re Not Alone</h2>

          <p className="welcome-section__text">
            Life brings moments of transition, overwhelm, and uncertainty. Here,
            you will find a compassionate, unhurried space to untangle your
            thoughts, heal from within, and cultivate genuine emotional
            resilience.
          </p>

          <p className="welcome-section__text">
            A gentle, holistic approach to mental well-being, tailored to honor
            your individual pace and unique story.
          </p>

          <a href={ctaHref} className="welcome-section__btn">
            Learn About My Approach <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="welcome-section__media">
          <img
            src={welcomeImg}
            alt={imageAlt}
            className="welcome-section__image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}