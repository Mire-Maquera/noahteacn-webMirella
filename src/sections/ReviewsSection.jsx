import "./ReviewsSection.css";
import { FaStar } from "react-icons/fa";
import { useRef } from "react";

function ReviewsSection() {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current.scrollBy({
      left: dir === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  const reviews = [
    {
      name: "Donald Jackman",
      initials: "DJ",
      color: "#ef4444",
      rating: 5,
      text: "Excelente servicio, el equipo de NoahTech entregó un producto moderno y rápido.",
      date: "12 Mar 2026",
    },
    {
      name: "Ana Torres",
      initials: "AT",
      color: "#3b82f6",
      rating: 5,
      text: "Muy buena experiencia, diseño profesional y soporte rápido.",
      date: "05 Feb 2026",
    },
    {
      name: "Carlos Méndez",
      initials: "CM",
      color: "#10b981",
      rating: 4,
      text: "Buen trabajo, interfaz limpia y moderna.",
      date: "20 Ene 2026",
    },
    {
      name: "Lucía Ramos",
      initials: "LR",
      color: "#a855f7",
      rating: 5,
      text: "Increíble diseño, muy moderno y profesional.",
      date: "02 Abr 2026",
    },
    {
      name: "Pedro Salas",
      initials: "PS",
      color: "#f59e0b",
      rating: 5,
      text: "Superó totalmente mis expectativas.",
      date: "10 Mar 2026",
    },
  ];

  return (
    <section className="reviews-section">

      <div className="reviews-container">

        <h2>Reseñas de clientes</h2>
        <p>Opiniones reales sobre nuestra experiencia y calidad de trabajo.</p>

        {/* FLECHAS */}
        <div className="reviews-arrows">
          <button className="arrow-btn" onClick={() => scroll("left")}>←</button>
          <button className="arrow-btn" onClick={() => scroll("right")}>→</button>
        </div>

        {/* SLIDER */}
        <div className="reviews-slider" ref={sliderRef}>

          {reviews.map((r, index) => (
            <div className="review-card" key={index}>

              <div className="review-user">
                <div
                  className="avatar"
                  style={{ backgroundColor: r.color }}
                >
                  {r.initials}
                </div>

                <div>
                  <h3>{r.name}</h3>

                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        color={i < r.rating ? "#facc15" : "#374151"}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="review-text">{r.text}</p>
              <span className="review-date">{r.date}</span>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ReviewsSection;