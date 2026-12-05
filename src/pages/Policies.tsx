import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { SEO } from "@/components/SEO";
import { generateBreadcrumbSchema } from "@/utils/structuredData";
import { Shield, FileText, RefreshCw } from "lucide-react";

const Policies = () => {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location]);

  const sections = [
    { id: "privacy-policy", label: "Privacy Policy", icon: Shield },
    { id: "terms-conditions", label: "Terms & Conditions", icon: FileText },
    { id: "refund-policy", label: "Refund Policy", icon: RefreshCw },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.prorealtorsacademy.com/" },
    { name: "Legal & Policies", url: "https://www.prorealtorsacademy.com/policies" },
  ]);

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Legal & Policies"
        description="Read the Privacy Policy, Terms & Conditions, and Refund Policy of Pro Realtors Academy - Sri Lanka's TVEC approved real estate training institution."
        canonical="/policies"
        keywords="Pro Realtors Academy privacy policy, terms and conditions, refund policy, real estate course Sri Lanka legal"
        structuredData={breadcrumbSchema}
      />
      <StickyNav />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Legal & Policies
            </h1>
            <p className="text-xl text-accent font-body mb-10">
              Transparency, trust, and clear commitments to our students
            </p>

            {/* Quick Nav */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {sections.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="group flex items-center justify-center gap-2 bg-white/5 hover:bg-accent border border-accent/30 hover:border-accent text-white hover:text-black px-5 py-4 rounded-xl font-body font-semibold transition-all backdrop-blur-sm"
                  >
                    <Icon size={18} />
                    <span>{s.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-16">

            {/* PRIVACY POLICY */}
            <article id="privacy-policy" className="scroll-mt-32">
              <header className="mb-8 pb-6 border-b border-accent/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Shield className="text-accent" size={24} />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                    Privacy Policy
                  </h2>
                </div>
                <p className="text-muted-foreground font-body leading-relaxed">
                  Pro Realtors Academy is committed to protecting the personal information of our students and website visitors. This policy explains how we collect, use, and protect your data when you use our website or enroll in our courses. By using our website and submitting your information, you agree to the practices described below.
                </p>
              </header>

              <div className="space-y-8 font-body text-foreground/90 leading-relaxed">
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">Information We Collect</h3>
                  <p className="mb-3 text-muted-foreground">We collect the following types of personal information:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Your full name, mobile number, and email address, provided when you fill out our enrollment form or contact us.</li>
                    <li>Payment information, handled securely by PayHere, our authorized payment gateway. We do not store your full card or banking details on our own servers.</li>
                    <li>Messages and queries you send us via WhatsApp, phone, or our contact forms.</li>
                    <li>Browsing data such as your IP address, browser type, and pages visited, collected automatically through cookies to help us improve your experience.</li>
                    <li>Course participation data including your attendance, progress, and results, used to issue your TVEC-approved certificate.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">How We Use Your Information</h3>
                  <p className="mb-3 text-muted-foreground">We use the information we collect to:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Process and confirm your course enrollment.</li>
                    <li>Contact you about your classes, schedules, and course updates via WhatsApp, SMS, or email.</li>
                    <li>Issue your TVEC-approved certificate upon successful completion.</li>
                    <li>Respond to your inquiries, refund requests, or any support needs.</li>
                    <li>Inform you about upcoming batches, events, and relevant updates.</li>
                    <li>Improve our website, course content, and student experience.</li>
                    <li>Detect and prevent fraudulent activity or unauthorized access.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">Who We Share Your Information With</h3>
                  <p className="mb-3 text-muted-foreground">We do not sell, rent, or trade your personal information. We may share it only in these limited circumstances:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li><span className="font-semibold text-foreground">PayHere:</span> your payment details are shared solely to process your enrollment payment securely.</li>
                    <li><span className="font-semibold text-foreground">TVEC:</span> your name and course completion details may be submitted to issue your government-recognized certificate.</li>
                    <li><span className="font-semibold text-foreground">Industry Partners:</span> with your consent, your professional details may be shared with Developers or Pro Realtors for career support and freelancer opportunities.</li>
                    <li><span className="font-semibold text-foreground">Legal requirements:</span> we may disclose information if required by Sri Lankan law or a valid legal order.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">Data Security</h3>
                  <p className="text-muted-foreground">We use secure server infrastructure, encrypted data transmission (SSL), and restricted access controls to protect your personal information. However, no method of online transmission is 100% secure, and we cannot guarantee absolute security.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">Cookies</h3>
                  <p className="text-muted-foreground">Our website uses cookies to improve your browsing experience and understand how visitors use the site. You can turn off cookies in your browser settings, though this may affect some website features.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">How Long We Keep Your Data</h3>
                  <p className="text-muted-foreground">We keep your information for as long as needed to fulfill the purposes in this policy, including maintaining enrollment records and complying with legal obligations. Student records are typically kept for a minimum of 5 years after course completion for certification and regulatory purposes.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">Your Rights</h3>
                  <p className="text-muted-foreground">
                    You have the right to access the personal information we hold about you, request correction of inaccurate or incomplete data, request deletion of your data where it is no longer necessary, and withdraw consent for marketing communications at any time. To exercise any of these rights, contact us at{" "}
                    <a href="tel:+94713012012" className="text-accent font-semibold hover:underline">0713 012 012</a>.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">Changes to This Policy</h3>
                  <p className="text-muted-foreground">We may update this Privacy Policy at any time. Any changes will be published on our website with a revised date. Continued use of our website after changes are made means you accept the updated policy.</p>
                </div>
              </div>
            </article>

            {/* TERMS & CONDITIONS */}
            <article id="terms-conditions" className="scroll-mt-32">
              <header className="mb-8 pb-6 border-b border-accent/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <FileText className="text-accent" size={24} />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                    Terms & Conditions
                  </h2>
                </div>
                <p className="text-muted-foreground font-body leading-relaxed">
                  By accessing the Pro Realtors Academy website or enrolling in any of our courses, you agree to be bound by these Terms and Conditions. If you do not agree, please do not proceed with enrollment.
                </p>
              </header>

              <div className="space-y-8 font-body text-foreground/90 leading-relaxed">
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">1. Use of the Website</h3>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>You must be at least 18 years of age to enroll or make payments.</li>
                    <li>You are responsible for keeping your enrollment credentials confidential.</li>
                    <li>You agree to provide accurate and complete information during enrollment, including your full name, mobile number, and email address.</li>
                    <li>You may not use this website for any unlawful or fraudulent purpose.</li>
                    <li>You may not attempt to disrupt or damage the operation of our website or systems.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">2. Course Enrollment & Access</h3>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Enrollment is confirmed only after the required payment (full or registration installment) is received.</li>
                    <li>Course access, including live virtual classes and recorded sessions, will be provided after enrollment is confirmed via WhatsApp or email.</li>
                    <li>Pro Realtors Academy may adjust class schedules, module content, or lecturers where necessary, while maintaining overall quality and standards.</li>
                    <li>Access to course materials is granted to the enrolled student only and may not be shared with or transferred to others.</li>
                    <li>We reserve the right to refuse or revoke enrollment in cases of misconduct or violation of these terms.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">3. Payments & Fees</h3>
                  <p className="mb-3 text-muted-foreground">Course enrollment fees are communicated directly to students upon inquiry. By making a payment, you confirm you are an authorized user of the payment method provided.</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Payments are processed securely through PayHere, our authorized payment gateway, or via direct bank transfer. We do not store your full payment credentials.</li>
                    <li>Installment payments must be made on the agreed schedule to maintain uninterrupted course access.</li>
                    <li>Failure to complete installment payments may result in temporary suspension of course access.</li>
                    <li>All fees are quoted in Sri Lankan Rupees (LKR) unless otherwise stated.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">4. Certification</h3>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Students who complete all required modules and assessments will receive a TVEC-approved certificate as a Certified Real Estate Professional.</li>
                    <li>Pro Realtors Academy reserves the right to withhold certification if course fees are outstanding or in cases of academic misconduct.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">5. Post-Course Opportunities</h3>
                  <p className="text-muted-foreground">Upon completing the course, students may be offered freelancer agreements with Pro Realtors and/or Prime Group Sri Lanka to facilitate property sales and earn commissions. These opportunities are provided at the discretion of the respective organizations and are not guaranteed as part of the course enrollment.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">6. Intellectual Property</h3>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>All content on the Pro Realtors Academy website and within our course materials, including text, videos, course modules, logos, and graphics, is the intellectual property of Pro Realtors Academy or its licensed partners.</li>
                    <li>You may not reproduce, distribute, sell, or modify any course or website content without prior written permission.</li>
                    <li>Recording or screen-capturing live virtual classes without written authorization is strictly prohibited.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">7. Limitation of Liability</h3>
                  <p className="text-muted-foreground">To the fullest extent permitted by Sri Lankan law, Pro Realtors Academy, its directors, employees, and affiliates shall not be liable for any damages arising from your use of the website, technical failures, or career and financial decisions made based on course content.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">8. Governing Law</h3>
                  <p className="text-muted-foreground">These Terms and Conditions are governed by the laws of the Democratic Socialist Republic of Sri Lanka. Any disputes shall be subject to the exclusive jurisdiction of the courts of Sri Lanka.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">9. Amendments</h3>
                  <p className="text-muted-foreground">We reserve the right to revise these Terms and Conditions at any time. Updated terms will be posted on our website with a revised effective date. Continued use of our services after changes are made constitutes acceptance of the updated terms.</p>
                </div>
              </div>
            </article>

            {/* REFUND POLICY */}
            <article id="refund-policy" className="scroll-mt-32">
              <header className="mb-8 pb-6 border-b border-accent/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <RefreshCw className="text-accent" size={24} />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                    Refund Policy
                  </h2>
                </div>
                <p className="text-muted-foreground font-body leading-relaxed">
                  At Pro Realtors Academy, we want every student to feel confident about their payment. Please read our refund policy carefully before enrolling.
                </p>
              </header>

              <div className="space-y-8 font-body text-foreground/90 leading-relaxed">
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">When Can You Get a Refund?</h3>
                  <p className="mb-3 text-muted-foreground">We only offer refunds in two situations:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>You paid by mistake, for example, you accidentally submitted a payment you did not intend to make.</li>
                    <li>You were charged twice. If a technical issue caused your payment to go through more than once, the extra charge will be fully refunded.</li>
                  </ul>
                  <p className="mt-3 text-muted-foreground">These are the only two reasons we can process a refund.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">The 7-Day Rule</h3>
                  <p className="text-muted-foreground">If your payment falls under one of the two situations above, you must contact us within <span className="font-semibold text-foreground">7 days (one week)</span> of making the payment. We cannot process refund requests after this period, no matter the reason. Any approved refund will be issued back to the payment-initiated media itself.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">About Course Fees</h3>
                  <p className="text-muted-foreground">We do not display our course fees publicly on the website. When you are interested in enrolling, simply contact us and we will share the full payment details with you directly.</p>
                </div>

                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">How to Request a Refund</h3>
                  <p className="mb-3 text-muted-foreground">If you believe your payment qualifies, here is what to do:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>
                      Call us on{" "}
                      <a href="tel:+94713012012" className="text-accent font-semibold hover:underline">0713 012 012</a>{" "}
                      or email{" "}
                      <a href="mailto:finance@prorealtors.lk" className="text-accent font-semibold hover:underline">finance@prorealtors.lk</a>{" "}
                      within 7 days of your payment.
                    </li>
                    <li>Tell us your full name, mobile number, and the reason, either mistake payment or double payment.</li>
                    <li>Share your payment confirmation or bank statement as proof.</li>
                    <li>We will review your request and respond within 3 to 5 business days.</li>
                    <li>If approved, your refund will be returned to the payment method used to initiate the payment on our website (e.g., via PayHere or bank transfer) within 7 to 14 business days.</li>
                  </ul>
                </div>

                <div className="bg-accent/5 border border-accent/20 rounded-xl p-6">
                  <p className="text-muted-foreground italic">Pro Realtors Academy reserves the right to update this Refund Policy at any time. Changes will be reflected on our website with a revised effective date.</p>
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-20 bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Have Questions About Our Policies?
          </h2>
          <p className="text-xl text-accent font-body mb-6 sm:mb-8">
            Our team is here to clarify anything before you enroll
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
            <a href="tel:+94713012012" className="w-full sm:w-auto">
              <button className="w-full bg-accent text-black px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-accent/90 transition-all shadow-gold">
                Call Us Now
              </button>
            </a>
            <a href="https://wa.me/94712012707" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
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

export default Policies;
