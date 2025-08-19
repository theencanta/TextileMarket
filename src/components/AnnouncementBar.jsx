import React, { useState, useEffect } from 'react';
import slides from './slides';
import './AnnouncementBar.css';

const AnnouncementBar = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => setCurrent((current - 1 + slides.length) % slides.length);
  const handleNext = () => setCurrent((current + 1) % slides.length);

  const slide = slides[current];

  return (
    <div className="announcement-bar">
      <button
        className="announcement-button prev"
        onClick={handlePrev}
        aria-label="Previous announcement"
      >
        ‹
      </button>
      <div className="announcement-content">
        {slide.link ? (
          <a href={slide.link}>{slide.content}</a>
        ) : (
          <span>{slide.content}</span>
        )}
      </div>
      <button
        className="announcement-button next"
        onClick={handleNext}
        aria-label="Next announcement"
      >
        ›
      </button>
    </div>
  );
};

export default AnnouncementBar;
