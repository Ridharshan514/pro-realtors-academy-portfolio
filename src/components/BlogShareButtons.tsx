import { Facebook, Linkedin, Twitter } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

interface BlogShareButtonsProps {
  url: string;
  title: string;
  compact?: boolean;
}

export const BlogShareButtons = ({ url, title, compact = false }: BlogShareButtonsProps) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      name: "Facebook",
      icon: <Facebook size={compact ? 14 : 16} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      hoverBg: "hover:bg-[#1877F2]"
    },
    {
      name: "LinkedIn",
      icon: <Linkedin size={compact ? 14 : 16} />,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
      hoverBg: "hover:bg-[#0A66C2]"
    },
    {
      name: "Twitter",
      icon: <Twitter size={compact ? 14 : 16} />,
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      hoverBg: "hover:bg-[#1DA1F2]"
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp size={compact ? 14 : 16} />,
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      hoverBg: "hover:bg-[#25D366]"
    }
  ];

  if (compact) {
    return (
      <div className="flex items-center gap-1.5">
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-7 h-7 flex items-center justify-center rounded-full bg-muted/50 text-muted-foreground hover:text-white transition-all duration-300 ${link.hoverBg}`}
            aria-label={`Share on ${link.name}`}
            onClick={(e) => e.stopPropagation()}
          >
            {link.icon}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground font-body hidden sm:inline">Share:</span>
      <div className="flex items-center gap-2">
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-8 h-8 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-white transition-all duration-300 ${link.hoverBg}`}
            aria-label={`Share on ${link.name}`}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  );
};
