import { useEffect, useState, useRef } from "react";
import { DollarSign, Zap, Clock, TrendingUp, Building2, Lightbulb } from "lucide-react";

interface BenefitItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  isVisible: boolean;
  delay: number;
}

const BenefitItem = ({ icon, title, description, isVisible, delay }: BenefitItemProps) => {
  return (
    <div
      className={`h-full transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="group h-full flex flex-col items-center text-center p-5 sm:p-6 md:p-8 bg-white rounded-lg sm:rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer border border-transparent hover:border-accent/20">
        <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-3 sm:mb-4 md:mb-5 transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:scale-110 flex-shrink-0">
          {icon}
        </div>
        <h3 className="text-base sm:text-lg md:text-xl font-display font-bold text-foreground mb-2 sm:mb-3 transition-colors duration-300 group-hover:text-accent">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed transition-colors duration-300 group-hover:text-foreground/80 flex-grow">
          {description}
        </p>
      </div>
    </div>
  );
};

const BenefitsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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

  const benefits = [
    {
      icon: <DollarSign size={32} />,
      title: "Unlimited Earning Potential",
      description: "Your income grows with your success. The more properties you close, the more you earn—with no ceiling on your potential.",
    },
    {
      icon: <Zap size={32} />,
      title: "Flexibility and Independence",
      description: "Be your own boss and control your schedule. Work at your own pace while building a career that fits your lifestyle.",
    },
    {
      icon: <Clock size={32} />,
      title: "Full-Time or Part-Time Opportunity",
      description: "Whether you're looking for a complete career change or a side income, real estate adapts to your needs and goals.",
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Career Growth and Advancement",
      description: "Start as an agent and progress to broker, team leader, or investor. The growth opportunities are limitless.",
    },
    {
      icon: <Building2 size={32} />,
      title: "Investment and Wealth Building",
      description: "Gain insider knowledge to build your own property portfolio and create long-term wealth through strategic investments.",
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Skills Development and Personal Growth",
      description: "Master negotiation, communication, and business skills that will benefit you throughout your entire career journey.",
    },
  ];

  return (
    <section
      id="benefits"
      ref={sectionRef}
      className="py-8 sm:py-12 md:py-14"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-3 sm:mb-4">
            Why Join Pro Realtors Academy?
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-body max-w-2xl mx-auto">
            Discover the powerful advantages of a real estate career
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {benefits.map((benefit, index) => (
            <BenefitItem
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              isVisible={isVisible}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
