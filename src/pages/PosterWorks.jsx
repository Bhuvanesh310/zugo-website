
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../sections/Footer";
import "../styles/poster-works.css";


const posters = [
  { name: "School Admissions", image: "/posters/img%20(1).jpeg", category: "Education" },
  { name: "Bright Beginnings", image: "/posters/img%20(2).jpeg", category: "Education" },
  { name: "Excellence Starts Here", image: "/posters/img%20(3).jpeg", category: "Education" },
  { name: "Gupta Sweets", image: "/posters/img%20(4).jpeg", category: "Food" },
  { name: "Gupta Diwali", image: "/posters/img%20(5).jpeg", category: "Food" },
  { name: "Gupta Poster 1", image: "/posters/img%20(6).jpeg", category: "Food" },
  { name: "Gupta Poster 2", image: "/posters/img%20(7).jpeg", category: "Food" },
  { name: "Gupta Poster 3", image: "/posters/img%20(8).jpeg", category: "Food" },
  { name: "Gupta Poster 4", image: "/posters/img%20(9).jpeg", category: "Food" },
  { name: "Rose Milk", image: "/posters/img%20(10).jpeg", category: "Food" },
  { name: "Poster 11", image: "/posters/img%20(11).jpeg", category: "Food" },
  { name: "Poster 12", image: "/posters/img%20(12).jpeg", category: "Food" },
  { name: "Poster 13", image: "/posters/img%20(13).jpeg", category: "Food" },
  { name: "Poster 14", image: "/posters/img%20(14).jpeg", category: "Food" },
  { name: "Poster 15", image: "/posters/img%20(15).jpeg", category: "Food" },
  { name: "Poster 16", image: "/posters/img%20(16).jpeg", category: "Food" },
  { name: "Poster 17", image: "/posters/img%20(17).jpeg", category: "Food" },
  { name: "Poster 18", image: "/posters/img%20(18).jpeg", category: "Food" },
  { name: "Poster 19", image: "/posters/img%20(19).jpeg", category: "Food" },
];


const categories = ["All", "Education", "Food"];

function PosterWorks() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPoster, setSelectedPoster] = useState(null);

  const filteredPosters =
    activeCategory === "All"
      ? posters
      : posters.filter(
          (poster) => poster.category === activeCategory
        );

  return (
    <div className="poster-page">
      <section className="poster-hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="poster-eyebrow">
            THE ZUGO CREATIVE UNIVERSE
          </span>

          <h1>
            POSTER <span>WORKS.</span>
          </h1>

          <p>
            Creative visuals designed to capture attention,
            communicate ideas and make brands stand out.
          </p>
        </motion.div>
      </section>

      <section className="poster-gallery">
        <div className="poster-gallery__header">
          <div>
            <span>OUR CREATIVE COLLECTION</span>
            <h2>Visual Stories.</h2>
          </div>

          <div className="poster-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="poster-grid">
          <AnimatePresence mode="popLayout">
            {filteredPosters.map((poster) => (
              <motion.button
                layout
                key={poster.image}
                className="poster-card"
                onClick={() => setSelectedPoster(poster)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
              >
                <img src={poster.image} alt={poster.name} />
                <div className="poster-card__info">
                  <span>{poster.category}</span>
                  <h3>{poster.name}</h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {selectedPoster && (
          <motion.div
            className="poster-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPoster(null)}
          >
            <button
              className="poster-lightbox__close"
              onClick={() => setSelectedPoster(null)}
              aria-label="Close poster preview"
            >
              ×
            </button>

            <img
              src={selectedPoster.image}
              alt={selectedPoster.name}
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default PosterWorks;
