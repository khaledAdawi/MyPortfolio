import React from 'react'
import './projects.css'
import coding2 from '../../assets/coding2.jpg'
import frontend from '../../assets/frontend.jpg'

export default function Projects() {
    const projects = [
        {
            id: 1,
            title: "Personal Portfolio Website",
            description: "Built a modern, interactive portfolio website showcasing my work and skills. Features responsive design, smooth animations, and elegant UI components.",
            image: frontend,
            technologies: ["React", "CSS3", "JavaScript", "Responsive Design"],
            link: "#"
        },
        {
            id: 2,
            title: "Full Stack E-Commerce Platform",
            description: "Developed a complete e-commerce platform with both frontend and backend. Features user authentication, product management, shopping cart, and payment integration.",
            image: coding2,
            technologies: ["React", "PHP", "MySQL", "REST API"],
            link: "#"
        }
    ]

    return (
        <div className="projects-container">
            <section className="projects-hero">
                <h1>My Projects</h1>
                <p>Showcasing my latest work and creative solutions</p>
            </section>

            <section className="projects-content">
                <div className="projects-grid">
                    {projects.map(project => (
                        <div key={project.id} className="project-card">
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <a href={project.link} className="view-btn">View Project</a>
                                </div>
                            </div>
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.technologies.map((tech, idx) => (
                                        <span key={idx} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
