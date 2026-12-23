import { useEffect, useRef, useState } from "react";

// What a project card opens with: a screenshot, or a short clip of the thing
// running. Both reserve their box before they load, so the card never jumps.
//
// A clip starts on its own only when the system has not asked for reduced
// motion, and it always carries a pause button: WCAG 2.2.2 asks for a way to
// stop moving content that starts by itself, runs past five seconds and sits
// alongside other content, which is exactly a looping clip in a card.
const Shot = ({ media }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // autoplay can still be refused (data saver, battery); the poster then stays
    video.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    );
  }, []);

  if (media.type !== "video") {
    return (
      <div className="shot-wrap">
        <img
          className="shot"
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().then(() => setPlaying(true), () => {});
    else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="shot-wrap">
      <video
        ref={ref}
        className="shot"
        src={media.src}
        poster={media.poster}
        width={media.width}
        height={media.height}
        aria-label={media.alt}
        muted
        loop
        playsInline
        preload="metadata"
      />
      <button className="shot-btn" type="button" onClick={toggle}>
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
};

export default Shot;
