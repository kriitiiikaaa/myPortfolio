import { Link } from "react-router-dom";
import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact-page">
      {/* FLOATING SOCIAL ICONS */}
      <div className="contact-floating-icons">
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        ></a>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        ></a>
      </div>

      <div className="contact-container">
        <div className="contact-heading">
          <span className="eyebrow">
            <h2>LET'S START A CONVERSATION</h2>
          </span>

          <h1>
            Have an idea?
            <br />
            <em>Let's connect.</em>
          </h1>

          <p>
            I'm always open to learning opportunities, meaningful collaborations
            and conversations with people who love creating and exploring new
            ideas.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <span className="contact-number">01 / GET IN TOUCH</span>

            <h2>
              I'd love to
              <br />
              hear from you.
            </h2>

            <p>
              Whether it's an opportunity, a project or simply a conversation,
              feel free to reach out.
            </p>

            <a href="mailto:example@gmail.com" className="gold-button">
              SEND ME AN EMAIL ↗
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <span>EMAIL</span>
              <a href="mailto:example@gmail.com">example@gmail.com</a>
            </div>

            <div className="contact-detail">
              <span>LINKEDIN</span>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                Connect with me ↗
              </a>
            </div>

            <div className="contact-detail">
              <span>GITHUB</span>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                Explore my repositories ↗
              </a>
            </div>

            <div className="contact-detail">
              <span>LOCATION</span>
              <p>Nepal</p>
            </div>
          </div>
        </div>

        <div className="contact-bottom">
          <span>
            <h2>THANK YOU FOR VISITING</h2>
          </span>

          <Link to="/" className="underlined-link">
            BACK TO HOME ↗
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Contact;
