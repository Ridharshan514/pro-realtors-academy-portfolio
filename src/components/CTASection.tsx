import { useEffect, useState, useRef } from "react";
import { CheckCircle } from "lucide-react";
import { EnrollmentModal } from "@/components/EnrollmentModal";

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const sectionNode = sectionRef.current;
    if (sectionNode) {
      observer.observe(sectionNode);
    }

    return () => {
      if (sectionNode) {
        observer.unobserve(sectionNode);
      }
    };
  }, []);

  const features = [
    "TVEC Certified Training",
    "Expert Industry Instructors",
    "Flexible Learning Schedule",
    "Career Placement Support",
  ];

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="py-10 sm:py-14 md:py-16 bg-gradient-to-br from-black via-black/95 to-accent/10 relative overflow-hidden border-t border-accent/30"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10 sm:opacity-20">
        <div className="absolute top-10 right-10 w-48 h-48 sm:w-64 sm:h-64 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white/95 mb-4 sm:mb-6 leading-tight">
            Enroll Now & Transform Your Career
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-accent font-body font-light mb-6 sm:mb-8">
            Limited seats — Join our next batch today
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 text-white/95 font-body text-xs sm:text-sm md:text-base"
                style={{
                  animation: isVisible ? `fade-up 0.6s ease-out ${index * 0.1}s backwards` : "none",
                }}
              >
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <button
              onClick={() => setEnrollModalOpen(true)}
              className="bg-accent text-black px-8 py-3 sm:px-10 sm:py-4 md:py-5 rounded-lg font-body font-bold text-base sm:text-lg hover:bg-accent/90 hover:scale-105 transition-all shadow-[0_0_30px_rgba(231,201,111,0.4)] w-full sm:w-auto min-h-[48px]"
            >
              Enroll Now
            </button>
            <a href="#webinar" className="w-full sm:w-auto">
              <button className="bg-white/10 backdrop-blur-sm text-white/95 border-2 border-accent/40 px-8 py-3 sm:px-10 sm:py-4 md:py-5 rounded-lg font-body font-semibold text-base sm:text-lg hover:bg-white/20 hover:border-accent/60 transition-all w-full min-h-[48px]">
                Watch Webinar First
              </button>
            </a>
          </div>

          <p className="text-white/70 font-body text-xs sm:text-sm mt-6 sm:mt-8">
            Next batch starts soon — Don't miss out
          </p>
        </div>
      </div>

      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
    </section>
  );
};

export default CTASection;
