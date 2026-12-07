function About() {
  return (
    <section className="about" id="about">
      <div className="section-heading">
        <span className="section-label">01 / ABOUT ME</span>
        <h2>
          A little about <span>who am I.</span>
        </h2>
      </div>

      <div className="about-content">
        <div classname="about-text">
          <h3>
            Curious mind, creative thinker, and someone who loves learning by
            building.
          </h3>
          <p>
            I am a Computer Science student with an interest in web developemnt
            and digital marketing. I enjoy exploring how technology and
            creativity come together to create meaningful digital experiences.
          </p>
          <p>
            From buidling websites to exploring the world of digital marketing,
            I'm always looking for opportunities to learn, experiment, and grow.
          </p>
          <p>
            I believe in learning through practical work, staying curious, and
            improving a little everyday. I am excited to continue my journey in
            the world of technology and creativity, and I look forward to
            connecting with like-minded individuals who share my passion for
            building and learning.
          </p>

          <a href="#contact" className="about-link">
            Let's Connect<span>↗</span>
          </a>
        </div>

        <div className="about-card">
          <span className="about-card-number">01</span>
          <h3>Learning.</h3>
          <h3>building.</h3>
          <h3>Growing.</h3>

          <div className="about-card-line"></div>

          <p>
            Exploring ideas, developing skills, and turining knowledge into
            practice.
          </p>
        </div>
      </div>
    </section>
  );
}
export default About;
