import { useEffect, useState } from 'react';

export default function PortfolioAmbientVideo() {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [darkTone, setDarkTone] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setMotionAllowed(!query.matches);
    updateMotion();
    query.addEventListener('change', updateMotion);

    const markedSections = document.querySelectorAll('[data-video-tone="dark"]');
    const visibleSections = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      });
      setDarkTone(visibleSections.size > 0);
    }, { threshold: 0.08 });
    markedSections.forEach((section) => observer.observe(section));

    return () => {
      query.removeEventListener('change', updateMotion);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={`workwall__ambient-video${darkTone ? ' is-dark' : ''}`} aria-hidden="true">
      {motionAllowed && !videoFailed && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/hero/enjoy-the-silence-poster.jpg"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
        >
          <source src="/hero/enjoy-the-silence-bg.mp4" type="video/mp4" />
        </video>
      )}
      <span className="workwall__ambient-video-scrim" />
    </div>
  );
}
