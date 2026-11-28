
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
  Palette,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";

import "../styles/about.css";

const pillars = [
  {
    number: "01",
    title: "Strategy",
    description:
      "Thoughtful planning and clear direction that help brands communicate with purpose.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Creativity",
    description:
      "Fresh ideas and engaging content designed to make brands memorable.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Digital",
    description:
      "Digital experiences that connect brands with people across platforms.",
    icon: MonitorSmartphone,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function About() {
  return (
    <section className="about" id="about">
      <div className="about__container">

        {/* Section heading */}

        <motion.div
          className="about__top"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <span className="section-label">
              <span className="section-label__dot" />
              ABOUT ZUGO
            </span>
          </motion.div>

          <motion.div
            className="about__intro-label"
            variants={itemVariants}
          >
            <Sparkles size={16} />
            <span>CREATIVITY MEETS PURPOSE</span>
          </motion.div>
        </motion.div>

        {/* Main introduction */}

        <div className="about__main">

          <motion.div
            className="about__headline"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2>
              WE TURN
              <br />
              IDEAS INTO
              <br />
              <span>IMPACT.</span>
            </h2>
          </motion.div>

          <motion.div
            className="about__visual"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="about__visual-orbit about__visual-orbit--one" />
            <div className="about__visual-orbit about__visual-orbit--two" />

            <motion.div
              className="about__visual-card"
              animate={{
                y: [0, -12, 0],
                rotate: [-5, -2, -5],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="about__visual-letter">Z</span>
              <span className="about__visual-dot">.</span>

              <div className="about__visual-caption">
                IDEAS INTO IMPACT
              </div>
            </motion.div>

            <div className="about__visual-tag">
              <Sparkles size={15} />
              <span>THINK DIFFERENTLY</span>
            </div>
          </motion.div>

        </div>

        {/* Description */}

        <div className="about__description-grid">

          <div className="about__description-label">
            <span className="about__description-line" />
            <span>WHO WE ARE</span>
          </div>

          <div className="about__description-content">
            <p className="about__description-main">
              We believe every brand deserves to stand out.
              At Zugo, we bring together creative thinking,
              strategic ideas and digital experiences to
              help businesses connect with their audiences.
            </p>

            <p className="about__description-secondary">
              From building a strong brand presence to creating
              engaging digital content, our focus is on turning
              meaningful ideas into experiences people remember.
            </p>

            <a href="#contact" className="about__cta">
              Let's create something meaningful
              <span>
                <ArrowUpRight size={19} />
              </span>
            </a>
          </div>

        </div>

        {/* Creative pillars */}

        <motion.div
          className="about__pillars"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                className="about__pillar"
                key={pillar.number}
                variants={itemVariants}
              >
                <div className="about__pillar-top">
                  <span>{pillar.number}</span>

                  <div className="about__pillar-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{pillar.title}</h3>

                <p>{pillar.description}</p>

                <div className="about__pillar-line" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default About;
