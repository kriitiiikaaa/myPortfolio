import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <>
      {/* HERO SECTION  */}
      <section className="home-hero">
        <div className="hero-layout">
          <div className="hero-intro">
            <span className="eyebrow">
              <h2>
                {" "}
                HELLO THERE! <span className="hello-sparkle">✳</span> I'M
                KRITIKA CHAUDHARY
              </h2>
            </span>

            <h1>
              Curious mind.
              <br />
              <span>Creative soul.</span>
            </h1>

            <p className="hero-description">
              I'm a Computer Science student exploring technology, web
              development and digital marketing learning, experimenting and
              turning ideas into something meaningful.
            </p>

            <div className="hero-buttons">
              <Link to="/projects" className="primary-button">
                EXPLORE MY WORK <span>↗</span>
              </Link>

              <Link to="/about" className="secondary-button">
                MORE ABOUT ME
              </Link>

              <a
                href="public/Resume.pdf"
                download="Resume.pdf"
                className="cv-button"
              >
                DOWNLOAD CV <span>↓</span>
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="hero-socials">
              <span className="social-caption">LET'S CONNECT</span>

              <a
                href="https://www.linkedin.com/in/kritika-chaudhary-007531398/"
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
                aria-label="Visit my LinkedIn profile"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.3 10H5.7v8h2.6v-8Zm-1.3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM18.3 13.4c0-2.4-1.3-3.6-3-3.6a2.6 2.6 0 0 0-2.3 1.3V10h-2.6v8H13v-4c0-1.1.2-2.2 1.6-2.2s1.4 1.3 1.4 2.3V18h2.6l-.3-4.6Z"
                    fill="currentColor"
                  />
                </svg>
              </a>

              <a
                href="https://github.com/kriitiiikaaa"
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
                aria-label="Visit my GitHub profile"
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.8 2.1 3.4 1.5.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3.1c0 .4.2.7.8.6A11.1 11.1 0 0 0 12 .9Z"
                  />
                </svg>
              </a>
            </div>

            {/* <div className="hero-bottom-note">
              <span className="location-dot"></span>
              BASED IN NEPAL
              <span className="note-divider">·</span>
              ALWAYS LEARNING
            </div> */}
          </div>

          <div className="hero-visual">
            <div className="hero-blob"></div>

            <div className="hero-image-wrap">
              <img
                src="portfolioPortrait.jpeg"
                alt="A visual introduction to Kritika"
              />
            </div>

            <div className="hero-photo-note">
              <span className="note-star">✳</span>A little bit of everything.
            </div>

            <div className="floating-tag tag-development">
              <span>01</span> WEB DEVELOPMENT
            </div>

            <div className="floating-tag tag-marketing">
              <span>02</span> DIGITAL MARKETING
            </div>

            <span className="hero-decoration hero-decoration-one">✳</span>
            <span className="hero-decoration hero-decoration-two">✧</span>
          </div>
        </div>

        <div className="hero-scroll">SCROLL TO EXPLORE MORE ABOUT ME ↓</div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="home-about home-section">
        <div className="about-layout">
          <div className="about-heading-block">
            <span className="section-kicker">01 / A LITTLE INTRODUCTION</span>

            <h2>
              Curious by nature.
              <br />
              <em>Creative by choice.</em>
            </h2>

            <div className="about-shape">
              <span>✳</span>
              <p>Learning something new, one idea at a time.</p>
            </div>
          </div>

          <div className="home-about-text">
            <span className="about-side-note">A LITTLE ABOUT ME</span>

            <p>
              I'm a Computer Science student who enjoys exploring the connection
              between technology and creativity. My interests include web
              development, search engine optimization and digital marketing.
            </p>

            <p>
              I believe in learning by doing, experimenting with ideas and
              creating things that reflect what I'm learning along the way.
            </p>

            <Link to="/about" className="discover-link">
              GET TO KNOW ME <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="home-projects home-section">
        <div className="projects-heading">
          <div>
            <span className="section-kicker">02 / SELECTED WORK</span>
            <h2>
              A few ideas brought
              <br />
              to <em>life.</em>
            </h2>
          </div>

          <div className="projects-heading-side">
            <p>
              Small projects, practical experiments and ideas I've enjoyed
              bringing to life.
            </p>

            <Link to="/projects" className="discover-link">
              VIEW ALL PROJECTS <span>↗</span>
            </Link>
          </div>
        </div>

        <div className="home-project-grid">
          <article className="home-project-card">
            <a
              href="https://sukkon-cafe.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="project-image-link"
            >
              <div className="project-image-frame">
                <img src="sukoonCafe.png" alt="Sukoon Cafe website" />
                <span className="project-open">↗</span>
              </div>
            </a>

            <div className="project-details">
              <div>
                <span className="project-index">01 / WEBSITE + SEO</span>
                <h3>Sukoon Cafe</h3>
                <p>Website development and SEO practice.</p>
              </div>
              <span className="project-number">01</span>
            </div>
          </article>

          <article className="home-project-card">
            <Link to="/projects" className="project-image-link">
              <div className="project-image-frame">
                <img src="preetyBoutique.png" alt="Preety Boutique website" />
                <span className="project-open">↗</span>
              </div>
            </Link>

            <div className="project-details">
              <div>
                <span className="project-index">02 / BRAND + WEBSITE</span>
                <h3>Preety Boutique</h3>
                <p>Boutique branding and website practice.</p>
              </div>
              <span className="project-number">02</span>
            </div>
          </article>

          <article className="home-project-card">
            <Link to="/projects" className="project-image-link">
              <div className="project-image-frame">
                <img src="bookHaven.png" alt="BookHaven website" />
                <span className="project-open">↗</span>
              </div>
            </Link>

            <div className="project-details">
              <div>
                <span className="project-index">03 / WEBSITE</span>
                <h3>BookHaven</h3>
                <p>Library and website practice.</p>
              </div>
              <span className="project-number">03</span>
            </div>
          </article>

          {/* ADD MORE PROJECT CARDS HERE */}
        </div>
      </section>

      {/* AREAS OF INTEREST */}
      <section className="home-focus home-section">
        <div className="focus-heading">
          <span className="section-kicker">03 / WHAT I'M EXPLORING</span>

          <h2>
            Different interests.
            <br />
            One <em>curious mind.</em>
          </h2>
        </div>

        <div className="focus-grid">
          <article className="focus-card focus-lavender">
            <div className="focus-card-top">
              <span>01</span>
              <span className="focus-symbol">⌘</span>
            </div>

            <div>
              <span className="focus-label">BUILD & EXPLORE</span>
              <h3>Web Development</h3>
              <p>
                Creating responsive websites and exploring frontend and
                full-stack technologies.
              </p>
            </div>

            <Link to="/skills">
              EXPLORE SKILLS <span>↗</span>
            </Link>
          </article>

          <article className="focus-card focus-sage">
            <div className="focus-card-top">
              <span>02</span>
              <span className="focus-symbol">✳</span>
            </div>

            <div>
              <span className="focus-label">PLAN & CREATE</span>
              <h3>Digital Marketing</h3>
              <p>
                Learning about audiences, content strategies and digital growth.
              </p>
            </div>

            <Link to="/skills">
              EXPLORE SKILLS <span>↗</span>
            </Link>
          </article>

          <article className="focus-card focus-cream">
            <div className="focus-card-top">
              <span>03</span>
              <span className="focus-symbol">⌕</span>
            </div>

            <div>
              <span className="focus-label">RESEARCH & DISCOVER</span>
              <h3>SEO</h3>
              <p>
                Exploring keyword research, website optimization and organic
                search visibility.
              </p>
            </div>

            <Link to="/skills">
              EXPLORE SKILLS <span>↗</span>
            </Link>
          </article>
        </div>
      </section>

      {/* CONTACT BANNER */}
      <section className="home-contact">
        <div className="contact-orbit contact-orbit-one"></div>
        <div className="contact-orbit contact-orbit-two"></div>

        <span className="contact-sparkle">✳</span>
        <span className="section-kicker">HAVE SOMETHING IN MIND?</span>

        <h2>
          Let's make something
          <br />
          <em>meaningful together.</em>
        </h2>

        <p>Always happy to learn, connect and explore new opportunities.</p>

        <Link to="/contact" className="contact-button">
          LET'S TALK <span>↗</span>
        </Link>
      </section>
    </>
  );
}

export default Home;
