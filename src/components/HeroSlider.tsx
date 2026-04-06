/* 
  HeroSlider Component
  Full-width image slider with overlay text and navigation
*/

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

/* Import hero images */
import heroCathedral from "@/assets/hero-cathedral.jpg";
import heroBishops from "@/assets/hero-bishops.jpg";
import heroCommunity from "@/assets/hero-community.jpg";

/* Slide data with images and content */
const slides = [
  {
    id: 1,
    image: heroCathedral,
    title: "Welcome to Governance, Justice and Peace Directorate",
    subtitle: "Serving the Church and Nation with Faith and Dedication",
    cta: { text: "Learn More", href: "/about" },
  },
  {
    id: 2,
    image: heroBishops,
    title: "United in Faith, Service, and Leadership",
    subtitle: "The Catholic Bishops of Ghana working together for spiritual and social transformation",
    cta: { text: "Meet Our Bishops", href: "/about#team" },
  },
  {
    id: 3,
    image: heroCommunity,
    title: "Making a Difference in Communities",
    subtitle: "Through education, healthcare, and social outreach programs across Ghana",
    cta: { text: "Our Projects", href: "/projects" },
  },
];

const HeroSlider = () => {
  /* Current slide index state */
  const [currentSlide, setCurrentSlide] = useState(0);
  /* Pause auto-slide on hover */
  const [isPaused, setIsPaused] = useState(false);

  /* Navigate to next slide */
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  /* Navigate to previous slide */
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  /* Go to specific slide */
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  /* Auto-advance slides every 6 seconds */
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section 
      className="relative h-[600px] md:h-[700px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          
          {/* Dark Overlay */}
          <div className="hero-overlay" />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="container text-center text-white px-4">
              <h2 
                className={`font-heading text-3xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-4xl mx-auto leading-tight transition-all duration-700 ${
                  index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                {slide.title}
              </h2>
              <p 
                className={`text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto text-white/90 transition-all duration-700 ${
                  index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "400ms" }}
              >
                {slide.subtitle}
              </p>
              <div
                className={`transition-all duration-700 ${
                  index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "600ms" }}
              >
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-button px-8 py-6 text-lg"
                >
                  <Link to={slide.cta.href}>{slide.cta.text}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide 
                ? "bg-white w-8" 
                : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
