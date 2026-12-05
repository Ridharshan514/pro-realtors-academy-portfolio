import { useEffect } from 'react';

/**
 * Hook that applies Christmas effects to UI elements
 * - Adds glow effect to primary buttons
 * - Adds frost effect to cards
 * - Adds sparkle effect to headings on scroll
 */
export const useChristmasEffects = () => {
  useEffect(() => {
    // Add glow effect to primary buttons
    const applyButtonEffects = () => {
      const buttons = document.querySelectorAll(
        'button[class*="bg-primary"], button[class*="bg-gold"], a[class*="bg-primary"], a[class*="bg-gold"], .btn-primary'
      );
      buttons.forEach((btn) => {
        if (!btn.classList.contains('christmas-btn-glow')) {
          btn.classList.add('christmas-btn-glow');
        }
      });
    };

    // Add frost effect to cards
    const applyCardEffects = () => {
      const cards = document.querySelectorAll(
        '.card, [class*="Card"], [class*="glass"], [class*="bg-card"], [class*="rounded-xl"][class*="bg-"], [class*="rounded-2xl"][class*="bg-"]'
      );
      cards.forEach((card) => {
        if (!card.classList.contains('christmas-frost') && !card.closest('nav')) {
          card.classList.add('christmas-frost');
        }
      });
    };

    // Add sparkle effect to headings with Intersection Observer
    const applySparkleEffects = () => {
      const headings = document.querySelectorAll('h1, h2, h3');
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('christmas-sparkle', 'in-view');
            }
          });
        },
        { threshold: 0.5, rootMargin: '-50px' }
      );

      headings.forEach((heading) => {
        if (!heading.classList.contains('christmas-sparkle')) {
          heading.classList.add('christmas-sparkle');
          observer.observe(heading);
        }
      });

      return observer;
    };

    // Initial application
    applyButtonEffects();
    applyCardEffects();
    const observer = applySparkleEffects();

    // Re-apply on DOM changes (for dynamic content)
    const mutationObserver = new MutationObserver(() => {
      applyButtonEffects();
      applyCardEffects();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
};

export default useChristmasEffects;
