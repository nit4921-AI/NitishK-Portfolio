import ShapeBlur from './ShapeBlur'
import Magnet from './Magnet'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <ShapeBlur
        variation={0}
        pixelRatioProp={window.devicePixelRatio || 1}
        shapeSize={0.8}
        roundness={0.5}
        borderSize={0.08}
        circleSize={0.5}
        circleEdge={1}
      />
      <div className="hero-content">
        <h1 className="hero-title">Hi, I'm <span className="highlight">Nitish Kopparaju</span></h1>
        <h2 className="hero-subtitle">Data Scientist</h2>
        <p className="hero-description">I design and build AI-driven solutions using machine learning, NLP, and LLMs.</p>
        <div className="hero-buttons">
          <Magnet padding={30} magnetStrength={8}>
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
          </Magnet>
          <Magnet padding={30} magnetStrength={8}>
            <a href="#projects" className="btn btn-secondary">View Projects</a>
          </Magnet>
        </div>
        <div className="social-links">
          <Magnet padding={25} magnetStrength={6}>
            <a href="https://www.linkedin.com/in/nitish-kopparaju/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="Connect on LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </Magnet>
          <Magnet padding={25} magnetStrength={6}>
            <a href="https://github.com/nit4921-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="View GitHub Profile">
              <i className="fab fa-github"></i>
            </a>
          </Magnet>
          <Magnet padding={25} magnetStrength={6}>
            <a href="mailto:nitishkopparaju@gmail.com" aria-label="Email" title="Send Email">
              <i className="fas fa-envelope"></i>
            </a>
          </Magnet>
          <Magnet padding={25} magnetStrength={6}>
            <a href="tel:+917799223754" aria-label="Phone" title="Call Me">
              <i className="fas fa-phone"></i>
            </a>
          </Magnet>
        </div>
      </div>
      <div className="scroll-down">
        <a href="#about">
          <i className="fas fa-chevron-down"></i>
        </a>
      </div>
    </section>
  )
}

export default Hero
