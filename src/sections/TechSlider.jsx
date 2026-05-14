import "./TechSlider.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGithub,
  FaAws
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiVercel,
  SiPython
} from "react-icons/si";

function TechSlider() {

  const technologies = [
    {
      name: "HTML",
      icon: <FaHtml5 />,
      color: "#E34F26"
    },

    {
      name: "CSS",
      icon: <FaCss3Alt />,
      color: "#1572B6"
    },

    {
      name: "JavaScript",
      icon: <SiJavascript />,
      color: "#F7DF1E"
    },

    {
      name: "React",
      icon: <FaReact />,
      color: "#61DAFB"
    },

    {
      name: "Node.js",
      icon: <FaNodeJs />,
      color: "#339933"
    },

    {
      name: "Python",
      icon: <SiPython />,
      color: "#3776AB"
    },

    {
      name: "Docker",
      icon: <FaDocker />,
      color: "#2496ED"
    },

    {
      name: "AWS",
      icon: <FaAws />,
      color: "#FF9900"
    },

    {
      name: "MongoDB",
      icon: <SiMongodb />,
      color: "#47A248"
    },

    {
      name: "GitHub",
      icon: <FaGithub />,
      color: "#ffffff"
    },

    {
      name: "Vercel",
      icon: <SiVercel />,
      color: "#ffffff"
    }
  ];

  return (
    <section className="tech-slider">

      <div className="slider-track">

        {[...technologies, ...technologies].map((tech, index) => (

          <div className="tech-item" key={index}>

            <span
              className="tech-icon"
              style={{ color: tech.color }}
            >
              {tech.icon}
            </span>

            <span>
              {tech.name}
            </span>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TechSlider;