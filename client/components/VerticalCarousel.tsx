import { useEffect, useRef, useState } from "react";

interface CarouselItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface VerticalCarouselProps {
  items: CarouselItem[];
}

export const VerticalCarousel = ({ items }: VerticalCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const { top, height } = containerRef.current.getBoundingClientRect();
      // Calculate how far we've scrolled into the container
      // 'top' becomes negative as we scroll down
      const scrollDist = -top;
      const totalScrollableHeight = height - window.innerHeight;

      if (totalScrollableHeight <= 0) return;

      // Calculate progress from 0 to 1
      const progress = Math.max(0, Math.min(1, scrollDist / totalScrollableHeight));

      // Map progress to item index
      // We want to distribute the index evenly across the scroll range
      const index = Math.min(
        Math.floor(progress * items.length),
        items.length - 1
      );

      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [items.length]);

  return (
    <section
      ref={containerRef}
      className="relative bg-background"
      style={{ height: `${items.length * 80}vh` }} // dynamic height for scroll space
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Images Section - Full Screen */}
        <div className="absolute inset-0 w-full h-full">
          {items.map((item, idx) => (
            <div key={item.id} className="absolute inset-0 w-full h-full">
              <img
                src={item.image}
                alt={item.title}
                className={`w-full h-full object-cover transition-opacity duration-700 ease-in-out ${idx === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
              />
              <div className={`absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent transition-opacity duration-700 ${idx === activeIndex ? "opacity-100" : "opacity-0"
                }`} />
            </div>
          ))}
        </div>

        {/* Content Section - Overlaid */}
        <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="max-w-xl">
            <span className="text-accent font-semibold text-sm mb-4 block tracking-wider">
              ✦ EXPLORE THE JOURNEY
            </span>

            {/* Carousel Content */}
            <div className="relative h-48 md:h-64">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out flex flex-col justify-center ${idx === activeIndex
                      ? "opacity-100 translate-y-0"
                      : idx < activeIndex
                        ? "opacity-0 -translate-y-12"
                        : "opacity-0 translate-y-12"
                    }`}
                >
                  <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 text-white drop-shadow-sm">
                    {item.title}
                  </h2>
                  <p className="text-lg md:text-2xl text-white/90 leading-relaxed drop-shadow-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Simple Indicators */}
            <div className="flex gap-2 mt-12">
              {items.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${idx === activeIndex
                      ? "w-12 bg-accent"
                      : "w-4 bg-white/30"
                    }`}
                />
              ))}
            </div>

            {/* Scroll instruction */}
            <div className="absolute bottom-12 left-4 md:left-8 text-xs text-white/70 animate-pulse flex items-center gap-2">
              <div className="w-px h-8 bg-white/50"></div>
              {activeIndex === items.length - 1 ? "Keep scrolling" : "Scroll to explore"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
