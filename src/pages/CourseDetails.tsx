import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import ImageLightbox from "@/components/ImageLightbox";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { BookOpen, Clock, Award, Users, GraduationCap, ArrowRight, Laptop, Network, Shield, TrendingUp, Handshake, Building2, Trophy, Medal, Star, Lightbulb, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { SEO } from "@/components/SEO";
import { courseSchema, generateBreadcrumbSchema } from "@/utils/structuredData";
import proRealtorsClubLogo from "@/assets/pro-realtors-club-logo.jpg";
import primeGroupLogo from "@/assets/prime-group-logo.png";
import transcoLogo from "@/assets/pro-realtors-logo.png";
import eventAward from "@/assets/event-award.jpg";
import eventGroup from "@/assets/event-group.jpg";
import eventGraduates from "@/assets/event-graduates.jpg";
import eventSpeaker from "@/assets/event-speaker.jpg";
import primeEventAudience1 from "@/assets/prime-event-audience-1.jpg";
import primeEventAudience2 from "@/assets/prime-event-audience-2.jpg";
import primeEventAward from "@/assets/prime-event-award.jpg";
import primeEventGroup1 from "@/assets/prime-event-group-1.jpg";
import primeEventGroup2 from "@/assets/prime-event-group-2.jpg";
import primeEventSpeaker from "@/assets/prime-event-speaker.jpg";

import eventAwardThumbnail from "@/assets/event-award.jpg?w=720&format=webp&quality=78";
import eventGroupThumbnail from "@/assets/event-group.jpg?w=720&format=webp&quality=78";
import eventGraduatesThumbnail from "@/assets/event-graduates.jpg?w=720&format=webp&quality=78";
import eventSpeakerThumbnail from "@/assets/event-speaker.jpg?w=720&format=webp&quality=78";
import primeEventAudience1Thumbnail from "@/assets/prime-event-audience-1.jpg?w=720&format=webp&quality=78";
import primeEventAudience2Thumbnail from "@/assets/prime-event-audience-2.jpg?w=720&format=webp&quality=78";
import primeEventAwardThumbnail from "@/assets/prime-event-award.jpg?w=720&format=webp&quality=78";
import primeEventGroup1Thumbnail from "@/assets/prime-event-group-1.jpg?w=720&format=webp&quality=78";
import primeEventGroup2Thumbnail from "@/assets/prime-event-group-2.jpg?w=720&format=webp&quality=78";
import primeEventSpeakerThumbnail from "@/assets/prime-event-speaker.jpg?w=720&format=webp&quality=78";

const galleryThumbnails: Record<string, string> = {
  [eventAward]: eventAwardThumbnail,
  [eventGroup]: eventGroupThumbnail,
  [eventGraduates]: eventGraduatesThumbnail,
  [eventSpeaker]: eventSpeakerThumbnail,
  [primeEventAudience1]: primeEventAudience1Thumbnail,
  [primeEventAudience2]: primeEventAudience2Thumbnail,
  [primeEventAward]: primeEventAwardThumbnail,
  [primeEventGroup1]: primeEventGroup1Thumbnail,
  [primeEventGroup2]: primeEventGroup2Thumbnail,
  [primeEventSpeaker]: primeEventSpeakerThumbnail,
};

const CourseDetails = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<{ src: string; alt: string }[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);

  const openLightbox = (images: { src: string; alt: string }[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const learningOutcomes = [
    {
      icon: BookOpen,
      title: "Real Estate Fundamentals",
      description: "Understand real estate fundamentals and Sri Lankan property law."
    },
    {
      icon: Building2,
      title: "Property Sourcing & Evaluation",
      description: "Learn how to source, evaluate, and list properties effectively."
    },
    {
      icon: Users,
      title: "Negotiation & Communication",
      description: "Master negotiation and communication skills with clients."
    },
    {
      icon: Shield,
      title: "Documentation & Legal Procedures",
      description: "Gain insights into documentation and legal procedures."
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing & Branding",
      description: "Build your digital marketing and personal branding skills."
    },
    {
      icon: Network,
      title: "Professional Networking",
      description: "Learn how to collaborate and grow within professional real estate networks."
    }
  ];

  const benefits = [
    {
      icon: Award,
      title: "TVEC Certified Qualification",
      description: "Nationally recognized and approved by the Tertiary and Vocational Education Commission of Sri Lanka."
    },
    {
      icon: Laptop,
      title: "Flexible Online Learning",
      description: "Study anytime, anywhere through our fully online, student-friendly learning system."
    },
    {
      icon: Shield,
      title: "Industry-Backed Curriculum",
      description: "Designed in collaboration with leading real estate professionals and organizations."
    },
    {
      icon: TrendingUp,
      title: "Career Support & Networking",
      description: "Gain access to industry partnerships, property listings, and freelance opportunities."
    }
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.prorealtorsacademy.com/" },
    { name: "Course Details", url: "https://www.prorealtorsacademy.com/course-details" }
  ]);

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [courseSchema, breadcrumbSchema]
  };

  return (
    <div className="min-h-screen">
      <SEO 
        title="Real Estate Course Details"
        description="Explore our TVEC-approved, 2-month real estate course in Sri Lanka. Learn property evaluation, negotiation, marketing and legal procedures."
        canonical="/course-details"
        keywords="real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, TVEC approved real estate course, real estate training, property agent course Sri Lanka"
        structuredData={combinedSchema}
      />
      <StickyNav />
      
      {/* Hero Section - Course Overview */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 animate-fade-up">
              Registered Real Estate Course in Sri Lanka
            </h1>
            <p className="text-base sm:text-lg text-white/90 font-body mb-6 leading-relaxed animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Our government approved 10-module real estate program gives you a complete understanding of the Sri Lankan real estate industry. TVEC certified training designed to help you confidently build your career in real estate.
            </p>
            
            {/* Course Stats */}
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-8 animate-fade-up px-2" style={{ animationDelay: "0.2s" }}>
              <div className="text-center">
                <span className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-accent">10+</span>
                <span className="text-white ml-2 font-body text-sm sm:text-base">Modules</span>
              </div>
              <div className="text-accent text-xl sm:text-2xl">|</div>
              <div className="text-center">
                <span className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-accent">90+</span>
                <span className="text-white ml-2 font-body text-sm sm:text-base">Hours of Training</span>
              </div>
              <div className="text-accent text-xl sm:text-2xl">|</div>
              <div className="text-center">
                <span className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-accent">100%</span>
                <span className="text-white ml-2 font-body text-sm sm:text-base">Live Classes</span>
              </div>
              <div className="text-accent text-xl sm:text-2xl">|</div>
              <div className="text-center">
                <span className="text-lg sm:text-xl font-display font-bold text-accent">TVEC Approved</span>
              </div>
            </div>

            {/* Exclusively Online - Prominent */}
            <div className="bg-accent/10 border-2 border-accent rounded-xl px-6 sm:px-8 py-3 sm:py-4 mb-6 inline-block animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <p className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-accent">
                Exclusively Online
              </p>
            </div>

            {/* Live Classes & Recordings Info */}
            <div className="bg-gradient-to-r from-accent/20 to-accent/10 border-2 border-accent rounded-xl px-6 sm:px-8 py-4 sm:py-6 mb-8 animate-fade-up shadow-lg shadow-accent/20" style={{ animationDelay: "0.35s" }}>
              <p className="text-white font-body text-base sm:text-xl leading-relaxed text-center">
                <span className="text-white font-bold text-lg sm:text-2xl block mb-2">100% Live Interactive Classes</span>
                <span className="text-white/90 text-sm sm:text-base">with expert instructors. All class recordings will be available for review after each session, ensuring you never miss important content.</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <Button 
                onClick={() => setEnrollModalOpen(true)}
                size="lg" 
                className="bg-accent text-black hover:bg-accent/90 hover:scale-105 transition-all shadow-gold"
              >
                Enroll Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes Section */}
      <section ref={sectionRef} className="py-12 sm:py-20 bg-gradient-to-b from-white to-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-3 sm:mb-4 animate-fade-up">
                What You'll Learn in Our Real Estate Course
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground font-body max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
                Gain comprehensive real estate knowledge and confidence to navigate every aspect of property transactions — from sourcing to client management — guided by experienced industry professionals in Sri Lanka.
              </p>
            </div>
            
            {/* Learning outcomes grid */}
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
              {learningOutcomes.map((outcome, index) => {
                const Icon = outcome.icon;
                return (
                  <div
                    key={index}
                    className={`group p-4 sm:p-6 bg-white border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-1 transition-all duration-300 ${
                      isVisible ? 'animate-fade-up' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg md:text-xl font-display font-bold text-foreground mb-1 sm:mb-2 group-hover:text-accent transition-colors duration-300">
                          {outcome.title}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed">
                          {outcome.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Certification Event Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-white to-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Title */}
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground mb-3 sm:mb-4 animate-fade-up">
                PRO REALTORS CERTIFICATION & NETWORKING FORUM 2025
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-body max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
                Celebrating the achievements of our students and honoring top performers.
              </p>
            </div>

            {/* Event Description */}
            <div 
              className={`text-center mb-8 sm:mb-12 animate-fade-up ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ animationDelay: "0.2s" }}
            >
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-body leading-relaxed max-w-4xl mx-auto">
                We proudly conducted the Pro Realtors Certification & Networking Forum 2025, where students received their certificates upon successful completion of the course. Top-performing students were recognized with awards for their exceptional achievements. All lecturers and mentors were present to celebrate the students' success and encourage networking within the professional real estate community.
              </p>
            </div>

            {/* Event Images Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-6 mb-8 sm:mb-12">
              {(() => {
                const certificationImages = [
                  { src: eventAward, alt: "Best Performed Students Awarded", delay: "0.3s" },
                  { src: eventGroup, alt: "Batch Photo with Lecturers", delay: "0.4s" },
                  { src: eventGraduates, alt: "Lecturers Group", delay: "0.5s" },
                  { src: eventSpeaker, alt: "Director & CEO Speech", delay: "0.6s" }
                ];
                
                return certificationImages.map((image, index) => (
                  <Button
                    type="button"
                    variant="ghost"
                    aria-label={`Open photo: ${image.alt}`}
                    key={index}
                    className={`group relative h-auto p-0 block overflow-hidden rounded-xl border border-accent/20 shadow-lg hover:shadow-[0_0_30px_rgba(231,201,111,0.4)] transition-all duration-500 hover:-translate-y-2 cursor-pointer ${
                      isVisible ? 'animate-fade-up' : 'opacity-0'
                    }`}
                    style={{ animationDelay: image.delay }}
                    onClick={() => openLightbox(certificationImages, index)}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={galleryThumbnails[image.src] || image.src}
                        loading="lazy"
                        decoding="async"
                        width="720"
                        height="405"
                        alt={image.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 ring-2 ring-accent/0 group-hover:ring-accent/40 transition-all duration-300 rounded-xl"></div>
                    
                    {/* Image label on hover */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-xs sm:text-sm font-body text-center font-medium">
                        {image.alt}
                      </p>
                    </div>
                  </Button>
                ));
              })()}
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="group p-4 sm:p-6 bg-gradient-to-br from-white to-accent/5 border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                    Awards & Recognition
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground font-body">
                  Top-performing students received awards for exceptional achievement.
                </p>
              </div>
              <div className="group p-4 sm:p-6 bg-gradient-to-br from-white to-accent/5 border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                    Certification Ceremony
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground font-body">
                  Students received their TVEC-approved certificates.
                </p>
              </div>
              <div className="group p-4 sm:p-6 bg-gradient-to-br from-white to-accent/5 border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                    Networking & Mentorship
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground font-body">
                  Connect with lecturers, mentors, and real estate professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Benefits Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-white to-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-8 sm:mb-12 text-center">
              Why Join Pro Realtors Academy?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={index}
                    className={`p-4 sm:p-8 bg-white border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-2 transition-all duration-500 ${
                      isVisible ? 'animate-fade-up' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="flex items-center gap-3 mb-3 sm:mb-0 sm:block">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl flex items-center justify-center sm:mb-4 flex-shrink-0">
                        <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                      </div>
                      <h3 className="text-base sm:text-xl font-display font-bold text-foreground sm:mb-3">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Prime Millionaire Pathway Event Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-accent/5 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Title */}
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground mb-3 sm:mb-4 animate-fade-up">
                Prime Millionaire Pathway – Networking & Property Insights
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-body max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
                Exclusive event connecting our students with Sri Lanka's leading real estate developers.
              </p>
            </div>

            {/* Event Description */}
            <div 
              className={`text-center mb-8 sm:mb-12 animate-fade-up ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ animationDelay: "0.2s" }}
            >
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-body leading-relaxed max-w-4xl mx-auto">
                The Prime Millionaire Pathway is an exclusive networking event hosted by Prime Group, designed to connect our students with top leaders in the Sri Lankan real estate industry. Attendees gain insights into new property developments, learn about investment opportunities, and build meaningful professional connections to advance their real estate careers.
              </p>
            </div>

            {/* Event Images Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-8 sm:mb-10">
              {(() => {
                const primeImages = [
                  { src: primeEventAward, alt: "Award presentation on stage", delay: "0.3s" },
                  { src: primeEventSpeaker, alt: "Speaker presenting property insights", delay: "0.4s" },
                  { src: primeEventGroup1, alt: "Students with industry leaders", delay: "0.5s" },
                  { src: primeEventAudience1, alt: "Students and professionals at Prime Millionaire Pathway event", delay: "0.6s" },
                  { src: primeEventAudience2, alt: "Networking at Shangri-La Colombo", delay: "0.7s" },
                  { src: primeEventGroup2, alt: "Group photo at Prime Millionaire Pathway", delay: "0.8s" }
                ];
                
                return primeImages.map((image, index) => (
                  <Button
                    type="button"
                    variant="ghost"
                    aria-label={`Open photo: ${image.alt}`}
                    key={index}
                    className={`group relative h-auto p-0 block overflow-hidden rounded-xl border border-accent/20 shadow-lg hover:shadow-[0_0_30px_rgba(231,201,111,0.4)] transition-all duration-500 hover:-translate-y-2 cursor-pointer ${
                      isVisible ? 'animate-fade-up' : 'opacity-0'
                    }`}
                    style={{ animationDelay: image.delay }}
                    onClick={() => openLightbox(primeImages, index)}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={galleryThumbnails[image.src] || image.src}
                        loading="lazy"
                        decoding="async"
                        width="720"
                        height="405"
                        alt={image.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 ring-2 ring-accent/0 group-hover:ring-accent/40 transition-all duration-300 rounded-xl"></div>
                    
                    {/* Image label on hover */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-xs sm:text-sm font-body text-center font-medium">
                        {image.alt}
                      </p>
                    </div>
                  </Button>
                ));
              })()}
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="group p-4 sm:p-6 bg-gradient-to-br from-white to-accent/5 border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                    Exclusive Access
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground font-body">
                  Direct access to Prime Group's property portfolio and insights.
                </p>
              </div>
              <div className="group p-4 sm:p-6 bg-gradient-to-br from-white to-accent/5 border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Lightbulb className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                    Industry Insights
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground font-body">
                  Learn from top leaders about market trends and opportunities.
                </p>
              </div>
              <div className="group p-4 sm:p-6 bg-gradient-to-br from-white to-accent/5 border border-accent/20 rounded-xl hover:shadow-gold hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Network className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                    Networking
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground font-body">
                  Build professional relationships with industry leaders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post-Course Benefits & Opportunities Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-accent/5 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-3 sm:mb-4 animate-fade-up">
                Post-Course Benefits & Opportunities
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground font-body max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
                Unlock exclusive career opportunities and access to real estate networks after completing the course.
              </p>
            </div>

            {/* Freelancer Agreements */}
            <div 
              className={`bg-white border border-accent/20 rounded-2xl p-4 sm:p-8 md:p-12 mb-6 sm:mb-8 shadow-lg hover:shadow-gold transition-all duration-500 ${
                isVisible ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Handshake className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-bold text-foreground">
                  Freelancer Agreements & Company Partnerships
                </h3>
              </div>
              
              {/* Company Logos */}
              <div className="flex flex-wrap items-center justify-center gap-8 mb-8 py-6">
                <div className="w-32 h-32 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                  <img 
                    src={transcoLogo} 
                    alt="Pro Realtors" 
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="h-16 w-px bg-accent/30"></div>
                <div className="w-24 h-24 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                  <img 
                    src={primeGroupLogo} 
                    alt="Prime Group" 
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>

              <p className="text-lg text-muted-foreground font-body leading-relaxed">
                Upon successful completion of the Pro Realtors Academy course, students gain access to{" "}
                <span className="text-accent font-semibold">freelancer agreements</span> with Pro Realtors and Prime Group.
                Students can utilize the property inventories of both companies to conduct sales and earn commissions. 
                Both companies provide full assistance and support for sales activities, ensuring students gain practical 
                experience and revenue opportunities.
              </p>
            </div>

            {/* Pro Realtors Club Network */}
            <div 
              className={`bg-gradient-to-br from-black to-secondary border border-accent/30 rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-gold transition-all duration-500 ${
                isVisible ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: "0.3s" }}
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Logo */}
                <div className="w-40 h-40 flex-shrink-0">
                  <img 
                    src={proRealtorsClubLogo} 
                    alt="Pro Realtors Club" 
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
                
                {/* Content */}
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
                    Join the Pro Realtors Club Network
                  </h3>
                  <div className="mb-4">
                    <span className="inline-block bg-accent/20 border border-accent/40 text-accent font-display font-bold text-lg sm:text-xl px-4 py-2 rounded-lg">
                      400+ active realtors
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-white/90 font-body leading-relaxed mb-6">
                    Become part of an exclusive network of certified real estate professionals in Sri Lanka.
                    Gain access to private groups, industry events, ongoing support, and collaboration opportunities 
                    with fellow realtors and industry leaders.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                    <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-lg border border-accent/30">
                      <Users className="w-5 h-5 text-accent" />
                      <span className="text-white font-body">Private Community</span>
                    </div>
                    <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-lg border border-accent/30">
                      <Network className="w-5 h-5 text-accent" />
                      <span className="text-white font-body">Industry Events</span>
                    </div>
                    <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-lg border border-accent/30">
                      <Briefcase className="w-5 h-5 text-accent" />
                      <span className="text-white font-body">Career Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-black via-secondary to-black relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 animate-fade-up">
            Ready to Begin Your Real Estate Journey?
          </h2>
          <p className="text-xl text-white/80 font-body mb-10 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Join hundreds of successful students who've transformed their careers through Pro Realtors Academy's certified online program.
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <a
              href="https://wa.me/94712012707?text=Hi,%20how%20can%20I%20join%20the%20Introduction%20Webinar?"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                size="lg"
                className="bg-accent text-black hover:bg-accent/90 hover:scale-105 transition-all shadow-gold text-lg px-8"
              >
                <Users className="mr-2" size={20} />
                Join Free Intro Webinar
              </Button>
            </a>
            <Button 
              onClick={() => setEnrollModalOpen(true)}
              size="lg" 
              className="bg-black text-accent border-2 border-accent hover:bg-accent hover:text-black transition-all hover:scale-105 text-lg px-8"
            >
              Enroll Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      <MinimalFooter />
      
      {/* Image Gallery Lightbox */}
      {lightboxOpen && (
        <ImageLightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}

      {/* Enrollment Modal */}
      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
    </div>
  );
};

export default CourseDetails;
