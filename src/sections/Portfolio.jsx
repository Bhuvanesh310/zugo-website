
import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { videos } from "../data/videos";
import CategoryFilter from "../components/CategoryFilter";
import VideoCard from "../components/VideoCard";
import VideoModal from "../components/VideoModal";

import "../styles/portfolio.css";

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);

  // Generate categories from actual video data
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(videos.map((video) => video.category)),
    ];

    return ["All", ...uniqueCategories];
  }, []);

  // Filter videos
  const filteredVideos = useMemo(() => {
    if (activeCategory === "All") {
      return videos;
    }

    return videos.filter(
      (video) => video.category === activeCategory
    );
  }, [activeCategory]);

  // Videos currently displayed
  const visibleVideos = filteredVideos.slice(0, visibleCount);

  // Open selected video
  const openVideo = useCallback((video) => {
    setSelectedVideo(video);
  }, []);

  // Close video modal
  const closeVideo = useCallback(() => {
    setSelectedVideo(null);
  }, []);

  // Previous / next video navigation
  const navigateVideo = useCallback(
    (direction) => {
      if (!selectedVideo || filteredVideos.length === 0) return;

      const currentIndex = filteredVideos.findIndex(
        (video) => video.id === selectedVideo.id
      );

      if (currentIndex === -1) return;

      const nextIndex =
        (currentIndex + direction + filteredVideos.length) %
        filteredVideos.length;

      setSelectedVideo(filteredVideos[nextIndex]);
    },
    [selectedVideo, filteredVideos]
  );

  // Change category and reset visible videos
  const changeCategory = useCallback((category) => {
    setActiveCategory(category);
    setSelectedVideo(null);
    setVisibleCount(12);
  }, []);

  // Load 12 more videos
  const loadMoreVideos = () => {
    setVisibleCount((prev) => prev + 12);
  };

  return (
    <section className="portfolio" id="work">
      <div className="portfolio__container">

        {/* Portfolio heading */}
        <motion.div
          className="portfolio__heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="portfolio__heading-left">
            <span className="section-label">
              <span className="section-label__dot" />
              SELECTED WORK
            </span>

            <h2>
              WORK THAT
              <br />
              <span>SPEAKS.</span>
            </h2>
          </div>

          <div className="portfolio__heading-right">
            <span className="portfolio__eyebrow">
              OUR CREATIVE UNIVERSE
            </span>

            <p>
              Every project has a story. Explore the brands,
              ideas and creative experiences we've helped bring
              to life.
            </p>

            <span className="portfolio__total">
              {videos.length} PROJECT VIDEOS
            </span>
          </div>
        </motion.div>

        {/* Category filters */}
        <div className="portfolio__filter-wrapper">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={changeCategory}
          />
        </div>

        {/* Result count */}
        <div className="portfolio__results">
          <span>
            SHOWING{" "}
            <strong>{visibleVideos.length}</strong>
            {" "}OF{" "}
            <strong>{filteredVideos.length}</strong>
            {" "}PROJECTS
          </span>

          <span>
            CATEGORY /{" "}
            {activeCategory === "All"
              ? "ALL PROJECTS"
              : activeCategory.replace(/ Videos$/i, "").toUpperCase()}
          </span>
        </div>

        {/* Video gallery */}
        <motion.div
          className="portfolio__grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {visibleVideos.map((video, index) => (
              <VideoCard
                key={video.id}
                video={video}
                index={index}
                onClick={openVideo}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredVideos.length === 0 && (
          <div className="portfolio__empty">
            <h3>No projects found.</h3>
            <p>Try selecting another category.</p>
          </div>
        )}

        {/* Load more button */}
        {visibleCount < filteredVideos.length && (
          <div className="portfolio-load-more">
            <button onClick={loadMoreVideos}>
              LOAD MORE PROJECTS
              <span>
                ({filteredVideos.length - visibleVideos.length} remaining)
              </span>
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          className="portfolio__bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>
              YOUR BRAND COULD BE
              <br />
              <span>NEXT.</span>
            </h3>
          </div>

          <a href="/#contact">
            LET'S CREATE TOGETHER
            <ArrowUpRight size={19} />
          </a>
        </motion.div>
      </div>

      {/* Video modal */}
      <AnimatePresence>
        {selectedVideo && (
          <VideoModal
            video={selectedVideo}
            videos={filteredVideos}
            onClose={closeVideo}
            onNavigate={navigateVideo}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Portfolio;
