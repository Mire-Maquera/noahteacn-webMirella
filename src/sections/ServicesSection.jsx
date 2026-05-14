import "./ServicesSection.css";

import {
  Monitor,
  ShoppingBag,
  Cloud
} from "lucide-react";

function ServicesSection() {
  

  const services = [

    {
      icon: <Monitor size={42} />,

      title: "Diseño Web Personalizado",

      description:
        "Creamos interfaces modernas enfocadas en conversión, experiencia de usuario y navegación fluida.",

      points: [
        "Diseño adaptativo",
        "Prototipos interactivos"
      ]
    },

    {
      icon: <ShoppingBag size={42} />,

      title: "Soluciones E-commerce",

      description:
        "Desarrollamos plataformas escalables integradas con pagos y análisis en tiempo real.",

      points: [
        "Pasarelas de pago",
        "Analítica en tiempo real"
      ]
    },

    {
      icon: <Cloud size={42} />,

      title: "Arquitectura Cloud",

      description:
        "Construimos sistemas modernos preparados para escalar con máximo rendimiento.",

      points: [
        "APIs modernas",
        "Alta disponibilidad"
      ]
    }

  ];

  return (

    <section className="services-section">

  <div className="services-container">

      <div className="services-header">

        <h2>
          Cómo te ayudamos
        </h2>

        <p>
          Arquitecturamos soluciones digitales que resuelven desafíos empresariales
          mediante diseño, ingeniería y tecnología escalable.
        </p>

      </div>

      <div className="services-grid">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>
              {service.title}
            </h3>

            <p>
              {service.description}
            </p>

            <ul>

              {service.points.map((point, i) => (

                <li key={i}>
                  ✓ {point}
                </li>

              ))}

            </ul>

          </div>

        ))}

      </div>
    </div>

    </section>

  );
}

export default ServicesSection;