import tvecLogo from "@/assets/tvec-logo-clean.png";

const AccreditationSection = () => {

  return (
    <section
      id="accreditation"
      className="py-6 sm:py-12 md:py-16 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Golden Orbs - Enhanced */}
        <div className="absolute top-20 left-[10%] w-96 h-96 rounded-full bg-accent/25 blur-3xl 
                        animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-20 right-[15%] w-[400px] h-[400px] rounded-full bg-accent/20 blur-3xl 
                        animate-[float_10s_ease-in-out_infinite_2s]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] 
                        rounded-full bg-accent/15 blur-3xl animate-[float_12s_ease-in-out_infinite_4s]"></div>
        
        {/* Animated Rings - Enhanced */}
        <div className="absolute top-16 left-12 w-56 h-56 rounded-full border-2 border-accent/40 
                        animate-[spin_25s_linear_infinite]">
          <div className="absolute inset-4 rounded-full border-2 border-accent/30 
                          animate-[spin_20s_linear_infinite_reverse]"></div>
          <div className="absolute inset-8 rounded-full border border-accent/20 
                          animate-[spin_15s_linear_infinite]"></div>
        </div>
        
        <div className="absolute bottom-24 right-16 w-64 h-64 rounded-full border-2 border-accent/35 
                        animate-[spin_30s_linear_infinite_reverse]">
          <div className="absolute inset-6 rounded-full border-2 border-accent/25 
                          animate-[spin_25s_linear_infinite]"></div>
        </div>
        
        {/* Flowing Lines - Enhanced */}
        <div className="absolute top-1/4 left-0 right-0 h-0.5 overflow-hidden">
          <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-accent/60 to-transparent 
                          animate-[slide-right_8s_ease-in-out_infinite]"></div>
        </div>
        <div className="absolute top-3/4 left-0 right-0 h-0.5 overflow-hidden">
          <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-accent/60 to-transparent 
                          animate-[slide-left_10s_ease-in-out_infinite_2s]"></div>
        </div>
        
        {/* Floating Particles - Enhanced */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-accent/70 animate-[float_6s_ease-in-out_infinite]"
            style={{
              left: `${10 + (i * 7)}%`,
              top: `${15 + (i * 5)}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${6 + (i % 4)}s`
            }}
          ></div>
        ))}
        
        {/* Corner Accents - Enhanced */}
        <div className="absolute top-0 left-0 w-40 h-40 border-l-2 border-t-2 border-accent/50 
                        animate-[fade-in_2s_ease-out]"></div>
        <div className="absolute top-0 right-0 w-40 h-40 border-r-2 border-t-2 border-accent/50 
                        animate-[fade-in_2s_ease-out_0.5s_both]"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 border-l-2 border-b-2 border-accent/50 
                        animate-[fade-in_2s_ease-out_1s_both]"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 border-r-2 border-b-2 border-accent/50 
                        animate-[fade-in_2s_ease-out_1.5s_both]"></div>
        
        {/* Gradient Overlay - Enhanced */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-accent/10"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* TVEC Logo */}
          <div className="mb-6 sm:mb-10 md:mb-12 flex justify-center animate-fade-in">
            <div className="relative w-32 h-32 sm:w-48 sm:h-48 md:w-56 md:h-56 bg-white rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-elegant p-4 sm:p-6 md:p-8 
                            transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_50px_-10px_rgba(var(--accent)/0.3)]">
              <img 
                src={tvecLogo} 
                alt="TVEC - Tertiary and Vocational Education Commission" 
                className="w-full h-full object-contain"
              />
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 
                              hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>

          {/* Registration Number */}
          <div className="mb-6 sm:mb-8 animate-fade-in">
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground">
              Registration Number - P01/1253
            </p>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-4 sm:mb-8 
                         animate-[fade-in_0.8s_ease-out_0.2s_both] leading-tight">
            Sri Lanka's Only Registered Real Estate Course
            <br />
            <span className="relative inline-block mt-2">
              Government Approved & TVEC Certified
              {/* Underline accent */}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r 
                               from-transparent via-accent to-transparent animate-[fade-in_1s_ease-out_0.8s_both]"></span>
            </span>
          </h2>

          {/* Animated Registration Number - Smooth Wipe Reveal */}
          <div className="relative py-6">
            <p 
              className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-accent animate-tvec-text-reveal"
              style={{ 
                clipPath: "inset(0 100% 0 0)"
              }}
            >
              TVEC Registered Training Institution - P01/1253
            </p>
          </div>

          <div className="mt-8 h-1 w-32 bg-accent mx-auto animate-[fade-in_1s_ease-out_1.2s_both]"></div>
        </div>
      </div>
    </section>
  );
};

export default AccreditationSection;
