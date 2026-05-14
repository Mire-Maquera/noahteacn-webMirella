import "./Navbar.css";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      {/* LOGO + REDES */}
      <div className="nav-left">

        <img className="logo-img" src="/icons/logo.png" alt="NoaTech" />

        <div className="socials">

          <a
            href="https://www.instagram.com/noahtech.oficial"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon ig"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.facebook.com/?locale=es_LA"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon fb"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://www.linkedin.com/company/noahtechsolutions/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon in"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://w.app/analhy"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon wa"
          >
            <FaWhatsapp />
          </a>

        </div>

      </div>

      {/* LINKS */}
      <ul className="nav-links">
        <li><a href="#inicio">Inicio</a></li>
        <li>Servicios</li>
        <li>Proyectos</li>
        <li>Estandar</li>
        <li>Contacto</li>
      </ul>

      {/* BOTÓN */}
      <button
  className="nav-button"
  onClick={() =>
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth"
    })
  }
>
  Solicitar proyecto
</button>

    </nav>
  );
}

export default Navbar;