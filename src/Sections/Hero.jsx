
import React from "react";
import './Hero.css'
import heroImage from "../assets/chair-vase-hero-img.jpg";

function HeaderMinimal() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header-minimal">
      <div className="minimal-brand-container">
        <div className="minimal-divider"></div>

        <div className="minimal-brand">
          <h1>STEPHANIE BELLIZZI</h1>
          <p>THERAPY FOR GROWTH &amp; HEALING</p>
        </div>
      </div>

      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`minimal-nav ${menuOpen ? "nav-open" : ""}`}>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#resources" onClick={closeMenu}>Resources</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

        <a
          href="#contact"
          className="header-button"
          onClick={closeMenu}
        >
          Get in touch
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <main>
      <section className="hero">

        <div className="hero-image">
          <img
            src={heroImage}
            alt="A peaceful therapy space with a comfortable armchair, decorative pillow, and vase of greenery"
          />
        </div>

        <div className="hero-content">
          <h2>
            Therapy for
            <br />
            Growth &amp; Healing
          </h2>

          <div className="hero-divider"></div>

          <p>
            You deserve a space to feel supported,
            explore what matters, and create
            positive change.
          </p>

          <a href="#contact" className="hero-button">
            Get in touch
          </a>
        </div>

      </section>

      <section className="intro-section" id="about">
        <p className="intro-eyebrow">A SPACE FOR YOU</p>

        <h2>
          Your journey toward growth
          begins here.
        </h2>

        <p>
          Therapy offers an opportunity to slow down,
          gain perspective, and explore the changes
          you would like to make in your life.
        </p>
      </section>

      <section className="content-placeholder" id="services">
        <h2>How I Can Help</h2>
        <p>
          Explore therapeutic services and find the
          support that feels right for you.
        </p>
      </section>

      <section className="content-placeholder" id="resources">
        <h2>Helpful Resources</h2>
        <p>
          Discover resources and information to
          support your journey.
        </p>
      </section>

      <section className="contact-section" id="contact">
        <h2>Let's Connect</h2>
        <p>
          Take the first step toward creating
          positive change.
        </p>
        <a href="mailto:YOUR-EMAIL-HERE" className="hero-button">
          Get in touch
        </a>
      </section>
    </main>
  );
}

export { HeaderMinimal, Hero }