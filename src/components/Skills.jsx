/* eslint-disable no-unused-vars */
import { motion } from 'motion/react';
import {
    Code2,
    LineChart,
    Boxes,
    Database,
    Globe,
    Eye,
    MessageSquare,
    BrainCircuit,
} from 'lucide-react';
import './Skills.css';
const BrandIcon = ({ slug }) => (
    <img
        src={`https://cdn.simpleicons.org/${slug}/white`}
        alt={slug}
        style={{ width: '1.8rem', height: '1.8rem' }}
        className="brand-icon-img"
    />
);

const skillsData = [
    {
        category: "Development",
        icon: <Code2 size={40} />,
        description: "Building scalable, high-performance web applications using the latest standards.",
        items: [
            { name: "React", icon: <BrandIcon slug="react" /> },
            { name: "Node.js", icon: <BrandIcon slug="nodedotjs" /> },
            { name: "JavaScript", icon: <BrandIcon slug="javascript" /> },
            { name: "Tailwind", icon: <BrandIcon slug="tailwindcss" /> },
            { name: "Express", icon: <BrandIcon slug="express" /> },
            { name: "MongoDB", icon: <BrandIcon slug="mongodb" /> }
        ],
        color: "#64ffda"
    },
    {
        category: "Data Science",
        icon: <LineChart size={40} />,
        description: "Transforming raw data into actionable insights with machine learning.",
        items: [
            { name: "Python", icon: <BrandIcon slug="python" /> },
            { name: "PyTorch", icon: <BrandIcon slug="pytorch" /> },
            { name: "Scikit-Learn", icon: <BrandIcon slug="scikitlearn" /> },
            { name: "TensorFlow", icon: <BrandIcon slug="tensorflow" /> },
            { name: "SQL", icon: <Database size={20} color="white" /> },
            { name: "Data Viz", icon: <Globe size={20} color="white" /> }
        ],
        color: "#48bfe3"
    },
    {
        category: "3D & Soft Skills",
        icon: <Boxes size={40} />,
        description: "Pushing the boundaries of design with immersive 3D and creative collaboration.",
        items: [
            { name: "Three.js", icon: <BrandIcon slug="threedotjs" /> },
            { name: "Blender", icon: <BrandIcon slug="blender" /> },
            { name: "Figma", icon: <BrandIcon slug="figma" /> },
            { name: "UI/UX", icon: <Eye size={20} color="white" /> },
            { name: "Comm.", icon: <MessageSquare size={20} color="white" /> },
            { name: "Strategy", icon: <BrainCircuit size={20} color="white" /> }
        ],
        color: "#e0aaff"
    }
];

const StackCard = ({ category, icon, description, items, index, color }) => {
    return (
        <motion.div
            className="skill-stack-wrapper"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{ zIndex: (index + 1) * 10 }}
        >
            <div className="skill-stack-card" style={{ borderRight: `4px solid ${color}` }}>
                <div className="skill-card-inner">
                    <div className="skill-card-content">
                        <div className="category-header">
                            <span className="category-icon" style={{ color: color }}>{icon}</span>
                            <h3 className="card-category" style={{ color: color }}>{category}</h3>
                        </div>
                        <p className="card-description">{description}</p>
                        <div className="skill-tags-grid">
                            {items.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="skill-tag-item"
                                    style={{ color: color }}
                                >
                                    <span className="skill-tag-icon">{item.icon}</span>
                                    <span className="skill-tag-name">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
const Skills = () => {
    return (
        <section className="skills-section" id="skills">
            <div className="skills-container">
                <div className="skills-sticky-side">
                    <div className="sticky-header">
                        <motion.h2
                            className="huge-title"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            SKILLS
                        </motion.h2>
                        <motion.p
                            className="sticky-description"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Expertise technique et créative au service de vos projets.
                            Une approche multidisciplinaire alliant développement, données et design.
                        </motion.p>
                    </div>
                </div>

                <div className="skills-content-side">
                    <div className="skills-stack-container">
                        {skillsData.map((skill, index) => (
                            <StackCard key={index} index={index} {...skill} />
                        ))}
                    </div>
                    {/* Background Light */}
                    <div className="skills-light"></div>
                </div>
            </div>
        </section>

    );
};

export default Skills;
