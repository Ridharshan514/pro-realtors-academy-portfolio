import { Button } from "@/components/ui/button";
import heroPoster from "@/assets/hero-poster.jpg?w=1280&format=webp&quality=80";

const VideoHero = () => {
  return (
    <section className="relative min-h-[60vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Hero Background (uses optimized poster placeholder in portfolio build; production renders MP4 video) */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroPoster}
          alt="Pro Realtors Academy training hero background"
          className="w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-16 sm:pt-0 pb-16 sm:pb-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-4 sm:mb-6 animate-fade-up leading-tight">
          Government Approved Real Estate Course in Sri Lanka
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-accent font-body font-light animate-fade-up mb-8 sm:mb-12" style={{ animationDelay: "0.2s" }}>
          TVEC Registered | Professional Real Estate Training
        </p>
        
        {/* CTAs */}
        <div className="flex justify-center items-center animate-fade-up mb-8 sm:mb-0" style={{ animationDelay: "0.4s" }}>
          <Button asChild className="bg-accent text-accent-foreground px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-body font-semibold text-base sm:text-lg hover:bg-accent/90 hover:scale-105 transition-all shadow-gold w-full sm:w-auto min-h-[48px]">
          <a 
            href="https://wa.me/94712012707?text=Hi,%20how%20can%20I%20join%20the%20Introduction%20Webinar?"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >

              Join Our Intro Webinar
          </a>
          </Button>
        </div>
      </div>

      {/* Elegant Organic Curve with Black & Gold Blend */}
      <div className="absolute bottom-0 left-0 right-0 z-10 h-40 sm:h-48 -mb-1">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Black to gold gradient for main curve */}
            <linearGradient id="blackGoldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.95" />
              <stop offset="20%" stopColor="#1A1A1A" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#C9A961" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#E7C96F" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.95" />
            </linearGradient>
            
            {/* Shimmer effect gradient */}
            <linearGradient id="goldShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E7C96F" stopOpacity="0">
                <animate attributeName="offset" values="-0.5;1.5" dur="3.5s" repeatCount="indefinite" />
              </stop>
              <stop offset="50%" stopColor="#FFD700" stopOpacity="0.7">
                <animate attributeName="offset" values="0;2" dur="3.5s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" stopColor="#E7C96F" stopOpacity="0">
                <animate attributeName="offset" values="0.5;2.5" dur="3.5s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
            
            {/* Vertical gradient for dimension */}
            <linearGradient id="verticalGoldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E7C96F" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#C9A961" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          
          {/* Thick variable-width curved shape - black to gold gradient */}
          <path
            d="M0 200V80C120 60 240 50 360 55C480 60 600 75 720 85C840 95 960 100 1080 95C1200 90 1320 75 1380 67.5L1440 60V200H0Z"
            fill="url(#blackGoldGradient)"
            className="animate-[gentle-flow_5s_ease-in-out_infinite]"
          />
          
          {/* Gold accent layer with softer curve */}
          <path
            d="M0 200V100C120 80 240 70 360 75C480 80 600 95 720 105C840 115 960 120 1080 115C1200 110 1320 95 1380 87.5L1440 80V200H0Z"
            fill="url(#verticalGoldGradient)"
            className="animate-[gentle-flow_6s_ease-in-out_infinite_reverse]"
          />
          
          {/* White section below - seamless blend */}
          <path
            d="M0 200V120C120 100 240 90 360 95C480 100 600 115 720 125C840 135 960 140 1080 135C1200 130 1320 115 1380 107.5L1440 100V200H0Z"
            fill="white"
          />
          
          {/* Animated shimmer highlight on top edge */}
          <path
            d="M0 80C120 60 240 50 360 55C480 60 600 75 720 85C840 95 960 100 1080 95C1200 90 1320 75 1380 67.5L1440 60"
            stroke="url(#goldShimmer)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Subtle gold accent line */}
          <path
            d="M0 75C120 55 240 45 360 50C480 55 600 70 720 80C840 90 960 95 1080 90C1200 85 1320 70 1380 62.5L1440 55"
            stroke="#E7C96F"
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            className="animate-[gentle-flow_7s_ease-in-out_infinite]"
          />
        </svg>
      </div>
    </section>
  );
};

export default VideoHero;
