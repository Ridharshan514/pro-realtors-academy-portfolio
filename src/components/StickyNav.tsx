import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import logoImage from "@/assets/logo.png";

const StickyNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Course Details", href: "/course-details" },
    { label: "Lectures & Modules", href: "/lectures-modules" },
    { label: "About Us", href: "/about" },
    { label: "Blogs", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Policies", href: "/policies" },
  ];

  const handleNavigation = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (href.startsWith("/#")) {
      const id = href.substring(2);
      if (window.location.pathname === "/") {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        navigate("/");
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-md border-b border-accent/20"
          : "bg-black/40 backdrop-blur-sm"
      }`}
    >
      {/* Main Header */}
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 md:h-24">
          <Link to="/" className="flex items-center">
            <img 
              src={logoImage} 
              alt="Pro Realtors Academy - TVEC Approved Real Estate Training Sri Lanka" 
              className="h-12 sm:h-16 md:h-20 w-auto object-contain hover:opacity-90 transition-opacity"
              width="200"
              height="80"
            />
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-white hover:text-accent transition-colors font-body"
              >
                {item.label}
              </Link>
            ))}
            <Button
              onClick={() => setEnrollModalOpen(true)}
              className="bg-accent text-black hover:bg-accent/90 font-body font-semibold"
            >
              Enroll Now
            </Button>
          </div>

          {/* Mobile Menu Button (for Enroll CTA) */}
          <button
            className="md:hidden text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Horizontal Navigation Bar */}
      <div className="md:hidden border-t border-white/10">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-1 px-3 py-2 min-w-max">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-white hover:text-accent transition-colors font-body text-sm px-4 py-2 whitespace-nowrap rounded-md hover:bg-white/10 min-h-[44px] flex items-center"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu (for Enroll Button) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-accent/30">
          <div className="container mx-auto px-4 py-4">
            <Button
              onClick={() => {
                setEnrollModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="bg-accent text-black hover:bg-accent/90 font-body font-semibold w-full min-h-[48px]"
            >
              Enroll Now
            </Button>
          </div>
        </div>
      )}

      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
    </nav>
  );
};

export default StickyNav;