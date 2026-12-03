// import React from 'react'
import './App.css'
// import beachImage from './assets/beach-sunset-reflection.png'



// import './HeaderClassic.css'

function HeaderClassic() {  //  1
  return (
    <header className="header-classic">
      <div className="classic-brand">
        <div className="classic-logo">
          {/* <span>✧</span> */}
        </div>

        <div>
          <h1>Stephanie Bellizzi</h1>
          <p>Therapy for Growth & Healing</p>
        </div>
      </div>

      <nav className="classic-nav">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#resources">Resources</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="classic-button">
        Get in touch
      </a>
    </header>
  )
}



function HeaderScript() { //  2
  return (
    <header className="header-script">
      <div className="script-brand">
        {/* <span className="script-leaf">❧</span> */}

        <div>
          <h1>Stephanie Bellizzi</h1>
          <p>Therapy for Growth & Healing</p>
        </div>
      </div>

      <nav className="script-nav">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#resources">Resources</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="script-button">
        Get in touch
      </a>
    </header>
  )
}




function HeaderMinimal() {  //  3
  return (
    <header className="header-minimal">
      <div className="minimal-brand">
        <h1>STEPHANIE BELLIZZI</h1>
        <p>THERAPY FOR GROWTH & HEALING</p>
      </div>

      <nav className="minimal-nav">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#resources">Resources</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="minimal-button">
        Get in touch
      </a>
    </header>
  )
}


function HeaderBotanical() {  //  4
  return (
    <header className="header-botanical">
      <div className="botanical-brand">
        {/* <div className="botanical-logo">
          <span>❀</span>
        </div> */}

        <div className="botanical-divider"></div>

        <div>
          <h1>Stephanie Bellizzi</h1>
          <p>Therapy for Growth & Healing</p>
        </div>
      </div>

      <nav className="botanical-nav">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#resources">Resources</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="botanical-button">
        Get in touch
      </a>
    </header>
  )
}



function HeaderOrganic() {  //  5
  return (
    <header className="header-organic">
      <div className="organic-brand">
        <h1>Stephanie Bellizzi</h1>
        <p>Therapy for Growth & Healing</p>
      </div>

      <nav className="organic-nav">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#resources">Resources</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="organic-button">
        Get in touch
      </a>
    </header>
  )
}


function HeaderRevision() {
  return (
    <header className="header-minimal">
      <div className="botanical-divider"></div>
      <div className="minimal-brand">
        
        <h1>STEPHANIE BELLIZZI</h1>
        <p>THERAPY FOR GROWTH & HEALING</p>
      </div>

      <nav className="minimal-nav">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#resources">Resources</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="minimal-button">
        Get in touch
      </a>
    </header>
  )
}





export default function App() {
  return (
    <>
    <HeaderClassic /> 
    <HeaderScript /> 
    <HeaderMinimal /> 
    <HeaderBotanical /> 
    <HeaderOrganic />
    <HeaderRevision />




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
    </>
  );
}
