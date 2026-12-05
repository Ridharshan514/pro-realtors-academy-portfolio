import primeLogo from "@/assets/prime-logo.png";

const CollaborationSection = () => {
  return (
    <section className="py-6 md:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Heading */}
          <h3 className="text-lg sm:text-xl md:text-2xl font-display font-semibold text-muted-foreground mb-4 md:mb-6 animate-fade-up">
            In Partnership With
          </h3>
          
          {/* Prime Group Logo */}
          <div className="mb-2 md:mb-4 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <img 
              src={primeLogo} 
              alt="Prime Group Sri Lanka" 
              className="mx-auto w-24 sm:w-32 md:w-40 lg:w-48 h-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
          
          {/* Partnership Description */}
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-body animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Proudly partnered with Prime Group Sri Lanka
          </p>
        </div>
      </div>
    </section>
  );
};

export default CollaborationSection;
