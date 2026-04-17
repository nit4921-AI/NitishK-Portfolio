import Magnet from './Magnet'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-intro">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
        <div className="contact-grid">
          <Magnet padding={30} magnetStrength={8}>
            <a href="mailto:nitishkopparaju@gmail.com" className="contact-card">
              <i className="fas fa-envelope"></i>
              <h3>Email</h3>
              <p>nitishkopparaju@gmail.com</p>
            </a>
          </Magnet>
          <Magnet padding={30} magnetStrength={8}>
            <a href="tel:+917799223754" className="contact-card">
              <i className="fas fa-phone"></i>
              <h3>Phone</h3>
              <p>+91 7799223754</p>
            </a>
          </Magnet>
          <Magnet padding={30} magnetStrength={8}>
            <a href="https://www.linkedin.com/in/nitish-kopparaju/" target="_blank" rel="noopener noreferrer" className="contact-card">
              <i className="fab fa-linkedin"></i>
              <h3>LinkedIn</h3>
              <p>nitish-kopparaju</p>
            </a>
          </Magnet>
          <Magnet padding={30} magnetStrength={8}>
            <a href="https://github.com/nit4921-AI" target="_blank" rel="noopener noreferrer" className="contact-card">
              <i className="fab fa-github"></i>
              <h3>GitHub</h3>
              <p>nit4921-AI</p>
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  )
}

export default Contact
