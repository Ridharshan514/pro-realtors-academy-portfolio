import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { Target, Eye, Handshake, Award, Users, TrendingUp } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { SEO } from "@/components/SEO";
import { organizationSchema, generateBreadcrumbSchema } from "@/utils/structuredData";
import asirNawazImg from "@/assets/asir-nawaz.jpg";
import dinethSilvaImg from "@/assets/dineth-silva.jpg";
import charithaPereraImg from "@/assets/charitha-perera.jpg";
import teamImg from "@/assets/team.jpg";

const AboutUs = () => {
  const [isHeadlineVisible, setIsHeadlineVisible] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsHeadlineVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (headlineRef.current) {
      observer.observe(headlineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const team = [
    {
      name: "Asir Nawaz",
      role: "Chief Executive Officer / Director of Pro Realtors / Pro Realtors Academy",
      image: asirNawazImg,
      bio: "Leading real estate professional with extensive experience in property development and training excellence",
    },
  ];

  const milestones = [
    { year: "2019", event: "TVEC Accreditation Received" },
    { year: "2020", event: "500+ Students Trained" },
    { year: "2022", event: "Partnership with Leading Agencies" },
    { year: "2023", event: "Expanded Training Programs" },
    { year: "2024", event: "1000+ Successful Graduates" },
  ];

  const partners = [
    "Leading Real Estate Agencies",
    "Property Development Companies",
    "Financial Institutions",
    "Legal & Advisory Firms",
    "Technology Partners",
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.prorealtorsacademy.com/" },
    { name: "About Us", url: "https://www.prorealtorsacademy.com/about" }
  ]);

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, breadcrumbSchema]
  };

  return (
    <div className="min-h-screen">
      <SEO 
        title="About Pro Realtors Academy"
        description="Meet Pro Realtors Academy, a TVEC-approved real estate training academy in Sri Lanka with 2500+ successful students and 22+ completed batches."
        canonical="/about"
        keywords="real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, real estate training academy Sri Lanka, real estate school Sri Lanka"
        structuredData={combinedSchema}
      />
      <StickyNav />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-8 sm:mb-12 animate-fade-in">
              About Sri Lanka's Only Registered Real Estate Course
            </h1>
            <div 
              ref={headlineRef}
              className={`transition-all duration-1000 ${
                isHeadlineVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-accent leading-tight px-4 sm:px-6 mb-4">
                Government Approved Real Estate Education in Sri Lanka
              </p>
              <div className="w-24 h-1 bg-accent mx-auto mt-6"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story Section */}
      <section className="py-8 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-4 md:mb-8 text-center">
              Our Story - Pioneering Real Estate Education in Sri Lanka
            </h2>
            <div className="prose prose-lg mx-auto">
              <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
                Pro Realtors Academy was established with a singular mission: to transform the real estate 
                industry in Sri Lanka by providing the country's first and only registered real estate course 
                and professional development opportunities for aspiring real estate agents.
              </p>
              <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
                Recognizing the significant gap in professional real estate training and ethical practices despite the booming 
                property market, our leadership team assembled a group of industry experts to create a comprehensive, 
                government approved curriculum that combines theoretical knowledge with practical, hands-on real estate experience.
              </p>
              <p className="text-muted-foreground font-body text-lg leading-relaxed">
                Today, we're proud to have trained over 2500+ students through our TVEC registered real estate course who are making a positive impact in the 
                real estate industry through ethical practices, professional excellence, and exceptional client service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-8 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-12">
              <div className="bg-white p-8 rounded-xl shadow-elegant">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center">
                    <Target className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground">Our Mission</h3>
                </div>
                <p className="text-muted-foreground font-body text-lg leading-relaxed">
                  To professionalize Sri Lanka's real estate industry by providing comprehensive, ethical, 
                  and practical training that empowers individuals to build successful careers while serving 
                  their clients with integrity and excellence.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-elegant">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center">
                    <Eye className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground">Our Vision</h3>
                </div>
                <p className="text-muted-foreground font-body text-lg leading-relaxed">
                  To be recognized as the premier real estate training institution in Sri Lanka, setting 
                  the standard for professional excellence and ethical practices while contributing to the 
                  growth and modernization of the property market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-8 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 md:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-2 md:mb-4">
                Meet Our Team
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-body">
                Industry experts dedicated to your success
              </p>
            </div>

            <div className="flex justify-center">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg overflow-hidden border border-accent/20 shadow-elegant hover:scale-105 transition-transform w-full max-w-sm"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-3 sm:p-4 md:p-6">
                    <h3 className="text-sm sm:text-base md:text-xl font-display font-bold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-accent font-body font-semibold mb-2 md:mb-3">
                      {member.role}
                    </p>
                    <p className="text-xs sm:text-xs md:text-sm text-muted-foreground font-body">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Team at Work Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
                Our Team at Work
              </h2>
              <p className="text-lg text-muted-foreground font-body">
                Dedicated professionals committed to your success
              </p>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-elegant">
              <img
                src={teamImg}
                alt="Pro Realtors Academy Team"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
                Our Partners
              </h2>
              <p className="text-lg text-muted-foreground font-body">
                Collaborating with industry leaders for your success
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {partners.map((partner, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-6 bg-secondary rounded-xl border border-accent/20 hover:shadow-elegant transition-shadow"
                >
                  <Handshake className="w-8 h-8 text-accent flex-shrink-0" />
                  <p className="font-body text-foreground font-semibold">{partner}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
              <div>
                <Users className="w-8 h-8 md:w-12 md:h-12 text-accent mx-auto mb-2 md:mb-4" />
                <p className="text-2xl md:text-4xl font-display font-bold text-white mb-1 md:mb-2">2500+</p>
                <p className="text-xs md:text-base text-accent font-body">Successful Graduates</p>
              </div>
              <div>
                <Award className="w-8 h-8 md:w-12 md:h-12 text-accent mx-auto mb-2 md:mb-4" />
                <p className="text-2xl md:text-4xl font-display font-bold text-white mb-1 md:mb-2">22+</p>
                <p className="text-xs md:text-base text-accent font-body">Completed Batches</p>
              </div>
              <div>
                <TrendingUp className="w-8 h-8 md:w-12 md:h-12 text-accent mx-auto mb-2 md:mb-4" />
                <p className="text-2xl md:text-4xl font-display font-bold text-white mb-1 md:mb-2">95%</p>
                <p className="text-xs md:text-base text-accent font-body">Career Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MinimalFooter onEnrollClick={() => setEnrollModalOpen(true)} />

      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
    </div>
  );
};

export default AboutUs;
