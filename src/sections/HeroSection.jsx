import { motion } from "framer-motion";
import "./HeroSection.css";

function HeroSection() {

  return (
   
    <section className="hero">
   <section id="inicio"></section>
      <div className="hero-container">
        <section id="inicio"></section>

        <motion.div
          className="hero-left"

          initial={{ opacity: 0, x: -100 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 1 }}
        >

          <h1>
            Transformamos ideas en soluciones digitales inteligentes
          </h1>

          <p>
            Desarrollo web moderno, interfaces impactantes
            y experiencias digitales impulsadas con tecnología.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Ver proyectos
            </button>

            <button className="secondary-btn">
              Contáctanos
            </button>

          </div>

        </motion.div>

        <motion.div
          className="hero-right"

          initial={{ opacity: 0, x: 100 }}

          animate={{
            opacity: 1,
            x: 0
          }}

          transition={{
            duration: 1.2
          }}
        >

          <motion.img
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"

            alt="programador"

            animate={{
              y: [0, -15, 0]
            }}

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