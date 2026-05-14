import { motion } from "framer-motion";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* LEFT */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h1>
            Transformamos ideas en{" "}
            <span className="highlight">
              soluciones digitales inteligentes
            </span>
          </h1>

          <p>
            Desarrollo web moderno, interfaces impactantes
            y experiencias digitales impulsadas con tecnología.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Ver proyectos</button>
            <button className="secondary-btn">Contáctanos</button>
          </div>

        </motion.div>

        {/* RIGHT (IMAGEN SIMPLE) */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
        >

          <motion.img
  className="hero-img"
  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
  alt="programador"
  animate={{ y: [0, -15, 0] }}
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  }}
/>

        </motion.div>

      </div>

    </section>

  );
}

export default HeroSection;