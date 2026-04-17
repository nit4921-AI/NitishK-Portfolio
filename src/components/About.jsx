import ProfileCard from './ProfileCard'

const About = () => {
  const handleContactClick = () => {
    window.location.href = '#contact'
  }

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-card-container">
            <ProfileCard
              name="Nitish Kopparaju"
              title="Data Scientist"
              handle="nit4921-AI"
              status="Available for Hire"
              contactText="Contact Me"
              avatarUrl="/profile-new.jpg"
              showUserInfo={false}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={handleContactClick}
              behindGlowColor="rgba(59, 130, 246, 0.67)"
              behindGlowEnabled={true}
              innerGradient="linear-gradient(145deg, rgba(15, 23, 42, 0.3) 0%, rgba(30, 41, 59, 0.2) 100%)"
            />
          </div>
          <div className="about-text">
            <p>I design and build AI-driven solutions using machine learning, NLP, and LLMs. Currently working as a Data Scientist, turning complex data into meaningful impact.</p>
            <p>With expertise in machine learning, deep learning, and large language models, I specialize in creating scalable AI solutions that solve real-world problems. My experience spans from developing predictive models to building multi-agent systems and RAG pipelines.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
