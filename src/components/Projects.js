import "./Projects.css";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2 className="projects-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">
        
        {/* Project 1 */}
        <div className="project-card">
          <h3>College Management System</h3>
          <p>
            A full stack web application designed to manage student records,
            faculty details, attendance tracking, and academic information
            efficiently in a centralized platform.
          </p>
          <a
            href="https://github.com/manimegalai1728/website"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h3>MERN CRUD Application</h3>
          <p>
            A MERN stack based CRUD application that allows users to create,
            read, update, and delete records with real-time database integration
            and responsive UI.
          </p>
          <a
            href="https://github.com/manimegalai1728/mern_crud"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <h3>Student Dashboard</h3>
          <p>
            An interactive student dashboard application that visualizes academic
            data, performance metrics, and progress tracking using modern UI
            components and dynamic charts.
          </p>
          <a
            href="https://github.com/manimegalai1728/Dashboard_Application"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

        {/* Project 4 */}
        <div className="project-card">
          <h3>News API Application</h3>
          <p>
            A dynamic news application that fetches real-time headlines from
            external APIs, providing categorized news, search functionality,
            and responsive layouts.
          </p>
          <a
            href="https://github.com/manimegalai1728/newsapi_application"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
