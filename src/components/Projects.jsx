/* eslint-disable no-unused-vars */
import { motion } from 'motion/react';
import {
    ExternalLink,
    Github,
    Code2,
    Database,
    Layout,
    Layers,
    Globe,
    Cpu
} from 'lucide-react';
import './Projects.css';

const ProjectCard = ({ title, description, tags, links, index, color, image }) => {
    return (
        <motion.div
            className="project-stack-wrapper"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{ zIndex: (index + 1) * 10 }}
        >
            <div className="project-stack-card" style={{ borderRight: `4px solid ${color}` }}>
                <div className="project-card-inner">
                    <div className="project-card-content">
                        <div className="project-header">
                            <h3 className="project-title" style={{ color: color }}>{title}</h3>
                            <div className="project-links">
                                {links.github && (
                                    <a href={links.github} target="_blank" rel="noopener noreferrer" className="project-link-icon">
                                        <Github size={24} />
                                    </a>
                                )}
                                {links.demo && (
                                    <a href={links.demo} target="_blank" rel="noopener noreferrer" className="project-link-icon">
                                        <ExternalLink size={24} />
                                    </a>
                                )}
                            </div>
                        </div>
                        <p className="project-description">{description}</p>
                        <div className="project-tags">
                            {tags.map((tag, idx) => (
                                <span key={idx} className="project-tag" style={{ color: color, borderColor: `${color}33` }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const projectsData = [
    {
        title: "AI Analysis Platform",
        description: "A comprehensive dashboard for real-time data visualization and machine learning predictions. Built for high-scale enterprise data.",
        tags: ["React", "Python", "TensorFlow", "D3.js"],
        links: { github: "#", demo: "#" },
        color: "#64ffda"
    },
    {
        title: "E-Commerce Nexus",
        description: "Modern headless commerce solution with ultra-fast search and seamless checkout experience. Integrated with Stripe and Sanity CMS.",
        tags: ["Next.js", "Node.js", "Stripe", "MongoDB"],
        links: { github: "#", demo: "#" },
        color: "#48bfe3"
    },
    {
        title: "Immersive 3D Gallery",
        description: "Interactive 3D workspace for artists to showcase digital assets in a spatial environment. Leveraging WebGL and Three.js.",
        tags: ["Three.js", "React Three Fiber", "GSAP", "Blender"],
        links: { github: "#", demo: "#" },
        color: "#e0aaff"
    }
];

const Projects = () => {
    return (
        <section className="projects-section" id="work">
            <div className="projects-container">
                <div className="projects-sticky-side">
                    <div className="sticky-header">
                        <motion.h2
                            className="huge-title"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            WORK
                        </motion.h2>
                        <motion.p
                            className="sticky-description"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Sélection de projets récents mêlant innovation technique et design léché.
                            Chaque réalisation est une réponse unique à un défi complexe.
                        </motion.p>
                    </div>
                </div>

                <div className="projects-content-side">
                    <div className="projects-stack-container">
                        {projectsData.map((project, index) => (
                            <ProjectCard key={index} index={index} {...project} />
                        ))}
                    </div>
                    {/* Background Light */}
                    <div className="projects-light"></div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
