const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3><i className="fas fa-robot"></i> AI/ML & Data Science</h3>
            <div className="skill-tags">
              <span className="skill-tag">Python</span>
              <span className="skill-tag">Machine Learning</span>
              <span className="skill-tag">Deep Learning</span>
              <span className="skill-tag">NLP</span>
              <span className="skill-tag">LLMs</span>
              <span className="skill-tag">RAG</span>
              <span className="skill-tag">LangChain</span>
              <span className="skill-tag">LangGraph</span>
              <span className="skill-tag">Multi-Agent Systems</span>
              <span className="skill-tag">Predictive Modeling</span>
              <span className="skill-tag">SVM</span>
              <span className="skill-tag">KNN</span>
            </div>
          </div>
          <div className="skill-category">
            <h3><i className="fas fa-database"></i> Data Engineering</h3>
            <div className="skill-tags">
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">Data Analysis</span>
              <span className="skill-tag">Data Cleaning</span>
              <span className="skill-tag">ETL Pipelines</span>
              <span className="skill-tag">Data Visualization</span>
              <span className="skill-tag">Tableau</span>
              <span className="skill-tag">Statistical Modeling</span>
              <span className="skill-tag">A/B Testing</span>
            </div>
          </div>
          <div className="skill-category">
            <h3><i className="fas fa-code"></i> Backend & Development</h3>
            <div className="skill-tags">
              <span className="skill-tag">FastAPI</span>
              <span className="skill-tag">Flask</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">Backend Development</span>
              <span className="skill-tag">API Integration</span>
              <span className="skill-tag">Docker</span>
              <span className="skill-tag">AWS EC2</span>
            </div>
          </div>
          <div className="skill-category">
            <h3><i className="fas fa-cogs"></i> Tools & Systems</h3>
            <div className="skill-tags">
              <span className="skill-tag">FAISS</span>
              <span className="skill-tag">Vector Databases</span>
              <span className="skill-tag">Model Deployment</span>
              <span className="skill-tag">CI/CD</span>
              <span className="skill-tag">Workflow Automation</span>
              <span className="skill-tag">Chatbot Development</span>
              <span className="skill-tag">Real-time Systems</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
