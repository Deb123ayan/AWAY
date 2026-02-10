import useEmblaCarousel from 'embla-carousel-react';
import { useRef } from "react";

interface CarouselItem {
    id: string;
    image: string;
    title: string;
}

interface DragCarouselProps {
    items: CarouselItem[];
    title?: string;
    subtitle?: string;
}

export const DragCarousel = ({ items, title, subtitle }: DragCarouselProps) => {
    // using dragFree: true allows users to fling/drag the carousel freely
    const [emblaRef] = useEmblaCarousel({
        loop: true,
        align: "start",
        dragFree: true,
        containScroll: "trimSnaps"
    });

    return (
        <section className="py-24 bg-background overflow-hidden">
            <div className="container-custom mb-12 text-center">
                {title && (
                    <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-4 tracking-wide">
                        {title}
                    </h2>
                )}
                {subtitle && (
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                )}
            </div>

            <div className="w-full overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                <div className="flex gap-8">
                    {items.map((item, idx) => (
                        <div
                            key={`${item.id}-${idx}`}
                            className="flex-shrink-0 relative w-[300px] md:w-[400px] h-[400px] md:h-[500px] rounded-sm overflow-hidden select-none group"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                draggable={false}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                            <div className="absolute bottom-6 left-6">
                                <h3 className="text-white font-bold uppercase text-lg tracking-wider">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
