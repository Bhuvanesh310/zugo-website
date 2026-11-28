import "../styles/portfolio-page.css";
import { motion } from "framer-motion";
import Portfolio from "../sections/Portfolio";
import Footer from "../sections/Footer";

function PortfolioPage() {
  return (
    <div className="portfolio-page">
      <motion.div
        className="portfolio-page__intro"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span>THE ZUGO CREATIVE UNIVERSE</span>

        <h1>
          OUR WORK<span>.</span>
        </h1>

        <p>
          38 brands. 100 creative stories.
          Explore the ideas, visuals and experiences
          we've brought to life.
        </p>
      </motion.div>

      <Portfolio />

      <Footer />
    </div>
  );
}

export default PortfolioPage;
