import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about-page">
      <div className="about-container">
        <div className="about-heading">
          <span className="about-eyebrow">A LITTLE INTRODUCTION</span>

          <h1>
            Beyond the
            <br />
            <em>code & creativity.</em>
          </h1>

          <p className="about-subtitle">
            Getting to know the person behind the projects.
          </p>
        </div>

        <div className="about-main">
          <div className="about-story">
            <span className="about-number">01 / MY STORY</span>

            <h2>
              A curious mind with
              <br />
              <span>many interests.</span>
            </h2>

            <p>
              I'm Kritika, a Computer Science student who enjoys exploring the
              connection between technology, creativity and the digital world.
            </p>

            <p>
              My journey has taken me through web development and digital
              marketing. From building websites to learning about SEO and online
              visibility, I enjoy discovering how ideas can become meaningful
              digital experiences.
            </p>

            <p>
              I'm still learning, experimenting and finding my own direction. I
              believe that growth comes from curiosity, consistency and the
              courage to try something new.
            </p>

            <Link to="/projects" className="about-discover">
              DISCOVER MY WORK <span>↗</span>
            </Link>
          </div>

          <div className="about-highlight glass-card">
            <span className="highlight-symbol">✦</span>

            <span className="highlight-label">MY PERSONAL PHILOSOPHY</span>

            <h2>
              Stay curious.
              <br />
              Keep creating.
              <br />
              <em>Never stop growing.</em>
            </h2>

            <div className="highlight-line"></div>

            <p>
              Every new skill, every challenge and every project is another
              opportunity to become better.
            </p>
          </div>
        </div>

        <div className="about-bottom">
          <span>01 — ABOUT</span>
          <span>AN ONGOING JOURNEY ✦</span>
        </div>
      </div>
    </section>
  );
}

export default About;
