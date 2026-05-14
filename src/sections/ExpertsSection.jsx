import "./ExpertsSection.css";
import { FaCode } from "react-icons/fa";

function ExpertsSection() {
  const experts = [
    {
      name: "Ana Torres",
      role: "Frontend Developer",
      specialty: "React & UI/UX",
      img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
    },
    {
      name: "Carlos Méndez",
      role: "Backend Engineer",
      specialty: "Node.js & APIs",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
    },
    {
      name: "Lucía Ramos",
      role: "Cloud Architect",
      specialty: "AWS & DevOps",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
    },
    {
      name: "Pedro Salas",
      role: "Full Stack Dev",
      specialty: "MERN Stack",
      img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167"
    }
  ];

  return (
    <section className="experts-section">

      <div className="experts-container">

        <h2>Nuestros expertos</h2>
        <p>Profesionales que construyen soluciones modernas</p>

        <div className="experts-grid">

          {experts.map((e, i) => (
            <div className="expert-card" key={i}>

              <div className="expert-img">
                <img src={e.img} alt={e.name} />
              </div>

              <div className="expert-content">

                <h3>{e.name}</h3>

                <span className="expert-role">{e.role}</span>

                <div className="divider"></div>

                <div className="expert-specialty">
                  <FaCode className="icon" />
                  <span>{e.specialty}</span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ExpertsSection;