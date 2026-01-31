import { useState } from "react";
import "./Skills.css";
import { FaJava, FaHtml5, FaCss3Alt, FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiMongodb } from "react-icons/si";

const skills = [
  { name: "Java", percent: 90, icon: <FaJava /> },
  { name: "HTML5", percent: 95, icon: <FaHtml5 /> },
  { name: "CSS3", percent: 92, icon: <FaCss3Alt /> },
  { name: "JavaScript", percent: 88, icon: <SiJavascript /> },
  { name: "React JS", percent: 85, icon: <FaReact /> },
  { name: "Node JS", percent: 80, icon: <FaNodeJs /> },
  { name: "MongoDB", percent: 78, icon: <SiMongodb /> },
];

const Skills = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">
        Technical <span>Skills</span>
      </h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`skill-card ${active === index ? "active" : ""}`}
            onClick={() => setActive(active === index ? null : index)}
          >
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${skill.percent}%`,
                  transform:
                    active === index ? "scaleX(1)" : "scaleX(0)",
                }}
              ></div>
            </div>

            {active === index && (
              <span className="percentage">{skill.percent}%</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
