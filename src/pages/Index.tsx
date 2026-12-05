import { useState } from "react";
import useChristmasEffects from "@/hooks/useChristmasEffects";
import StickyNav from "@/components/StickyNav";
import VideoHero from "@/components/VideoHero";
import WebinarSection from "@/components/WebinarSection";
import AccreditationSection from "@/components/AccreditationSection";
import StatsSection from "@/components/StatsSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import MinimalFooter from "@/components/MinimalFooter";
import SectionDivider from "@/components/SectionDivider";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { SEO } from "@/components/SEO";
import { organizationSchema, courseSchema, localBusinessSchema } from "@/utils/structuredData";
import AsFeaturedIn from "@/components/AsFeaturedIn";

const Index = () => {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  useChristmasEffects();

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, courseSchema, localBusinessSchema]
  };

  return (
    <div className="min-h-screen bg-background relative">
      <SEO 
        title="Real Estate Course Sri Lanka"
        description="TVEC-approved real estate training in Sri Lanka. Join our 2-month online course in Sinhala or English and build your property career."
        canonical="/"
        keywords="real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, TVEC approved real estate course, real estate training Sri Lanka, real estate certification, property agent course Sri Lanka"
        structuredData={combinedSchema}
      />
      <StickyNav />
      
      {/* Hero Section */}
      <div className="relative">
        <VideoHero />
        {/* Smooth transition to webinar */}
        <div className="absolute bottom-0 left-0 right-0 h-8 sm:h-12 bg-gradient-to-b from-transparent to-white pointer-events-none" />
      </div>

      {/* Webinar Section with smooth entry */}
      <div className="relative bg-white">
        <WebinarSection />
        {/* Curved transition to Accreditation */}
        <div className="relative -mb-1">
          <SectionDivider variant="curve" fromColor="white" toColor="hsl(var(--secondary))" />
        </div>
      </div>

      {/* Accreditation Section */}
      <div className="relative">
        <AccreditationSection />
        {/* Wave transition to Stats */}
        <div className="relative -mb-1">
          <SectionDivider variant="wave" fromColor="hsl(var(--secondary))" toColor="white" />
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative bg-white">
        <StatsSection />
        {/* Diagonal transition to Benefits */}
        <div className="relative -mb-1">
          <SectionDivider variant="curve" direction="bottom" fromColor="white" toColor="hsl(var(--secondary))" />
        </div>
      </div>

      {/* Benefits Section */}
      <div className="relative">
        <BenefitsSection />
        {/* Wave transition to Testimonials */}
        <div className="relative -mb-1">
          <SectionDivider variant="wave" fromColor="hsl(var(--secondary))" toColor="hsl(var(--background))" />
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="relative bg-background">
        <TestimonialsSection />
        {/* Gradient transition to As Featured In (dark section) */}
        <div className="relative h-8 sm:h-12 bg-gradient-to-b from-transparent to-black" />
      </div>

      {/* As Featured In Section */}
      <AsFeaturedIn />

      {/* CTA Section */}
      <CTASection />
      
      {/* Footer */}
      <MinimalFooter onEnrollClick={() => setEnrollModalOpen(true)} />

      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
      <FloatingCallButton />
    </div>
  );
};

export default Index;
