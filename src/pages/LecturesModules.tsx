import { useState } from "react";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { User, BookOpen } from "lucide-react";
import { SEO } from "@/components/SEO";
import { generateBreadcrumbSchema } from "@/utils/structuredData";
import asirNawazImage from "@/assets/asir-nawaz.jpg";
import lakshithaImage from "@/assets/lakshitha.png";
import diliniImage from "@/assets/dilni.jpg";
import kasuniImage from "@/assets/kasuni.jpg";
import dinethImage from "@/assets/dineth.jpg";
import kasunImage from "@/assets/kasun.jpg";
import samarathungaImage from "@/assets/samarathunga.jpg";
import thejaImage from "@/assets/theja.jpg";
import kavindaImage from "@/assets/kavinda.jpg";

const LecturesModules = () => {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);

  const lecturers = [
    {
      name: "Asir Nawaz",
      role: "Lead Trainer - Director/CEO",
      image: asirNawazImage,
      bio: "Pro Realtors & Pro Realtors Academy - Sri Lankan Real Estate Market, Sales, Property Sourcing and Listing",
    },
    {
      name: "Lakshitha Ranasinghe",
      role: "Banking & Loan Process Expert",
      image: lakshithaImage,
      bio: "AIB Banking Professional | MBA & B.Com (Sp.) — 19+ years in the financial sector. MBA and B.Com (Special) from the University of Kelaniya; Associate Member (AIB) of the Institute of Bankers of Sri Lanka (IBSL).",
    },
    {
      name: "Dilini Premasiri",
      role: "Legal Module Specialist",
      image: diliniImage,
      bio: "LLB (Hons) (London), Attorney-at-Law",
    },
    {
      name: "Kasuni Samarajeewa",
      role: "Local Authority Approvals Expert",
      image: kasuniImage,
      bio: "MSoc in Sociology, BA in Social Sciences",
    },
    {
      name: "Dineth Silva",
      role: "Digital Marketing Specialist",
      image: dinethImage,
      bio: "Director/CEO of Transco Digital",
    },
    {
      name: "Kasun Wijemanna",
      role: "Construction Expert",
      image: kasunImage,
      bio: "B.Sc Hons (Eng), Director - Welkin Constructions",
    },
    {
      name: "W M Samarathunga",
      role: "Business Registration Specialist",
      image: samarathungaImage,
      bio: "Director - Legal, Ceylon Herbs Global (Pvt) Ltd",
    },
    {
      name: "Theja Aluthgedara",
      role: "Valuation Expert",
      image: thejaImage,
      bio: "Chartered Valuer (Reading), Associate Consultant at KPMG Sri Lanka, BSc (Special) in Estate Management & Valuation",
    },
    {
      name: "Kavinda Balasooriya",
      role: "Tax Specialist",
      image: kavindaImage,
      bio: "Founder of Tax Master, MBA (Reading) – University of Colombo, Bachelor of Business Administration – University of Colombo",
    },
  ];

  const lectures = [
    {
      day: 1,
      title: "New Business Setup & Sri Lankan Real Estate Market",
    },
    {
      day: 2,
      title: "Local authority approvals and documentation",
    },
    {
      day: 3,
      title: "Property financing and bank loan process",
    },
    {
      day: 4,
      title: "Sales and marketing",
    },
    {
      day: 5,
      title: "Legal background",
    },
    {
      day: 6,
      title: "Property valuation",
    },
    {
      day: 7,
      title: "Property construction and Building guidelines",
    },
    {
      day: 8,
      title: "Property Tax & Property Sourcing & Listing",
    },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.prorealtorsacademy.com/" },
    { name: "Lectures & Modules", url: "https://www.prorealtorsacademy.com/lectures-modules" }
  ]);

  return (
    <div className="min-h-screen">
      <SEO 
        title="Lecturers & Course Modules"
        description="Meet our real estate lecturers and explore training in valuation, financing, property law, construction and marketing in Sri Lanka."
        canonical="/lectures-modules"
        keywords="real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, real estate training modules, property agent course"
        structuredData={breadcrumbSchema}
      />
      <StickyNav />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Real Estate Course Modules & Training Content
            </h1>
            <p className="text-xl text-accent font-body mb-4">
              10 comprehensive modules in our government approved real estate course
            </p>
            <p className="text-lg text-white/80 font-body">
              From business setup to property tax, master every aspect of real estate in Sri Lanka
            </p>
          </div>
        </div>
      </section>

      {/* Instructors Section */}
      <section className="py-8 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 md:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-2 md:mb-4">
                Meet Your Lecturers
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-body">
                Learn from industry experts with decades of combined experience
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-8">
              {lecturers.map((lecturer, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg overflow-hidden shadow-elegant hover:scale-105 transition-transform"
                >
                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-black/5 to-accent/10">
                    <img
                      src={lecturer.image}
                      alt={lecturer.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-3 sm:p-4 md:p-6">
                    <div className="flex items-center gap-2 mb-1 md:mb-2">
                      <User className="w-4 h-4 md:w-5 md:h-5 text-accent flex-shrink-0" />
                      <h3 className="text-xs sm:text-sm md:text-xl font-display font-bold text-foreground line-clamp-2">
                        {lecturer.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm md:text-base text-accent font-body font-semibold mb-1 md:mb-2 line-clamp-2">
                      {lecturer.role}
                    </p>
                    <p className="text-xs sm:text-xs md:text-sm text-muted-foreground font-body line-clamp-3">
                      {lecturer.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lectures List Section */}
      <section className="py-8 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6 md:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-2 md:mb-4">
                Complete Module List
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-body">
                8 comprehensive modules covering all aspects of real estate
              </p>
            </div>

            <div className="space-y-4">
              {lectures.map((lecture) => (
                <div
                  key={lecture.day}
                  className="border border-accent/20 rounded-xl overflow-hidden bg-white hover:shadow-elegant transition-shadow"
                >
                  <div className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-black" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-display font-bold text-foreground">
                          Module {lecture.day}: {lecture.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MinimalFooter onEnrollClick={() => setEnrollModalOpen(true)} />

      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
    </div>
  );
};

export default LecturesModules;
