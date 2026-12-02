
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import Button from "../components/Button";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background effects */}
      <div className="hero__background">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
      </div>

      <div className="hero__container container">

        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Eyebrow */}
          <motion.div
            className="hero__eyebrow"
            variants={itemVariants}
          >
            <span className="hero__eyebrow-icon">
              <Sparkles size={15} />
            </span>

            <span>
              DIGITAL MARKETING & IT SOLUTION
            </span>

            <span className="hero__status-dot" />
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className="hero__title"
            variants={itemVariants}
          >
            WE MAKE
            <br />

            YOUR BRANDS
            <span className="hero__title-accent">
              {" "}STAND OUT<span className="hero__period">.</span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="hero__description"
            variants={itemVariants}
          >
            Creative ideas. Strategic thinking. Digital experiences.

            <br className="hero__desktop-break" />

            We help brands connect with people and make a lasting impact.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="hero__actions"
            variants={itemVariants}
          >
            <Button>
              Let's Work Together
            </Button>

            <a
              href="#portfolio"
              className="hero__secondary-link"
            >
              Explore Our Work

              <span>
                <ArrowUpRight size={19} />
              </span>
            </a>
          </motion.div>

        </motion.div>

        {/* Right side visual */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="hero__visual-ring hero__visual-ring--outer" />
          <div className="hero__visual-ring hero__visual-ring--inner" />

          <motion.div
            className="hero__visual-core"
            animate={{
              y: [0, -14, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="hero__core-top">Z</span>
            <span className="hero__core-bottom">.</span>
          </motion.div>

          <motion.div
            className="hero__floating-card hero__floating-card--top"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <span className="hero__card-dot" />
            CREATIVE THINKING
          </motion.div>

          <motion.div
            className="hero__floating-card hero__floating-card--bottom"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Sparkles size={15} />
            DIGITAL IMPACT
          </motion.div>
        </motion.div>

        {/* Bottom information */}
        <motion.div
          className="hero__bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="hero__bottom-left">
            <span className="hero__bottom-line" />
            <span>IDEAS INTO IMPACT</span>
          </div>

          <a href="#about" className="hero__scroll">
            SCROLL TO EXPLORE
            <span>
              <ArrowDown size={16} />
            </span>
          </a>

          <span className="hero__bottom-right">
            ZUGO PRIVATE LIMITED
          </span>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
