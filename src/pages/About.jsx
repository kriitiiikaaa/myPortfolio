import { Link } from "react-router-dom";
import "../styles/About.css";

function About() {
  return (
    <section className="about-page">
      <div className="about-container">
        {/* INTRO */}
        <header className="about-heading">
          <span className="about-eyebrow">A LITTLE INTRODUCTION</span>

          <h1>
            Beyond the
            <br />
            <em>code & creativity.</em>
          </h1>

          <div className="about-intro-bottom">
            <p className="about-subtitle">
              Getting to know the person behind the projects.
            </p>

            <span className="about-heading-mark">✳</span>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <div className="about-main">
          {/* MY STORY */}
          <div className="about-story">
            <div className="about-story-top">
              <span className="about-number">01 / MY STORY</span>
              <span className="about-story-decoration">✦</span>
            </div>

            <h2>
              A curious mind with
              <br />
              <span>many interests.</span>
            </h2>

            <p>
              I'm Kritika Chaudhary, a Computer Science student who enjoys
              exploring the connection between technology, creativity and the
              digital world.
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

          {/* PERSONAL PHILOSOPHY */}
          <div className="about-visual">
            <div className="about-orbit orbit-one"></div>
            <div className="about-orbit orbit-two"></div>

            <div className="about-highlight">
              <span className="highlight-symbol">✳</span>

              <span className="highlight-label">A THOUGHT I LIVE BY</span>

              <h2>
                Stay curious.
                <br />
                Keep creating.
                <br />
                <em>Never stop growing.</em>
              </h2>

              <p>
                Every new skill, every challenge and every project is another
                opportunity to become better.
              </p>

              <span className="highlight-signature">— A work in progress</span>
            </div>

            <div className="about-floating-note">
              <span className="floating-note-icon">✦</span>
              <div>
                <span className="floating-note-label">ALWAYS EXPLORING</span>
                <p>Learning something new</p>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER NOTE */}
        <div className="about-bottom">
          <span>01 — ABOUT</span>
          <span>AN ONGOING JOURNEY ✦</span>
        </div>
      </div>
    </section>
  );
}

export default About;
