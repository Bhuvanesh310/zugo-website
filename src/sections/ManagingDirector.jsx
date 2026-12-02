
import React from "react";
import { motion } from "framer-motion";
import "../styles/managing-director.css";

const ManagingDirector = () => {
  return (
    <section className="md-section" id="leadership">
      <div className="md-container">

        <motion.div
          className="md-image-wrapper"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/images/bharath-raj.jpg.jpeg"
            alt="C.R. Bharath Raj - Managing Director of ZUGO"
            className="md-image"
          />

          <div className="md-image-caption">
            <span>LEADERSHIP</span>
            <h3>C.R. BHARATH RAJ</h3>
            <p>Managing Director</p>
          </div>
        </motion.div>

        <motion.div
          className="md-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="md-eyebrow">
            THE PERSON BEHIND OUR VISION
          </span>

          <h2>
            Meet Our <span>Managing Director</span>
          </h2>

          <h3>C.R. BHARATH RAJ</h3>

          <p className="md-designation">
            Managing Director — ZUGO Private Limited
          </p>

          <p className="md-description">
            Driven by a passion for digital marketing and business growth,
            Bharath Raj believes in helping businesses build a stronger
            digital presence through effective strategies and meaningful
            results.
          </p>

          <p className="md-description">
            With a strong interest in SEO and data-driven marketing,
            his approach focuses on delivering quality outcomes,
            supporting businesses of every size, and building lasting
            client relationships through teamwork.
          </p>

          <div className="md-stats">
            <div className="md-stat">
              <strong>70+</strong>
              <span>Projects Completed</span>
            </div>
            <div className="md-stat">
              <strong>SEO</strong>
              <span>Digital Growth Focus</span>
            </div>
          </div>

          <div className="md-quote">
            "Our focus is not just gaining customers, but delivering
            quality results that help businesses grow."
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ManagingDirector;
