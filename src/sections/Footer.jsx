import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowUp,
  Globe,
  MessageCircle,
  Mail
} from "lucide-react";

import "../styles/footer.css";

const footerLinks = {
  Explore: [
    { name: "Home", href: "/#home" },
    { name: "About", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Our Work", href: "/work" },
  ],
  Services: [
    { name: "Branding", href: "/#services" },
    { name: "Digital Marketing", href: "/#services" },
    { name: "Creative Production", href: "/#services" },
    { name: "Web Experiences", href: "/#services" },
  ],
};

const socialLinks = [
  {
    name: "Website",
    icon: Globe,
    href: "#",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "#",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:hello@zugo.in",
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer" id="contact">

      {/* Main CTA */}
      <div className="footer__container">

        <motion.div
          className="footer__cta"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="footer__eyebrow">
            HAVE A BIG IDEA?
          </span>

          <h2>
            LET'S MAKE
            <br />
            SOMETHING
            <br />
            <span>MATTER.</span>
          </h2>

          <a
            href="mailto:hello@zugo.in"
            className="footer__cta-button"
          >
            START A PROJECT
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        {/* Footer divider */}
        <div className="footer__divider" />

        {/* Footer content */}
        <div className="footer__main">

          {/* Brand */}
          <div className="footer__brand">
            <a href="/#home" className="footer__logo">
              ZUGO<span>.</span>
            </a>

            <p>
              Creative ideas. Strategic thinking.
              Digital experiences.
            </p>

            <div className="footer__socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div className="footer__column" key={title}>
              <h3>{title}</h3>

              {links.map((link) => (
                <a key={link.name} href={link.href}>
                  {link.name}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          ))}

          {/* Contact */}
          <div className="footer__column footer__contact">
            <h3>Get in touch</h3>

            <a href="mailto:hello@zugo.in">
              hello@zugo.in
            </a>

            <span>Let's build something great together.</span>

            <a
              href="mailto:hello@zugo.in"
              className="footer__contact-link"
            >
              CONTACT US
              <ArrowUpRight size={15} />
            </a>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">

          <span>
            © {currentYear} ZUGO. ALL RIGHTS RESERVED.
          </span>

          <span className="footer__made">
            DESIGNED TO MAKE AN IMPACT.
            <span> ● </span>
          </span>

          <button
            className="footer__top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            BACK TO TOP
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
