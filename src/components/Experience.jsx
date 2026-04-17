import Magnet from './Magnet'

const Experience = ({ openGallery }) => {
  const dellPhotos = [
    { url: '/images/dell/photo1.jpeg', caption: 'Dell Technologies Experience' },
    { url: '/images/dell/photo2.jpg', caption: 'Dell Technologies Experience' },
    { url: '/images/dell/photo3.jpg', caption: 'Dell Technologies Experience' }
  ]
  
  const handleOpenGallery = (galleryName) => {
    if (dellPhotos.length > 0) {
      openGallery('dell', 'Dell Technologies Experience', dellPhotos)
    } else {
      alert('No photos uploaded yet. Please add photos to the images/dell/ folder.')
    }
  }

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-date">Feb 2026 – Present</div>
              <h3>Data Scientist 1</h3>
              <h4>SAIS IT Services PVT. LTD.</h4>
              <ul>
                <li>Developed and deployed scalable FastAPI backend services for AI/ML applications</li>
                <li>Built and optimized ML models and automation systems</li>
                <li>Designed email automation workflows</li>
                <li>Integrated REST APIs and ensured end-to-end system functionality</li>
                <li>Led backend development aligned with business requirements</li>
                <li>Maintained code quality, performance optimization, and documentation</li>
              </ul>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-date">Jun 2024 – Jun 2025</div>
              <h3>Data Science Intern</h3>
              <h4>Dell Technologies</h4>
              <ul>
                <li>Developed ML models (SVM, KNN) improving decision accuracy by 20%</li>
                <li>Automated ML pipelines using Python, Scikit-learn, Docker, and AWS EC2</li>
                <li>Built AI chatbot reducing response time by 30% and handling 150+ daily queries</li>
                <li>Designed Tableau dashboards and SQL ETL pipelines for 100K+ records, improving decision-making efficiency by 40%</li>
              </ul>
              <button className="gallery-btn" onClick={() => handleOpenGallery('dell')}>
                <i className="fas fa-images"></i> View Photos
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
