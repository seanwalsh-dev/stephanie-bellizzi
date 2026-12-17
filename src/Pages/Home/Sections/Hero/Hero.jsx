import './Hero.css'
import heroImage from "../../../../assets/images/Home/Hero/chair-vase-hero-img.jpg";

export default function Hero() {
  return (
    <>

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

      {/* <section className="intro-section" id="about">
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
      </section> */}

      {/* <section className="content-placeholder" id="services">
        <h2>How I Can Help</h2>
        <p>
          Explore therapeutic services and find the
          support that feels right for you.
        </p>
      </section> */}

      {/* <section className="content-placeholder" id="resources">
        <h2>Helpful Resources</h2>
        <p>
          Discover resources and information to
          support your journey.
        </p>
      </section> */}

      {/* <section className="contact-section" id="contact">
        <h2>Let's Connect</h2>
        <p>
          Take the first step toward creating
          positive change.
        </p>
        <a href="mailto:YOUR-EMAIL-HERE" className="hero-button">
          Get in touch
        </a>
      </section> */}
        </>
  );
}







