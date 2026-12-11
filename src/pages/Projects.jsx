import { Link } from "react-router-dom";
import "../styles/Projects.css";

const projects = [
  {
    number: "01",
    category: "WEB DEVELOPMENT · SEO",
    title: "Sukoon Cafe",
    subtitle: "A website built with visibility in mind.",
    description:
      "A practice cafe website built with HTML, CSS and JavaScript, focusing on responsive design, website structure and SEO implementation.",
    tools: ["HTML", "CSS", "JavaScript", "Google Search Console"],
    image: "sukoonCafe.png",
    imageAlt: "Sukoon Cafe website homepage screenshot",
    link: "https://sukkon-cafe.netlify.app/",
    linkText: "VISIT LIVE WEBSITE",
    className: "sukoon-project",
  },
  {
    number: "02",
    category: "BRANDING · WEBSITE CONCEPT",
    title: "Preety Boutique",
    subtitle: "Bringing a boutique identity into the digital space.",
    description:
      "A boutique brand and website practice project exploring visual identity, thoughtful presentation and a digital presence for a fashion business.",
    tools: ["Branding", "WordPress Practice", "Web Design"],
    image: "preetyBoutique.png",
    imageAlt: "Preety Boutique website homepage screenshot",
    link: "",
    linkText: "",
    className: "preety-project",
  },

  {
    number: "03",
    category: "WEB DEVELOPMENT",
    title: "BookHaven",
    subtitle: "A little corner for every book lover.",
    description:
      "A personal book-themed website created while exploring HTML and CSS. This project helped me understand website structure, styling and basic frontend design.",
    tools: ["HTML", "CSS"],
    image: "bookHaven.png",
    imageAlt: "BookHaven website homepage screenshot",
    link: " https://github.com/kriitiiikaaa/bookHaven",
    linkText: "VIEW ON GITHUB",
    className: "bookhaven-project",
  },
];

function Projects() {
  return (
    <section className="projects-page">
      <div className="projects-container">
        {/* PAGE INTRO */}
        <header className="projects-page-heading">
          <span className="eyebrow">A COLLECTION OF MY WORK</span>
          <span className="projects-heading-star star-left">✳</span>

          {/* <h1>
            Ideas into
            <br />
            <em>experiences.</em>
          </h1> */}
          <h1>
            Ideas into <em>experiences.</em>
          </h1>

          <div className="projects-intro-bottom">
            <p>
              A collection of projects, experiments and practical work
              reflecting what I've been learning, creating and exploring.
            </p>

            <span className="projects-heading-star star-right">✳</span>
          </div>
        </header>

        {/* PROJECT COLLECTION */}
        <div className="projects-section-heading">
          <div>
            <span>01 — SELECTED WORK</span>
            <h2>
              Things I've <em>created.</em>
            </h2>
          </div>

          <p>Learning by building, one project at a time.</p>
        </div>

        <div className="projects-page-list">
          {projects.map((project, index) => (
            <article
              className={`project-showcase ${project.className}`}
              key={project.number}
            >
              {/* PROJECT IMAGE */}
              <div className="project-visual">
                <div className="project-visual-inner">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                  />
                </div>

                <span className="project-visual-number">{project.number}</span>
              </div>

              {/* PROJECT DETAILS */}
              <div className="project-info">
                <div className="project-info-top">
                  <span className="project-category">{project.category}</span>
                  <span className="project-index">
                    {project.number} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                </div>

                <h2>{project.title}</h2>

                <h3>{project.subtitle}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-tools">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-visit-link"
                  >
                    {project.linkText} <span>↗</span>
                  </a>
                ) : (
                  <Link to="/contact" className="project-visit-link">
                    DISCUSS THIS PROJECT <span>↗</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* ADD MORE PROJECTS NOTE */}
        <div className="projects-more">
          <span className="projects-more-star">✳</span>
          <div>
            <h3>More ideas are on the way.</h3>
            <p>
              Every new experiment is another opportunity to learn, build and
              create something meaningful.
            </p>
          </div>
        </div>

        {/* CLOSING */}
        <div className="projects-bottom">
          <div>
            <span className="projects-bottom-kicker">
              HAVE SOMETHING IN MIND?
            </span>
            <h2>
              Let's create something
              <br />
              <em>meaningful.</em>
            </h2>
          </div>

          <Link to="/contact" className="projects-contact-link">
            LET'S CONNECT <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Projects;
