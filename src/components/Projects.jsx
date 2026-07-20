const projectList = [
  {
    title: "Project One",
    description: "A short description of what this project does.",
    link: "https://github.com/yourusername/project-one",
  },
  {
    title: "Project Two",
    description: "A short description of what this project does.",
    link: "https://github.com/yourusername/project-two",
  },
  {
    title: "Project Three",
    description: "A short description of what this project does.",
    link: "https://github.com/yourusername/project-three",
  },
];

function Projects() {
  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="project-grid">
        {projectList.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noreferrer">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;