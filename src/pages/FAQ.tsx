import { useState } from "react";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { SEO } from "@/components/SEO";
import { generateFAQSchema, generateBreadcrumbSchema } from "@/utils/structuredData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);

  const faqCategories = [
    {
      category: "General Information",
      questions: [
        {
          q: "Who is this real estate course designed for?",
          a: "This course is designed for anyone interested in entering the real estate industry in Sri Lanka, including beginners, agents, investors, and property developers seeking to enhance their knowledge. Whether you're starting fresh or looking to formalize your experience, our TVEC-approved program provides comprehensive training.",
        },
        {
          q: "What topics does the course cover?",
          a: "The course covers topics including real estate fundamentals, property valuation techniques, legal regulations and documentation, marketing strategies, client negotiation, investment analysis, and current trends in the Sri Lankan property market. You'll gain practical skills applicable to real-world scenarios.",
        },
        {
          q: "Do I need any prior experience in real estate?",
          a: "No prior experience is required. This course starts with the fundamentals and gradually moves to advanced topics, making it suitable for complete beginners. Our structured curriculum ensures everyone can follow along and build expertise progressively.",
        },
        {
          q: "Is this course recognized by the government?",
          a: "Yes, Pro Realtors Academy is fully approved and registered by TVEC (Tertiary and Vocational Education Commission) of Sri Lanka under registration number P01/1253. This government recognition ensures the quality and validity of your certification.",
        },
        {
          q: "What certification will I receive upon completion?",
          a: "Upon successful completion, you'll receive a TVEC-approved certificate as a Certified Real Estate Professional. This nationally recognized credential validates your expertise and enhances your credibility in the industry.",
        },
      ],
    },
    {
      category: "Course Delivery & Format",
      questions: [
        {
          q: "How is the course delivered?",
          a: "The course is delivered through a combination of online modules, live virtual classes, interactive sessions, and hands-on practical exercises. This blended approach ensures comprehensive learning while accommodating different schedules and learning styles.",
        },
        {
          q: "What is the duration of the course?",
          a: "The complete program spans 2 months with flexible scheduling options. Classes are conducted both on weekdays and weekends to accommodate working professionals. The curriculum includes approximately 90 hours of structured learning.",
        },
        {
          q: "Can I attend classes online?",
          a: "Yes, we offer flexible learning options including online attendance for most sessions. Our live virtual classes allow you to participate from anywhere while still engaging with instructors and fellow students in real-time.",
        },
        {
          q: "What materials are provided with the course?",
          a: "You'll receive comprehensive study materials, including digital course modules, case studies, practice exercises, templates for real estate documentation, and access to our online learning portal. All materials are regularly updated to reflect current market practices.",
        },
      ],
    },
    {
      category: "Enrollment & Payment",
      questions: [
        {
          q: "How do I enroll in the course?",
          a: "You can enroll directly through our website by clicking the 'Enroll Now' button. You can also contact our admissions team at 0713 012 012 for personalized assistance with the registration process.",
        },
        {
          q: "Is there a refund policy?",
          a: "We offer a satisfaction guarantee. If you're not satisfied with the course within the first week, please contact our team to discuss your concerns. We're committed to ensuring you receive value from your investment.",
        },
      ],
    },
    {
      category: "Career Opportunities",
      questions: [
        {
          q: "What career opportunities are available after completing the course?",
          a: "Students can pursue careers as real estate agents, property consultants, investment advisors, property managers, or start their own real estate ventures. Our graduates have successfully joined leading property companies and established independent practices across Sri Lanka.",
        },
        {
          q: "Does the academy provide job placement assistance?",
          a: "Yes, we provide career support including connections to leading real estate companies, guidance on building your professional network, and access to our alumni community. Many of our graduates have secured positions through our industry partnerships.",
        },
        {
          q: "Can I start my own real estate business after completing this course?",
          a: "Absolutely! The course includes modules on entrepreneurship in real estate, helping you understand the requirements and best practices for starting your own agency. Many of our successful graduates have launched thriving real estate businesses.",
        },
        {
          q: "What is the earning potential in real estate in Sri Lanka?",
          a: "Earning potential varies based on experience, location, and specialization. Entry-level agents typically earn through commissions, while experienced professionals can earn substantial incomes. Top-performing agents often earn significantly above average national salaries.",
        },
      ],
    },
    {
      category: "Support & Resources",
      questions: [
        {
          q: "Is there ongoing support after completing the course?",
          a: "Yes, graduates become part of our alumni network with access to continued learning resources, industry updates, networking events, and mentorship opportunities. We're committed to your long-term success in the industry.",
        },
        {
          q: "How can I contact the academy for questions?",
          a: "You can reach us through multiple channels: call our hotline at 0713 012 012, WhatsApp us, visit our website, or connect with us on social media. Our team is available to answer any questions about the course or enrollment process.",
        },
        {
          q: "Are there networking opportunities with other professionals?",
          a: "Yes, we regularly organize networking events, workshops, and seminars that bring together students, graduates, and industry professionals. These events provide valuable opportunities to build connections and learn from experienced practitioners.",
        },
      ],
    },
  ];

  // Filter FAQs based on search query
  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (faq) =>
          faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.a.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => category.questions.length > 0);

  // Generate FAQ schema for all questions
  const allFAQs = faqCategories.flatMap(cat => 
    cat.questions.map(q => ({ question: q.q, answer: q.a }))
  );
  const faqSchema = generateFAQSchema(allFAQs);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.prorealtorsacademy.com/" },
    { name: "FAQ", url: "https://www.prorealtorsacademy.com/faq" }
  ]);

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [faqSchema, breadcrumbSchema]
  };

  return (
    <div className="min-h-screen">
      <SEO 
        title="Real Estate Course FAQ"
        description="Find answers about our TVEC-approved real estate course in Sri Lanka: duration, online classes, enrollment, certification and career opportunities."
        canonical="/faq"
        keywords="real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, TVEC approved, real estate training FAQ"
        structuredData={combinedSchema}
      />
      <StickyNav />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Real Estate Course in Sri Lanka - FAQ
            </h1>
            <p className="text-xl text-accent font-body mb-8">
              Find answers about our government approved, registered real estate course in Sri Lanka
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" aria-hidden="true" />
              <Input
                type="search"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg bg-white/95 backdrop-blur-sm border-accent/20 focus:border-accent rounded-xl shadow-elegant"
                aria-label="Search frequently asked questions"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category, categoryIndex) => (
                <div key={categoryIndex} className="mb-12 last:mb-0">
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-6">
                    {category.category}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`faq-${categoryIndex}-${faqIndex}`}
                        className="border border-accent/20 rounded-xl overflow-hidden bg-white hover:shadow-elegant transition-all duration-300"
                      >
                        <AccordionTrigger className="px-6 py-5 text-left hover:no-underline group">
                          <span className="font-body font-semibold text-foreground pr-4 group-hover:text-accent transition-colors">
                            {faq.q}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2">
                          <p className="text-muted-foreground font-body leading-relaxed">
                            {faq.a}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))
            ) : (
              <div className="text-center py-16">
                <p className="text-2xl font-display text-muted-foreground mb-2">
                  No results found
                </p>
                <p className="text-muted-foreground font-body">
                  Try adjusting your search terms
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-12 sm:py-20 bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl text-accent font-body mb-6 sm:mb-8">
            Our team is here to help you with any queries about our real estate course
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
            <a href="tel:+94713012012" className="w-full sm:w-auto">
              <button className="w-full bg-accent text-black px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-accent/90 transition-all shadow-gold">
                Call Us Now
              </button>
            </a>
            <a href="https://wa.me/94713012012" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <button className="w-full bg-accent text-black px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-accent/90 transition-all shadow-gold">
                Chat on WhatsApp
              </button>
            </a>
          </div>
        </div>
      </section>

      <MinimalFooter onEnrollClick={() => setEnrollModalOpen(true)} />

      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
      <FloatingCallButton />
    </div>
  );
};

export default FAQ;