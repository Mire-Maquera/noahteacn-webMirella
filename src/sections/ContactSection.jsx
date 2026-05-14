import "./ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* IZQUIERDA - FORMULARIO */}
        <div className="contact-form-box">

          <h2>Inicia tu proyecto</h2>
          <p>Cuéntanos tu idea y construyamos algo increíble juntos</p>

          <form className="contact-form">

            <div className="row">
              <input type="text" placeholder="Nombre completo" />
              <input type="email" placeholder="Correo corporativo" />
            </div>

            <label>Interesado en</label>
            <select>
              <option>Aplicación web empresarial</option>
              <option>Plataforma e-commerce</option>
              <option>Desarrollo SaaS</option>
              <option>Consultoría Cloud</option>
            </select>

            <label>Alcance del proyecto</label>
            <textarea placeholder="Describe los requisitos técnicos de tu proyecto..."></textarea>

            <button type="submit">Iniciar asociación</button>

          </form>

        </div>

        {/* DERECHA - INFO */}
        <div className="contact-info-box">

          <h2>Canales directos</h2>

          <div className="info-item">
            <strong>Email:</strong>
            <p>noahtech@gmail.com</p>
          </div>

          <div className="info-item">
            <strong>Teléfono:</strong>
            <p>+51 999 999 999</p>
          </div>

          <div className="info-item">
            <strong>Sede:</strong>
            <p>Lima, Perú</p>
          </div>

          <p className="contact-msg">
            Respuesta rápida en menos de 24h. Estamos listos para ayudarte a construir tu proyecto.
          </p>

        </div>

      </div>

    </section>
  );
}

export default ContactSection;