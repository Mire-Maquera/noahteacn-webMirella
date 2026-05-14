import "./ProblemSection.css";

import {
  TimerReset,
  ShieldAlert,
  Users,
  TrendingDown
} from "lucide-react";

import { useEffect, useState } from "react";

function ProblemSection() {

  const fullText =
    "Tu negocio pierde oportunidades cuando los clientes no encuentran una experiencia digital moderna.";

  const [text, setText] = useState("");

  useEffect(() => {

    let index = 0;

    const interval = setInterval(() => {

      setText(fullText.slice(0, index));

      index++;

      if (index > fullText.length) {
        clearInterval(interval);
      }

    }, 40);

    return () => clearInterval(interval);

  }, []);

  const problems = [

    {
      icon: <Users size={38} />,
      title: "Clientes desconectados",

      text:
        "Las experiencias digitales pobres generan desconfianza y abandono."
    },

    {
      icon: <TrendingDown size={38} />,
      title: "Menos oportunidades",

      text:
        "La falta de innovación limita el crecimiento de tu negocio."
    },

    {
      icon: <TimerReset size={38} />,
      title: "Procesos lentos",

      text:
        "Las tareas manuales afectan productividad y eficiencia."
    },

    {
      icon: <ShieldAlert size={38} />,
      title: "Tecnología obsoleta",

      text:
        "La presencia digital influye directamente en la confianza."
    }

  ];

  return (

    <section className="problem-section">

      <div className="problem-container">

        <div className="problem-grid">

          {problems.map((item, index) => (

            <div className="problem-card" key={index}>

              <div className="problem-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

            </div>

          ))}

        </div>

        <div className="problem-content">

          <h2>
            {text}
            <span className="cursor">|</span>
          </h2>

          <p>
            Procesos lentos, herramientas desactualizadas y experiencias
            poco intuitivas afectan directamente la percepción y crecimiento
            de una empresa en el entorno digital actual.
          </p>

          <button>
            Moderniza tu presencia digital
          </button>

        </div>

      </div>

    </section>

  );
}

export default ProblemSection;