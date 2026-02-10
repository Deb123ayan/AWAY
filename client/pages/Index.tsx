import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ProductCard";
import { InfoStrip } from "@/components/InfoStrip";
import { VerticalCarousel } from "@/components/VerticalCarousel";
import { DragCarousel } from "@/components/DragCarousel";
import { ArrowRight, Shield, Zap, Wind, Mountain, Compass, PlayCircle, Umbrella, ArrowUpFromLine, Sun, CloudRain, Droplets, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export default function Index() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
      videoRef.current.play().catch(error => {
        console.error("Video play failed:", error);
      });
    }
  }, []);

  const carouselItems = [
    {
      id: "1",
      title: "Designed for the Journey Ahead.",
      description: "Premium roof boxes for the discerning traveler",
      image: "/caraousel/1.jpeg",
    },
    {
      id: "2",
      title: "Space That Adapts.",
      description: "Engineered to transform, designed to impress",
      image: "/caraousel/2.jpeg",
    },
    {
      id: "3",
      title: "Pack More. Travel Smarter.",
      description: "Generous capacity meets sleek aerodynamics",
      image: "/caraousel/3.jpeg",
    },
    {
      id: "4",
      title: "Elevate Every Drive.",
      description: "Explore Collection >",
      image: "/caraousel/4.jpeg",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Background Image */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-32">
        {/* Background Image */}
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=900&fit=crop"
          >
            <source src="/background/background_1.mp4" type="video/mp4" />
          </video>
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50"></div>
        </div>

        <div className="container-custom z-10 text-center text-white space-y-8">
          <div className="inline-block">
            <span className="text-accent font-semibold text-sm">
              ✦ BUILT FOR THE WILD
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter max-w-5xl mx-auto leading-tight">
            Go <span className="text-accent">Further</span>
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Premium roof boxes engineered for adventurers. Carry more. Go anywhere. Live further.
          </p>
          <div className="flex gap-6 justify-center pt-12 flex-wrap">
            <Link to="/products" className="btn-secondary flex items-center gap-2 group">
              Shop Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#features" className="btn-outline flex items-center gap-2 bg-white/10 hover:bg-white/20 border-white text-white">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Moving Info Strip */}
      <InfoStrip text="CROSSBARS >> ROOFTOP" />

      {/* Travel Style Section */}
      <section className="py-24 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-6 tracking-wide">
              Made for the way you travel and move
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              Premium roofboxes and accessories built to withstand any adventure. Engineered for durability, designed for life on the road.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="mb-6 relative w-24 h-24 flex items-center justify-center rounded-full bg-accent/5 group-hover:bg-accent/10 transition-colors duration-500">
                <Sun className="absolute top-4 right-4 w-6 h-6 text-accent opacity-80" />
                <Umbrella className="w-12 h-12 text-foreground group-hover:scale-110 transition-transform duration-500 stroke-[1.5]" />
                <Droplets className="absolute bottom-4 left-6 w-5 h-5 text-blue-400 opacity-80" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/80 group-hover:text-accent transition-colors">Totally Weather Proof</h3>
            </div>

            <div className="flex flex-col items-center group cursor-pointer">
              <div className="mb-6 relative w-24 h-24 flex items-center justify-center rounded-full bg-accent/5 group-hover:bg-accent/10 transition-colors duration-500">
                <Wind className="w-14 h-14 text-foreground group-hover:scale-110 transition-transform duration-500 stroke-[1.5] group-hover:-translate-x-1" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/80 group-hover:text-accent transition-colors">Aerodynamic Design</h3>
            </div>

            <div className="flex flex-col items-center group cursor-pointer">
              <div className="mb-6 relative w-24 h-24 flex items-center justify-center rounded-full bg-accent/5 group-hover:bg-accent/10 transition-colors duration-500">
                <div className="relative">
                  <ArrowUpFromLine className="w-12 h-12 text-foreground group-hover:scale-110 transition-transform duration-500 stroke-[1.5]" />
                  <ArrowUp className="w-6 h-6 text-accent absolute top-0 -right-2 opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500" />
                </div>
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/80 group-hover:text-accent transition-colors">Heavy Duty Struts</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-28 md:py-40 bg-card/50">
        <div className="container-custom">
          <div className="text-center mb-20">
            <span className="text-accent font-semibold text-sm">
              ✦ ENGINEERED DIFFERENTLY
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-6">
              Why Choose AWAY
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Built for those who refuse to compromise. Every feature serves a purpose.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Military Grade",
                description: "Aerospace-grade materials that endure extreme conditions",
              },
              {
                icon: Wind,
                title: "Aerodynamic",
                description: "Designed to cut through air with minimal drag and noise",
              },
              {
                icon: Zap,
                title: "Lightweight",
                description: "Maximum capacity without compromising fuel efficiency",
              },
              {
                icon: Compass,
                title: "All-Terrain Ready",
                description: "Built for rocky trails, coastal roads, and everything between",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-border bg-background hover:border-accent/50 transition-all duration-300 group hover:bg-card"
              >
                <feature.icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-28 md:py-40 relative overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20"
          >
            <source src="/background/background_2.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/20"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center mb-20">
            <span className="text-accent font-semibold text-sm">
              ✦ PREMIUM COLLECTION
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-6">
              Legendary Cargo
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Handpicked designs for every adventure. From weekend escapes to cross-continent expeditions.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            <ProductCard
              id="1"
              name="Summit Series Box"
              price={159999}
              rating={5}
              reviews={234}
              badge="Bestseller"
              image="/products/product-1.png"
              video="/cards/card1.mp4"
            />
            <ProductCard
              id="2"
              name="Odyssey Pro Box"
              price={189999}
              rating={5}
              reviews={156}
              image="/products/product-2.png"
              video="/cards/card_2.mp4"
            />
            <ProductCard
              id="3"
              name="Explorer Lite Box"
              price={109999}
              rating={5}
              reviews={89}
              badge="New"
              image="/products/product-3.png"
              video="/cards/card3.mp4"
            />
            <ProductCard
              id="4"
              name="Trailblazer Compact"
              price={74999}
              rating={4}
              reviews={67}
              image="/products/product-4.png"
              video="/cards/card4.mp4"
            />
          </div>
        </div>
      </section>

      {/* Adventure Stories Section */}
      <section className="py-28 md:py-40 bg-card/50">
        <div className="container-custom">
          <div className="text-center mb-20">
            <span className="text-accent font-semibold text-sm">
              ✦ REAL ADVENTURES
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-6">
              Adventure Stories
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
                title: "Coast to Coast",
                description: "From Pacific shores to mountain peaks. See how the Summit Series Box made a cross-country journey possible.",
              },
              {
                image: "https://images.unsplash.com/photo-1533239701902-8f1355db633f?w=600&h=400&fit=crop",
                title: "Off-Road Expedition",
                description: "Rough terrain tested. Extreme conditions approved. Odyssey Pro delivers on the toughest trails.",
              },
            ].map((story, idx) => (
              <div
                key={idx}
                className="group overflow-hidden rounded-xl border border-border hover:border-accent/50 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
                </div>
                <div className="p-6 bg-background">
                  <h3 className="text-xl font-bold mb-2">{story.title}</h3>
                  <p className="text-muted-foreground mb-4">{story.description}</p>
                  <a href="#" className="text-accent font-semibold flex items-center gap-2 group/link">
                    Read Story <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Specs Section */}
      <section className="py-28 md:py-40">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-semibold text-sm">
                ✦ PERFORMANCE METRICS
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-8">
                Built to <span className="text-accent">Perform</span>
              </h2>
              <ul className="space-y-6">
                {[
                  "Holds up to 450 lbs with precision weight distribution",
                  "Aerodynamic design reduces fuel consumption by up to 3%",
                  "Works across 95% of vehicle roof types",
                  "Temperature rated: -40°F to 158°F (-40°C to 70°C)",
                  "Quick-mount system: 15 minutes from box to road",
                  "Lifetime structural warranty on materials",
                ].map((spec, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-foreground">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden border border-border">
              <img
                src="/features/perform-1.png"
                alt="Product detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vertical Carousel */}
      <VerticalCarousel items={carouselItems} />

      {/* Newsletter Section */}
      <section className="py-28 md:py-40 bg-card border-t border-border">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Never Miss an Adventure
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg">
            Get exclusive deals, adventure tips, and early access to new gear. No spam, just pure adventure fuel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="btn-secondary whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <DragCarousel
        title="Adventures with Away"
        subtitle="Explore moments captured by our community of travelers around the world."
        items={[
          { id: '5', image: '/products/product-1.png', title: 'Summit Series' },
          { id: '6', image: '/products/product-2.png', title: 'Odyssey Pro' },
          { id: '7', image: '/products/product-3.png', title: 'Explorer Lite' },
          { id: '8', image: '/products/product-4.png', title: 'Trailblazer' },
          { id: '9', image: '/features/perform-1.png', title: 'Built to Perform' },
          { id: '10', image: '/features/perform-2.png', title: 'Aerodynamic' },
          { id: '11', image: '/products/product-1.png', title: 'Alpine Crossing' },
          { id: '12', image: '/products/product-2.png', title: 'Desert Trek' },
          { id: '13', image: '/products/product-3.png', title: 'Nordic Winter' },
          { id: '14', image: '/products/product-4.png', title: 'Coastal Drive' },
          { id: '15', image: '/features/perform-1.png', title: 'Highland Escape' },
          { id: '16', image: '/features/perform-2.png', title: 'Urban Explorer' },
        ]}
      />

      <Footer />
    </div>
  );
}
