function Hero() {
  return (
    <section className="hero" id="home">
      <span className="hero-label">Hello, I'm Kritika</span>

      <h1>
        Building ideas into
        <br />
        <span>meaningful digital</span>
        <br />
        experiences.
      </h1>

      <p className="hero-description">
        A Computer Science student exploring the world of Digital Marketing and
        Web Development. Passionate about creativity, technology and building
        things that make an impact.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="primary-btn">
          Explore My Work ↗
        </a>

        <a href="#about" className="secondary-btn">
          More About Me
        </a>
      </div>

      <div className="hero-bottom">
        <span>BASED IN NEPAL</span>
        <span>CREATIVE THINKER · DEVELOPER · MARKETER</span>
      </div>
    </section>
  );
}
export default Hero;
