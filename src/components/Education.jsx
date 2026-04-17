import Magnet from './Magnet'

const Education = () => {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-grid">
          <div className="education-card">
            <div className="education-logo">
              <img src="/manipal-logo.png" alt="Manipal Institute of Technology" />
            </div>
            <h3>M.Tech in Data Science Engineering</h3>
            <h4>Manipal Institute of Technology</h4>
            <p className="education-year">2023 – 2025</p>
          </div>
          <div className="education-card">
            <div className="education-logo">
              <img src="/jntuh-logo.png" alt="Nalla Malla Reddy Engineering College" />
            </div>
            <h3>B.Tech in Computer Science and Engineering</h3>
            <h4>Nalla Malla Reddy Engineering College</h4>
            <p className="education-year">2019 – 2023</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
