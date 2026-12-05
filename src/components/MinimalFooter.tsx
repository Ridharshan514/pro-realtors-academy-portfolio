import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { FaTiktok } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

interface MinimalFooterProps {
  onEnrollClick?: () => void;
}

const MinimalFooter = ({ onEnrollClick }: MinimalFooterProps) => {
  const navigate = useNavigate();

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "https://www.facebook.com/prorealtorsacademy/", label: "Follow Pro Realtors Academy on Facebook" },
    { icon: <Instagram size={20} />, href: "https://www.instagram.com/prorealtorsacademy/", label: "Follow Pro Realtors Academy on Instagram" },
    { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/company/pro-realtors-academy/", label: "Connect with Pro Realtors Academy on LinkedIn" },
    { icon: <Youtube size={20} />, href: "https://www.youtube.com/@ProRealtorsAcademy", label: "Subscribe to Pro Realtors Academy on YouTube" },
    { icon: <FaTiktok size={20} />, href: "https://www.tiktok.com/@pro.realtors.academy?_r=1&_t=ZS-91OHcSC9nt7", label: "Follow Pro Realtors Academy on TikTok" },
  ];

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "Course Details", href: "/course-details" },
    { name: "Lectures & Modules", href: "/lectures-modules" },
    { name: "About Us", href: "/about" },
    { name: "Blogs", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Policies", href: "/policies" },
  ];

  const handleEnrollClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onEnrollClick) {
      onEnrollClick();
    }
  };

  const handleSectionClick = (sectionId: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-black text-white py-12" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-display font-bold text-accent mb-4">
              Pro Realtors Academy
            </h3>
            <p className="text-sm text-white/70 font-body mb-4">
              Empowering real estate professionals with world-class training and TVEC certification in Sri Lanka.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-accent hover:bg-accent hover:text-black hover:scale-110 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
          {/* Navigation and Resources - 2 column grid on mobile */}
          <div className="grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-2">
            <nav aria-label="Footer navigation">
              <h4 className="font-display font-semibold mb-3 text-accent">Navigation</h4>
              <ul className="space-y-2 text-sm font-body">
                {navigationLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-white/70 hover:text-accent transition-colors min-h-[44px] inline-flex items-center"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h4 className="font-display font-semibold mb-3 text-accent">Resources</h4>
              <ul className="space-y-2 text-sm font-body">
                <li>
                  <button 
                    onClick={(e) => handleSectionClick('testimonials', e)}
                    className="text-white/70 hover:text-accent transition-colors cursor-pointer min-h-[44px] inline-flex items-center"
                  >
                    Success Stories
                  </button>
                </li>
                <li>
                  <button 
                    onClick={(e) => handleSectionClick('accreditation', e)}
                    className="text-white/70 hover:text-accent transition-colors cursor-pointer min-h-[44px] inline-flex items-center"
                  >
                    Accreditation
                  </button>
                </li>
                <li>
                  <button 
                    onClick={handleEnrollClick}
                    className="text-white/70 hover:text-accent transition-colors cursor-pointer min-h-[44px] inline-flex items-center"
                  >
                    Enroll
                  </button>
                </li>
                <li>
                  <Link
                    to="/policies"
                    className="text-white/70 hover:text-accent transition-colors min-h-[44px] inline-flex items-center"
                  >
                    Legal & Policies
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <address className="not-italic">
            <h4 className="font-display font-semibold mb-3 text-accent">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70 font-body">
              <li className="hover:text-accent transition-colors">
                <a href="tel:+94713012012" aria-label="Call Pro Realtors Academy hotline">Hotline: 0713 012 012</a>
              </li>
              <li className="leading-relaxed">
                11 Fife Rd,<br />
                Colombo 00500,<br />
                Sri Lanka
              </li>
            </ul>
          </address>
        </div>
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/50 font-body mb-2">
            &copy; 2025 Pro Realtors Academy. All rights reserved.
          </p>
          <p className="text-xs text-white/40 font-body">
            TVEC Registered Training Institution - P01/1253
          </p>
        </div>
      </div>
    </footer>
  );
};

export default MinimalFooter;