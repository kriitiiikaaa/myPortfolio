import { Link } from "react-router-dom";
import "../styles/Experience.css";

const experiences = [
  {
    number: "01",
    period: "ACADEMIC JOURNEY",
    type: "EDUCATION",
    title: "Computer Science Student",
    organization: "BSc CSIT",
    description:
      "Building a foundation in computer science, programming, software development and problem-solving. My academic journey has encouraged me to explore technology from different perspectives.",
    tags: ["Computer Science", "Programming", "Web Technologies"],
    symbol: "⌘",
    style: "education",
  },
  {
    number: "02",
    period: "EXPLORING A NEW FIELD",
    type: "LEARNING & TRAINING",
    title: "Digital Marketing",
    organization: "Digital Marketing Training",
    description:
      "Exploring the world of digital marketing through structured learning and practical exercises. I've been developing my understanding of SEO, content marketing, social media marketing and digital advertising.",
    tags: ["SEO", "Content Marketing", "Social Media Marketing"],
    symbol: "✳",
    style: "marketing",
  },
  {
    number: "03",
    period: "LEARNING BY DOING",
    type: "PRACTICAL PROJECT",
    title: "Website Development & SEO Practice",
    organization: "Sukoon Cafe",
    description:
      "Built a practice cafe website and explored how SEO works in a real website setup, including technical improvements, sitemap submission, Google Search Console verification and indexing.",
    tags: ["HTML", "CSS", "JavaScript", "Google Search Console"],
    symbol: "↗",
    style: "project",
  },
];

function Experience() {
  return (
    <section className="experience-page">
      <div className="experience-container">
        {/* INTRO */}
        <header className="experience-heading">
          <span className="eyebrow">MY JOURNEY SO FAR</span>

          <h1>
            Every step
            <br />
            <em>shapes the journey.</em>
          </h1>

          <div className="experience-intro-bottom">
            <p>
              A little about where I've been, what I've been learning and the
              experiences that continue to shape my path.
            </p>
            <span className="experience-heading-star">✳</span>
          </div>
        </header>

        {/* JOURNEY TIMELINE */}
        <div className="journey-section-heading">
          <span>01 — THE JOURNEY</span>
          <p>Learning, exploring and putting ideas into practice.</p>
        </div>

        <div className="journey-list">
          {experiences.map((item, index) => (
            <article className={`journey-item ${item.style}`} key={item.number}>
              <div className="journey-marker">
                <span>{item.number}</span>
              </div>

              <div className="journey-content">
                <div className="journey-topline">
                  <span className="journey-type">{item.type}</span>
                  <span className="journey-period">{item.period}</span>
                </div>

                <h2>{item.title}</h2>
                <h3>{item.organization}</h3>

                <p>{item.description}</p>

                <div className="journey-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="journey-art">
                <span>{item.symbol}</span>
                <small>0{index + 1}</small>
              </div>
            </article>
          ))}
        </div>

        {/* CLOSING NOTE */}
        <div className="experience-note">
          <div className="experience-note-decoration">✳</div>

          <span className="eyebrow">THE JOURNEY CONTINUES</span>

          <h2>
            Still learning.
            <br />
            <em>Still becoming.</em>
          </h2>

          <p>
            I'm looking forward to opportunities where I can apply what I've
            learned, gain hands-on experience, collaborate with others and keep
            growing.
          </p>

          <Link to="/contact" className="experience-contact-link">
            CONNECT WITH ME <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Experience;
