
import { motion } from "framer-motion";
import {
  Palette,
  Share2,
  Video,
  Globe,
  TrendingUp,
  Camera,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";

import "../styles/services.css";

const services = [
  {
    number: "01",
    title: "Brand Identity",
    description:
      "Build a memorable brand with powerful visuals, creative direction and a consistent identity.",
    tags: ["Logo Design", "Branding", "Visual Identity"],
    icon: Palette,
  },
  {
    number: "02",
    title: "Social Media Marketing",
    description:
      "Grow your online presence with engaging content, smart strategies and meaningful connections.",
    tags: ["Social Media", "Content Strategy", "Campaigns"],
    icon: Share2,
  },
  {
    number: "03",
    title: "Video Production",
    description:
      "Bring your brand story to life through engaging promotional videos and creative storytelling.",
    tags: ["Reels", "Promotional Videos", "Editing"],
    icon: Video,
  },
  {
    number: "04",
    title: "Web Design & APP Development",
    description:
      "Create modern, responsive digital experiences that turn visitors into customers.",
    tags: ["Website Design", "APP Development", "UI/UX"],
    icon: Globe,
  },
  {
    number: "05",
    title: "Digital Marketing",
    description:
      "Reach the right audience through data-driven marketing and focused digital campaigns.",
    tags: ["Digital Campaigns", "Lead Generation", "Growth"],
    icon: TrendingUp,
  },
  {
    number: "06",
    title: "Creative Photography",
    description:
      "Capture products, people and moments with visuals that make your brand stand out.",
    tags: ["Product Shoots", "Brand Photography", "Creative"],
    icon: Camera,
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Services() {
  return (
    <section className="services" id="services">
      <div className="services__container">

        {/* Heading */}

        <div className="services__heading">

          <motion.div
            className="services__heading-left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">
              <span className="section-label__dot" />
              WHAT WE DO
            </span>

            <h2>
              IDEAS TO
              <br />
              <span>EXECUTION.</span>
            </h2>
          </motion.div>

          <motion.div
            className="services__heading-right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="services__heading-caption">
              OUR EXPERTISE
            </span>

            <p>
              We combine strategy, creativity and technology
              to build experiences that help brands move forward.
            </p>

            <a href="#contact" className="services__heading-link">
              DISCUSS YOUR PROJECT
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

        </div>

        {/* Services grid */}

        <motion.div
          className="services__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          transition={{
            staggerChildren: 0.12,
          }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                variants={cardVariants}
              >
                <div className="service-card__top">

                  <span className="service-card__number">
                    / {service.number}
                  </span>

                  <div className="service-card__icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>

                </div>

                <div className="service-card__content">

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                </div>

                <div className="service-card__bottom">

                  <div className="service-card__tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="service-card__arrow"
                    aria-label={`Discuss ${service.title}`}
                  >
                    <MoveUpRight size={20} />
                  </a>

                </div>

                <div className="service-card__glow" />

              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}

        <motion.div
          className="services__bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="services__bottom-label">
              HAVE SOMETHING IN MIND?
            </span>

            <h3>
              LET'S MAKE IT
              <span> HAPPEN.</span>
            </h3>
          </div>

          <a href="#contact" className="services__bottom-button">
            Start a Project
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Services;
