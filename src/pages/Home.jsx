import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-layout">
          <div className="hero-photo">
            <img src="demopic.avif" alt="demopic" />

            <div className="photo-caption">
              <span>GET TO KNOW ME</span>
              <h2>
                A little more
                <br />
                <em>about me.</em>
              </h2>
            </div>
          </div>

          <div className="hero-intro">
            <span className="eyebrow">WELCOME TO MY WORLD</span>

            <h1>
              Hello, I'm
              <span>Kritika Chaudhary.</span>
            </h1>

            <div className="gold-line"></div>

            <p>
              A Computer Science student exploring the intersection of
              technology, creativity and digital marketing.
            </p>

            <div className="hero-buttons">
              <Link to="/projects" className="gold-button">
                EXPLORE MY WORK ↗
              </Link>
              <Link to="/about" className="text-button">
                MORE ABOUT ME
              </Link>
            </div>

            <span className="hero-location">
              BASED IN NEPAL · ALWAYS LEARNING ✦
            </span>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="home-about home-section">
        <div className="section-topline">
          <span>01 / A LITTLE INTRODUCTION</span>
          <span>BEHIND THE WORK</span>
        </div>

        <div className="home-about-content">
          <h2>
            Curious by nature.
            <br />
            <em>Creative by choice.</em>
          </h2>

          <div className="home-about-text">
            <p>
              I enjoy learning how technology and creativity come together. My
              interests span web development, search engine optimization and
              digital marketing.
            </p>

            <p>
              I believe in learning through practical experiences, exploring new
              ideas and building things that reflect my growth.
            </p>

            <Link to="/about" className="underlined-link">
              DISCOVER MY STORY ↗
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="home-projects home-section">
        <div className="section-topline">
          <span>02 / SELECTED WORK</span>
          <Link to="/projects" className="underlined-link">
            VIEW ALL PROJECTS ↗
          </Link>
        </div>

        <div className="projects-heading">
          <h2>
            Ideas turned into <em>reality.</em>
          </h2>
          <p>A selection of things I've been learning and building.</p>
        </div>

        <div className="home-project-grid">
          <article className="home-project-card">
            <div className="project-visual cafe-visual">
              <span className="project-index">PROJECT 01</span>
              <span className="project-visual-title">
                SUKOON
                <br />
                CAFÉ
              </span>
              <span className="project-visual-bottom">
                WEBSITE DEVELOPMENT · SEO
              </span>
            </div>

            <div className="project-details">
              <div>
                <h3>Sukoon Cafe</h3>
                <p>Website development & SEO practice</p>
              </div>
              <a
                href="https://sukkon-cafe.netlify.app/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Sukoon Cafe website"
              >
                ↗
              </a>
            </div>
          </article>

          <article className="home-project-card">
            <div className="project-visual boutique-visual">
              <span className="project-index">PROJECT 02</span>
              <span className="project-visual-title">
                PREETY
                <br />
                BOUTIQUE
              </span>
              <span className="project-visual-bottom">
                BRANDING · WEBSITE CONCEPT
              </span>
            </div>

            <div className="project-details">
              <div>
                <h3>Preety Boutique</h3>
                <p>Boutique brand & website practice</p>
              </div>
              <Link to="/projects" aria-label="Explore Preety Boutique project">
                ↗
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* AREAS OF INTEREST */}
      <section className="home-focus home-section">
        <div className="section-topline">
          <span>03 / WHAT I'M EXPLORING</span>
          <span>INTERESTS & SKILLS</span>
        </div>

        <h2>
          Where technology meets <em>creativity.</em>
        </h2>

        <div className="focus-grid">
          <div className="focus-card">
            <span>01</span>
            <h3>Web Development</h3>
            <p>
              Building responsive websites and exploring frontend and full-stack
              technologies.
            </p>
            <Link to="/skills">EXPLORE SKILLS ↗</Link>
          </div>

          <div className="focus-card">
            <span>02</span>
            <h3>Digital Marketing</h3>
            <p>
              Understanding audiences, content strategies and digital growth.
            </p>
            <Link to="/skills">EXPLORE SKILLS ↗</Link>
          </div>

          <div className="focus-card">
            <span>03</span>
            <h3>Search Engine Optimization</h3>
            <p>
              Exploring keyword research, website optimization and organic
              search visibility.
            </p>
            <Link to="/skills">EXPLORE SKILLS ↗</Link>
          </div>
        </div>
      </section>

      {/* CONTACT BANNER */}
      <section className="home-contact">
        <span className="eyebrow">HAVE SOMETHING IN MIND?</span>

        <h2>
          Let's create something
          <br />
          <em>meaningful together.</em>
        </h2>

        <p>Always open to learning, collaboration and new opportunities.</p>

        <Link to="/contact" className="gold-button">
          GET IN TOUCH ↗
        </Link>
      </section>
    </>
  );
}

export default Home;
