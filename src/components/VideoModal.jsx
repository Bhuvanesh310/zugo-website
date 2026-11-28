
import { useEffect, useRef } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Volume2,
} from "lucide-react";

function VideoModal({
  video,
  videos,
  onClose,
  onNavigate,
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!video) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        onNavigate(1);
      }

      if (event.key === "ArrowLeft") {
        onNavigate(-1);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [video, onClose, onNavigate]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();

      const playPromise = videoRef.current.play();

      if (playPromise) {
        playPromise.catch(() => {
          // Playback can require a user click in some browsers.
        });
      }
    }
  }, [video]);

  if (!video) return null;

  return (
    <div
      className="video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="video-modal__container">

        <div className="video-modal__header">
          <div>
            <span className="video-modal__label">
              ZUGO / OUR WORK
            </span>

            <h2>{video.title}</h2>

            <span className="video-modal__category">
              {video.category.replace(/ Videos$/i, "")}
            </span>
          </div>

          <button
            className="video-modal__close"
            onClick={onClose}
            aria-label="Close video"
          >
            <X size={25} />
          </button>
        </div>

        <div className="video-modal__player">

          <video
            ref={videoRef}
            key={video.id}
            src={video.src}
            controls
            autoPlay
            playsInline
            preload="metadata"
          >
            Your browser does not support video playback.
          </video>

        </div>

        <div className="video-modal__footer">
          <span>
            <Volume2 size={16} />
            VIDEO SHOWCASE
          </span>

          <div className="video-modal__navigation">
            <button
              onClick={() => onNavigate(-1)}
              aria-label="Previous video"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => onNavigate(1)}
              aria-label="Next video"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default VideoModal;
