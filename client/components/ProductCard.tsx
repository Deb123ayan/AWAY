import { ShoppingCart, Star } from "lucide-react";
import { useRef } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  video?: string;
  badge?: string;
  highlight?: boolean;
}

export const ProductCard = ({
  name,
  price,
  rating,
  reviews,
  image,
  video,
  badge,
  highlight = false,
}: ProductCardProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => { }); // catch autoplay policy blocks
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group cursor-pointer transition-all duration-500 ease-out ${highlight
          ? "transform scale-105 border-accent shadow-2xl shadow-accent/30"
          : "hover:scale-105 hover:shadow-2xl hover:border-accent/50 border-transparent"
        } rounded-2xl border bg-card overflow-hidden h-full flex flex-col`}
    >
      {/* Media Container */}
      <div className="relative overflow-hidden bg-muted aspect-square md:aspect-[4/5]">
        {badge && (
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider z-20 shadow-lg">
            {badge}
          </div>
        )}

        {/* Image (visible by default, hidden on hover if video exists) */}
        <img
          src={image}
          alt={name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${video ? "group-hover:opacity-0" : "group-hover:scale-110"}`}
        />

        {/* Video (hidden by default, visible on hover) */}
        {video && (
          <video
            ref={videoRef}
            src={video}
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Content Container with Padding */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold leading-tight group-hover:text-accent transition-colors line-clamp-2">
            {name}
          </h3>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-0.5">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(rating)
                      ? "fill-accent text-accent"
                      : "fill-muted text-muted-foreground"
                    }`}
                />
              ))}
          </div>
          <span className="text-sm text-muted-foreground font-medium">({reviews} reviews)</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">
            ₹{price.toLocaleString()}
          </div>
          <button className="p-3 bg-accent text-accent-foreground rounded-xl transition-all duration-300 hover:scale-110 shadow-lg shadow-accent/20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
