// import React from 'react'
import './App.css'
// import beachImage from './assets/beach-sunset-reflection.png'

function App() {
  return (
    <section className="hero">
      <h1>Find your clarity.</h1>

      <h2 className="hero-subtitle">
        A THOUGHTFUL APPROACH TO PERSONAL GROWTH
      </h2>

      <p className="hero-description">
        Therapy is an opportunity to better understand yourself,
        explore new perspectives, and navigate life's challenges
        with greater confidence.
      </p>

{/* BUTTONS */}

      <div className="button-group">
  <button className="btn btn-primary">
    Get in touch
  </button>

  <button className="btn btn-secondary">
    Learn more
  </button>

  <button className="btn btn-soft">
    View Services
  </button>
</div>

<div className="button-group">
  <button className="btn btn-primary hover-example">
    Get in touch
  </button>

  <button className="btn btn-secondary hover-example">
    Learn more
  </button>

  <button className="btn btn-soft hover-example">
    View Services
  </button>
</div>

      <p className="hero-accent">
        A little space to reflect and grow.
      </p>

      <p className="hero-note">
        Illustrative typography and color direction, not a final font selection.
      </p>
    </section>
  );
}

export default App;
