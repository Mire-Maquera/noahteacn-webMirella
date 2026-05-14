import "./BenefitsSection.css";

function BenefitsSection() {

  const standards = [
    {
      title: "Rendimiento",
      desc: "Optimización de velocidad y eficiencia en todo el sistema.",
      icon: "/icons/rendimiento.png"
    },
    {
      title: "Seguridad",
      desc: "Protección de datos y arquitectura segura a nivel backend.",
      icon: "/icons/seguridad.png"
    },
    {
      title: "Estrategia",
      desc: "Diseño de soluciones alineadas a objetivos de negocio.",
      icon: "/icons/estrategia.png"
    },
    {
      title: "Soporte",
      desc: "Mantenimiento y asistencia técnica continua del sistema.",
      icon: "/icons/soporte.png"
    }
  ];

  return (
    <section className="benefits-section">

      <div className="benefits-container">

        <div className="benefits-header">
          <h2>Estándar NoaTech</h2>
          <p>Principios de calidad aplicados en cada solución tecnológica</p>
        </div>

        <div className="benefits-grid">

          {standards.map((item, index) => (
            <div className="benefit-card" key={index}>

              <div className="icon-box">
                <img src={item.icon} alt={item.title} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default BenefitsSection;