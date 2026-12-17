// import React from 'react';
import './Welcome.css';
import welcomeImg from '../../../../assets/images/Home/Welcome/desk-journal-plant.jpeg'
// import plantIcon from '../../../../assets/icons/Home/Welcome/welcome-plant-icon.png'
import branchIcon from '../../../../assets/icons/Home/branch.png'

export default function WelcomeSection({
  imageAlt = 'Sunlit oak desk with open journal, pen, and stoneware vase with an olive branch',
  ctaHref = '#services',
}) {
  return (
    <section className="welcome-section" id="welcome">
      <div className="welcome-section__container">
        <div className="welcome-section__card">
          <img 
            src={branchIcon} 
            alt="" 
            className="welcome-section__icon" 
            aria-hidden="true" 
          />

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