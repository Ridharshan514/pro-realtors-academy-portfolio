import { useEffect, useState, useRef } from "react";
import { Users, Globe, BookOpen, Clock, Home } from "lucide-react";

interface StatItemProps {
  icon: React.ReactNode;
  number: number;
  label: string;
  isVisible: boolean;
}

  const StatItem = ({ icon, number, label, isVisible }: StatItemProps) => {
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 50;
    const increment = (number - 1) / steps;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setCount(number);
        clearInterval(timer);
      } else {
        setCount(Math.floor(1 + increment * currentStep));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, number]);

  return (
    <div className="text-center">
      <div className="flex justify-center mb-3 sm:mb-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent">
          {icon}
        </div>
      </div>
      <div className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-1 sm:mb-2">
        <span aria-label={`${number}+ ${label}`}>{count}+</span>
        {/* Hidden text for SEO crawlers to read correct numbers */}
        <span className="sr-only">{number}+ {label}</span>
      </div>
      <div className="text-sm sm:text-base text-muted-foreground font-body">
        {label}
      </div>
    </div>
  );
};

const StatsSection = () => {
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

  const stats = [
    {
      icon: <Users size={28} />,
      number: 2500,
      label: "Successful Students",
    },
    {
      icon: <Globe size={28} />,
      number: 22,
      label: "Completed Batches",
    },
    {
      icon: <Home size={28} />,
      number: 3000,
      label: "Properties",
    },
    {
      icon: <BookOpen size={28} />,
      number: 10,
      label: "Course Modules",
    },
    {
      icon: <Clock size={28} />,
      number: 90,
      label: "Hours of Training",
    },
  ];

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-6 sm:py-12 md:py-14"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop layout: 5 columns */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              icon={stat.icon}
              number={stat.number}
              label={stat.label}
              isVisible={isVisible}
            />
          ))}
        </div>
        
        {/* Tablet layout: 3 columns */}
        <div className="hidden sm:grid lg:hidden sm:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              icon={stat.icon}
              number={stat.number}
              label={stat.label}
              isVisible={isVisible}
            />
          ))}
        </div>
        
        {/* Mobile layout: Custom grid with clock icon centered */}
        <div className="grid sm:hidden grid-cols-2 gap-4">
          {/* First 4 stats in 2x2 grid */}
          {stats.slice(0, 4).map((stat, index) => (
            <StatItem
              key={index}
              icon={stat.icon}
              number={stat.number}
              label={stat.label}
              isVisible={isVisible}
            />
          ))}
          
          {/* Hours of Training - centered below */}
          <div className="col-span-2 flex justify-center mt-2">
            <StatItem
              icon={stats[4].icon}
              number={stats[4].number}
              label={stats[4].label}
              isVisible={isVisible}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
