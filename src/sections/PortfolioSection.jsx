import { useRef } from "react";
import "./PortfolioSection.css";

function PortfolioSection() {

  const sliderRef = useRef(null);

  const projects = [
    {
      title: "NoahCommerce",
      creator: "Analhy Mirella",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      avatar: "https://i.pravatar.cc/100?img=32"
    },
    {
      title: "VitalBites App",
      creator: "NoahTech Team",
      image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
      avatar: "https://i.pravatar.cc/100?img=12"
    },
    {
      title: "EduTech Platform",
      creator: "Analhy Studio",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      avatar: "https://i.pravatar.cc/100?img=22"
    },
    {
      title: "Cloud Dashboard",
      creator: "Noah Developers",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      avatar: "https://i.pravatar.cc/100?img=15"
    },
    {
      title: "Finance Analytics",
      creator: "Noah Systems",
      image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
      avatar: "https://i.pravatar.cc/100?img=18"
    },
    {
      title: "AI Business Platform",
      creator: "Analhy UX",
      image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29",
      avatar: "https://i.pravatar.cc/100?img=28"
    },
    {
      title: "Modern CRM",
      creator: "Noah Agency",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      avatar: "https://i.pravatar.cc/100?img=45"
    },
    {
      title: "Restaurant Delivery",
      creator: "VitalBites Team",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      avatar: "https://i.pravatar.cc/100?img=52"
    }
  ];

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -400,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 400,
      behavior: "smooth",
    });
  };

  return (
    <section className="portfolio-section">

      <div className="portfolio-viewport">

        <div className="portfolio-header">
          <h2>Proyectos destacados</h2>
          <p>
            Soluciones digitales creadas para transformar negocios
            y experiencias digitales modernas.
          </p>
        </div>

        {/* BOTONES */}
        <div className="portfolio-controls">
          <button className="arrow-btn" onClick={scrollLeft}>‹</button>
          <button className="arrow-btn" onClick={scrollRight}>›</button>
        </div>

        {/* SLIDER */}
        <div className="portfolio-slider" ref={sliderRef}>

          {projects.map((project, index) => (
            <div className="portfolio-card" key={index}>

              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="portfolio-content">
                <h3>{project.title}</h3>

                <div className="portfolio-user">
                  <img src={project.avatar} alt={project.creator} />
                  <span>{project.creator}</span>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default PortfolioSection;