import { Phone } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export const FloatingCallButton = () => {
  const isMobile = useIsMobile();

  if (!isMobile) return null;

  return (
    <a
      href="tel:+94713012012"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-elegant hover:shadow-glow transition-all duration-300 hover:scale-110 active:scale-95"
      aria-label="Call us now"
    >
      <Phone className="w-6 h-6" />
    </a>
  );
};
