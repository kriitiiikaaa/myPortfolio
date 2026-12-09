import { Link } from "react-router-dom";
import "../styles/Skills.css";

const skillGroups = [
  {
    number: "01",
    category: "GROWING MY DIGITAL KNOWLEDGE",
    title: "Digital Marketing",
    description:
      "Exploring how brands connect with audiences, build visibility and grow in the digital space.",
    symbol: "✳",
    className: "marketing-card",
    skills: [
      "Search Engine Optimization",
      "Keyword Research",
      "On-Page SEO",
      "Technical SEO Basics",
      "Google Search Console",
      "Content Marketing",
      "Social Media Marketing",
      "Meta Ads Fundamentals",
      "Google Ads Fundamentals",
      "Google Analytics Basics",
    ],
  },
  {
    number: "02",
    category: "BUILDING WITH CODE",
    title: "Web Development",
    description:
      "Creating responsive digital experiences and exploring how websites work behind the scenes.",
    symbol: "⌘",
    className: "development-card",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Node.js Fundamentals",
      "Express.js Fundamentals",
      "MongoDB Fundamentals",
      "Git & GitHub",
      "Responsive Web Design",
    ],
  },
  {
    number: "03",
    category: "MY CREATIVE TOOLKIT",
    title: "Tools & Platforms",
    description:
      "Getting hands-on with tools that support my development, marketing and creative work.",
    symbol: "✧",
    className: "tools-card",
    skills: [
      "Visual Studio Code",
      "GitHub",
      "Google Search Console",
      "Google Analytics",
      "Canva",
      "Meta Ads Manager",
      "Google Ads",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-page">
      <div className="skills-container">
        {/* INTRODUCTION */}
        <header className="skills-heading">
          <span className="eyebrow">MY CAPABILITIES</span>

          <h1>
            Skills &
            <br />
            <em>things I explore.</em>
          </h1>

          <div className="skills-intro-bottom">
            <p>
              A growing collection of skills, tools and knowledge shaped by
              curiosity, practice and hands-on learning.
            </p>
            <span className="skills-heading-star">✳</span>
          </div>
        </header>

        {/* OVERVIEW */}
        <div className="skills-overview">
          <div className="overview-item">
            <span className="overview-number">02</span>
            <p>FIELDS OF INTEREST</p>
          </div>

          <div className="overview-item">
            <span className="overview-number">03</span>
            <p>AREAS OF EXPLORATION</p>
          </div>

          <div className="overview-item">
            <span className="overview-number">∞</span>
            <p>ALWAYS LEARNING</p>
          </div>
        </div>

        {/* SKILL CARDS */}
        <div className="skill-section-heading">
          <div>
            <span className="skills-section-kicker">A LOOK AT WHAT I DO</span>
            <h2>
              My learning <em>space.</em>
            </h2>
          </div>

          <span className="skill-section-decoration">✦</span>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article
              className={`skill-group ${group.className}`}
              key={group.number}
            >
              <div className="skill-card-top">
                <span className="skill-card-number">{group.number}</span>
                <span className="skill-card-symbol">{group.symbol}</span>
              </div>

              <span className="skill-category">{group.category}</span>

              <h3>{group.title}</h3>

              <p className="skill-description">{group.description}</p>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* CLOSING NOTE */}
        <div className="skills-footer">
          <div className="skills-footer-symbol">✳</div>

          <div className="skills-footer-text">
            <h3>Still learning. Always evolving.</h3>
            <p>
              I believe skills grow through practice. Every project and new
              challenge is another opportunity to learn something valuable.
            </p>
          </div>

          <Link to="/projects" className="skills-work-link">
            EXPLORE MY WORK <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Skills;
