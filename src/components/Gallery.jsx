import { useState } from "react";

export default function Gallery({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const currentImage = images[currentIndex];

  return (
    <div className="gallery">
      <button
        type="button"
        className="slider-btn prev_bird"
        onClick={handlePrev}
        aria-label="Poprzednie zdjęcie"
      >
        &lt;
      </button>

      <img
        src={currentImage.src}
        alt={currentImage.alt}
        className="bird bird_base"
      />

      <button
        type="button"
        className="slider-btn next_bird"
        onClick={handleNext}
        aria-label="Następne zdjęcie"
      >
        &gt;
      </button>
    </div>
  );
}