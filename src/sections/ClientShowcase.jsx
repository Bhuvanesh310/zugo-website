
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { clients } from "../data/clients";
import "../styles/clients.css";

function ClientLogo({ client }) {
  return (
    <div className="client-logo">
      <img
        src={client.src}
        alt={client.name}
        loading="lazy"
      />
    </div>
  );
}

function LogoTrack({ items, reverse = false, rowNumber }) {
  const shouldReduceMotion = useReducedMotion();

  // Duplicate logos to create a continuous marquee
  const repeatedItems = [...items, ...items];

  return (
    <div className="clients__track-wrapper">
      <motion.div
        className={`clients__track ${
          reverse ? "clients__track--reverse" : ""
        }`}
        animate={
          shouldReduceMotion
            ? { x: 0 }
            : {
                x: reverse
                  ? ["-50%", "0%"]
                  : ["0%", "-50%"],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 35 + rowNumber * 3,
                ease: "linear",
                repeat: Infinity,
              }
        }
      >
        {repeatedItems.map((client, index) => (
          <ClientLogo
            key={`${rowNumber}-${client.src}-${index}`}
            client={client}
          />
        ))}
      </motion.div>
    </div>
  );
}

function ClientShowcase() {
  if (!clients.length) return null;

  // Distribute all client logos across four rows
  const rows = [0, 1, 2, 3].map((rowIndex) =>
    clients.filter((_, index) => index % 4 === rowIndex)
  );

  return (
    <section className="clients" id="clients">
      <div className="container">

        {/* Section heading */}

        <div className="clients__heading">
          <div>
            <span className="section-label">
              <span className="section-label__dot" />
              OUR CLIENTS
            </span>

            <h2 className="clients__title">
              TRUSTED BY
              <br />
              <span>AMBITIOUS BRANDS.</span>
            </h2>
          </div>

          <p className="clients__description">
            Every brand has a story. We help bring those stories
            to life through creativity, strategy and digital
            experiences.
          </p>
        </div>

        {/* Four-row animated logo marquee */}

        <div className="clients__marquee">

          {rows.map((rowItems, index) => (
            <LogoTrack
              key={index}
              items={rowItems}
              rowNumber={index + 1}
              reverse={index % 2 !== 0}
            />
          ))}

        </div>

        {/* Bottom information */}

        <div className="clients__bottom">
          <div className="clients__count">
            <span className="clients__count-number">
              {clients.length.toString().padStart(2, "0")}
            </span>

            <span className="clients__count-label">
              BRANDS IN OUR NETWORK
            </span>
          </div>

          <a href="#contact" className="clients__link">
            Become our next client
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default ClientShowcase;
