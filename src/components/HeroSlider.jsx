import React, { useState, useEffect, useRef } from 'react';
import '../../Style/hero-slider.css';

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressIntervalRef = useRef(null);

  // Slide data - you can fetch this from Contentstack later
  const slides = [
    {
      title: "The world's best digital experiences start here",
      description: "",
      buttonText: "Product overview",
      buttonLink: "/platform"
    },
    {
      title: "Unlock your future",
      description: "Seamlessly integrate intelligent agents, AI-powered automation and advanced workflows, all in one platform",
      buttonText: "Agent OS",
      buttonLink: "/platforms/ai"
    },
    {
      title: "Welcome to the Context Economy",
      description: "One-size-fits-all digital experiences are over. Adapting to customers in the moment is critical.",
      buttonText: "Join us",
      buttonLink: "/blog/announcements/welcome-to-the-context-economy"
    },
    {
      title: "Modernize your CMS",
      description: "Create experiences faster across more channels with an easy-to-use, future-ready platform",
      buttonText: "Explore the platform",
      buttonLink: "/platforms/headless-cms"
    }
  ];

  const SLIDE_DURATION = 5000; // 5 seconds per slide
  const PROGRESS_INTERVAL = 50; // Update progress every 50ms

  // Auto-play functionality
  useEffect(() => {
    if (!isPaused) {
      // Start slide timer
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setProgress(0);
      }, SLIDE_DURATION);

      // Start progress animation
      progressIntervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + (100 / (SLIDE_DURATION / PROGRESS_INTERVAL));
        });
      }, PROGRESS_INTERVAL);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPaused, slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  // Calculate stroke offset for circular progress
  const circumference = 2 * Math.PI * 19; // radius = 19
  const strokeOffset = circumference - (progress / 100) * circumference;

  return (
    <section className="hero-slider">
      <div className="slider-container">
        <div className="slides-wrapper">
          <div 
            className="slides-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div 
                key={index}
                className="slide"
                role="group"
                aria-roledescription="slide"
              >
                <div className="slide-content">
                  <h2 className="slide-title">{slide.title}</h2>
                  {slide.description && (
                    <p className="slide-description">{slide.description}</p>
                  )}
                  <a href={slide.buttonLink} className="slide-button">
                    {slide.buttonText}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="pagination-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="slider-controls">
          {/* Pause/Play Button with Progress */}
          <button 
            className="pause-button" 
            onClick={togglePause}
            aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          >
            <div className="progress-ring">
              <svg viewBox="0 0 40 40" width="100%" height="100%">
                <g transform="rotate(-90 20 20)">
                  {/* Background circle */}
                  <circle
                    cx="20"
                    cy="20"
                    r="19"
                    strokeWidth="2"
                    className="progress-bg"
                    fill="none"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="20"
                    cy="20"
                    r="19"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                    className="progress-circle"
                    strokeDashoffset={strokeOffset}
                  />
                </g>
              </svg>
              <div className="pause-icon">
                {isPaused ? (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path fill="currentColor" d="M8 5v14l11-7z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                )}
              </div>
            </div>
          </button>

          {/* Previous Button */}
          <button 
            className="nav-button prev-button"
            onClick={prevSlide}
            aria-label="Previous Slide"
          >
            <svg viewBox="0 0 16 16" fill="none">
              <path fill="currentColor" d="m10.65 14.667 1.183-1.184L6.35 8l5.483-5.483-1.183-1.184L3.983 8l6.667 6.667Z" />
            </svg>
          </button>

          {/* Next Button */}
          <button 
            className="nav-button next-button"
            onClick={nextSlide}
            aria-label="Next Slide"
          >
            <svg viewBox="0 0 16 16" fill="none" className="rotate-180">
              <path fill="currentColor" d="m10.65 14.667 1.183-1.184L6.35 8l5.483-5.483-1.183-1.184L3.983 8l6.667 6.667Z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSlider;

