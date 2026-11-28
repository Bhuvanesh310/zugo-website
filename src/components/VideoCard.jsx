
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";

function VideoCard({ video, index, onClick }) {
  const mediaRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Load video only when its card approaches the viewport
  useEffect(() => {
    const element = mediaRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <motion.article
      className="portfolio-card"
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.035, 0.3),
      }}
      onClick={() => onClick(video)}
    >
      <div className="portfolio-card__media" ref={mediaRef}>
        <video
          src={isVisible ? video.src : undefined}
          preload={isVisible ? "metadata" : "none"}
          muted
          playsInline
          className="portfolio-card__video"
        />

        <div className="portfolio-card__overlay">
          <div className="portfolio-card__play">
            <Play size={22} fill="currentColor" />
          </div>
        </div>

        <span className="portfolio-card__category">
          {video.category.replace(/ Videos$/i, "")}
        </span>

        <ArrowUpRight
          className="portfolio-card__external"
          size={20}
        />
      </div>

      <div className="portfolio-card__info">
        <h3>{video.title}</h3>

        <span>
          PROJECT / {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.article>
  );
}

export default VideoCard;
