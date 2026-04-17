const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-icon">
              <i className="fas fa-brain"></i>
            </div>
            <h3>Autonomous Research Agent</h3>
            <p>Built a multi-agent research automation system for academic exploration, summarization, and knowledge synthesis using RAG pipelines, improving retrieval precision and context accuracy</p>
            <div className="project-tech">
              <span>LangGraph</span>
              <span>RAG</span>
              <span>FAISS</span>
              <span>LCEL</span>
              <span>Python</span>
            </div>
          </div>
          <div className="project-card">
            <div className="project-icon">
              <i className="fas fa-heartbeat"></i>
            </div>
            <h3>Parkinson's Disease Detection Model</h3>
            <p>Developed an SVM-based predictive model with ~85% accuracy and deployed it with real-time prediction capability using a web interface</p>
            <div className="project-tech">
              <span>Python</span>
              <span>Scikit-learn</span>
              <span>Flask</span>
              <span>SQL</span>
            </div>
          </div>
          <div className="project-card">
            <div className="project-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <h3>Sales Data Analysis Dashboard</h3>
            <p>Analyzed 100K+ records to identify trends and built interactive dashboards for revenue, retention, and conversion insights</p>
            <div className="project-tech">
              <span>Tableau</span>
              <span>SQL</span>
              <span>Python</span>
            </div>
          </div>
          <div className="project-card">
            <div className="project-icon">
              <i className="fas fa-boxes"></i>
            </div>
            <h3>Inventory Management System</h3>
            <p>Developed a GUI-based application supporting CRUD operations with real-time stock tracking for offline usage</p>
            <div className="project-tech">
              <span>Python</span>
              <span>SQLite</span>
              <span>Tkinter</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
