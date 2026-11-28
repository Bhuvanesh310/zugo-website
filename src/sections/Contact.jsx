
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  MapPin,
  Send,
  Phone,
} from "lucide-react";

import "../styles/contact.css";

// Custom Facebook icon
function FacebookIcon() {
  return (
    <span className="facebook-icon" aria-hidden="true">
      f
    </span>
  );
}

// Custom Instagram icon
function InstagramIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

// Contact information
const CONTACT_EMAIL = "zugopvtnetwork@gmail.com";
const WHATSAPP_NUMBER = "919944656006";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/zugopvt/?hl=en",
    icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595225026831",
    icon: FacebookIcon,
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: MessageCircle,
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Email enquiry submission
  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `New website enquiry from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__container">

        {/* Heading */}

        <motion.div
          className="contact__heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">
            <span className="section-label__dot" />
            LET'S CONNECT
          </span>

          <h2>
            HAVE A PROJECT?
            <br />
            <span>LET'S TALK.</span>
          </h2>

          <p>
            Great things start with a conversation.
            Tell us what you're planning, and let's
            create something meaningful together.
          </p>
        </motion.div>

        {/* Contact content */}

        <div className="contact__layout">

          {/* Contact information */}

          <motion.div
            className="contact__information"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact__eyebrow">
              GET IN TOUCH
            </span>

            <h3>
              Let's turn your
              <br />
              <span>ideas into impact.</span>
            </h3>

            <p>
              Whether you need a new brand identity,
              creative content or a complete digital
              marketing strategy, we're ready to listen.
            </p>

            {/* Contact details */}

            <div className="contact__details">

              {/* Email */}

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="contact__detail"
              >
                <span className="contact__detail-icon">
                  <Mail size={21} />
                </span>

                <span>
                  <small>EMAIL US</small>
                  <strong>{CONTACT_EMAIL}</strong>
                </span>

                <ArrowUpRight size={18} />
              </a>

              {/* WhatsApp */}

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__detail"
              >
                <span className="contact__detail-icon">
                  <MessageCircle size={21} />
                </span>

                <span>
                  <small>WHATSAPP</small>
                  <strong>9944656006</strong>
                </span>

                <ArrowUpRight size={18} />
              </a>

              {/* Phone numbers */}

              <div className="contact__detail">
                <span className="contact__detail-icon">
                  <Phone size={21} />
                </span>

                <span>
                  <small>PHONE</small>

                  <strong className="contact__phone-numbers">
                    <a href="tel:+919944656006">
                      9944656006
                    </a>

                    <a href="tel:+919944616006">
                      9944616006
                    </a>
                  </strong>
                </span>
              </div>

              {/* Location */}

              <div className="contact__detail">
                <span className="contact__detail-icon">
                  <MapPin size={21} />
                </span>

                <span>
                  <small>LOCATION</small>

                  <strong>
                    11(5) P.N ROAD 4 TH STREET
                    TIRUPUR 641-602
                  </strong>
                </span>
              </div>

            </div>

            {/* Social media links */}

            <div className="contact-socials">

              <span className="contact-socials__label">
                FOLLOW OUR CREATIVE JOURNEY
              </span>

              <div className="contact-socials__links">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                    >
                      <Icon size={19} />

                      <span>{social.name}</span>

                      <ArrowUpRight size={14} />
                    </a>
                  );
                })}
              </div>

            </div>

            <div className="contact__note">
              <span className="contact__note-dot" />
              READY TO CREATE SOMETHING GREAT?
            </div>

          </motion.div>

          {/* Enquiry form */}

          <motion.div
            className="contact__form-wrapper"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact__form-heading">
              <span>01 / START A PROJECT</span>
              <h3>Tell us about it.</h3>
            </div>

            <form
              className="contact__form"
              onSubmit={handleSubmit}
            >

              <div className="contact__field">
                <label htmlFor="contact-name">
                  YOUR NAME *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email">
                  EMAIL ADDRESS *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-service">
                  WHAT DO YOU NEED?
                </label>

                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="">Select a service</option>

                  <option value="Brand Identity">
                    Brand Identity
                  </option>

                  <option value="Social Media Marketing">
                    Social Media Marketing
                  </option>

                  <option value="Video Production">
                    Video Production
                  </option>

                  <option value="Web Design & Development">
                    Web Design & Development
                  </option>

                  <option value="Digital Marketing">
                    Digital Marketing
                  </option>

                  <option value="Creative Photography">
                    Creative Photography
                  </option>

                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message">
                  YOUR MESSAGE *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact__submit"
              >
                SEND MESSAGE
                <Send size={18} />
              </button>

              <span className="contact__form-note">
                Your enquiry will open in your default
                email application.
              </span>

            </form>
          </motion.div>

        </div>

        {/* Bottom message */}

        <div className="contact__bottom">
          <span>YOUR NEXT BIG IDEA STARTS HERE.</span>

          <span>
            LET'S BUILD IT TOGETHER.
            <ArrowUpRight size={16} />
          </span>
        </div>

      </div>
    </section>
  );
}

export default Contact;
