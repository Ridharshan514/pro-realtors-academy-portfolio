const WebinarSection = () => {
  return (
    <section id="webinar" className="py-6 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-3 sm:mb-4">
            Watch Our Intro Webinar
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-body">
            A Glimpse Into Our Learning Experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-lg sm:rounded-2xl overflow-hidden border border-accent shadow-gold">
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/adv5gaBoYGY?rel=0&modestbranding=1"
                title="Pro Realtors Academy Intro Webinar"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 sm:mt-10">
          <a 
            href="https://wa.me/94712012707?text=Hi,%20how%20can%20I%20join%20the%20Introduction%20Webinar?"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent text-black px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-body font-semibold text-base sm:text-lg hover:bg-accent/90 transition-all shadow-gold min-h-[48px]"
            aria-label="Join free webinar via WhatsApp"
          >
            Join Free Webinar
          </a>
        </div>
      </div>
    </section>
  );
};

export default WebinarSection;
