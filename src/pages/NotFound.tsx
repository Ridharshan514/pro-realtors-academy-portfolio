import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { Home, BookOpen, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const suggestedLinks = [
    { name: "Home", href: "/", icon: Home, description: "Return to our homepage" },
    { name: "Course Details", href: "/course-details", icon: BookOpen, description: "Explore our TVEC approved course" },
    { name: "FAQ", href: "/faq", icon: Search, description: "Find answers to common questions" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO 
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Explore our TVEC approved real estate courses in Sri Lanka or contact us for assistance."
        noindex
      />
      <StickyNav />
      
      <main className="flex-1 flex items-center justify-center pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-8xl font-display font-bold text-accent mb-4">404</h1>
            <h2 className="text-2xl sm:text-3xl font-display font-semibold text-foreground mb-4">
              Page Not Found
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-8">
              Sorry, the page you're looking for doesn't exist or has been moved. 
              Let us help you find what you need.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 mb-8">
            {suggestedLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="group p-6 bg-card border border-border rounded-xl hover:border-accent/50 hover:shadow-elegant transition-all duration-300"
              >
                <link.icon className="w-8 h-8 text-accent mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-display font-semibold text-foreground mb-1">{link.name}</h3>
                <p className="text-sm text-muted-foreground">{link.description}</p>
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold w-full sm:w-auto">
                <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Back to Home
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <a href="tel:+94713012012">
                <Phone className="mr-2 h-4 w-4" />
                Contact Us
                </a>
              </Button>
          </div>
        </div>
      </main>

      <MinimalFooter />
    </div>
  );
};

export default NotFound;