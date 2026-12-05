import { ExternalLink } from "lucide-react";

const AsFeaturedIn = () => {
  return (
    <section className="py-12 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
            As <span className="text-accent">Featured</span> In
          </h2>
          <p className="text-white/60 font-body text-sm">
            Pro Realtors Academy in the news
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-8">
          <a
            href="https://www.newswire.lk/2025/09/06/pro-realtors-academy-holds-inaugural-certificate-awarding-ceremony-of-sri-lankas-first-real-estate-course/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/30 transition-all duration-300 min-w-[180px]"
          >
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-xl text-white group-hover:text-accent transition-colors">
                NewsWire
              </span>
              <span className="text-accent text-sm font-body">.lk</span>
            </div>
            <p className="text-white/60 text-xs font-body text-center max-w-[180px]">
              Inaugural Certificate Ceremony
            </p>
            <span className="inline-flex items-center gap-1 text-accent text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              Read Article <ExternalLink size={12} />
            </span>
          </a>
          
          <a
            href="https://bizenglish.adaderana.lk/pro-realtors-academy-holds-inaugural-certificate-awarding-ceremony-of-sri-lankas-first-real-estate-course/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/30 transition-all duration-300 min-w-[180px]"
          >
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-xl text-white group-hover:text-accent transition-colors">
                Ada Derana
              </span>
              <span className="text-accent text-sm font-body">Biz</span>
            </div>
            <p className="text-white/60 text-xs font-body text-center max-w-[180px]">
              Inaugural Certificate Ceremony
            </p>
            <span className="inline-flex items-center gap-1 text-accent text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              Read Article <ExternalLink size={12} />
            </span>
          </a>
          
          <a
            href="https://www.dailymirror.lk/business-news/Pro-Realtors-Academy-holds-inaugural-certificate-awarding-ceremony/273-318052"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/30 transition-all duration-300 min-w-[180px]"
          >
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-xl text-white group-hover:text-accent transition-colors">
                Daily Mirror
              </span>
            </div>
            <p className="text-white/60 text-xs font-body text-center max-w-[180px]">
              Certificate Awarding Ceremony
            </p>
            <span className="inline-flex items-center gap-1 text-accent text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              Read Article <ExternalLink size={12} />
            </span>
          </a>
        </div>
        
        <div className="mt-8 text-center">
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-accent font-body text-sm hover:underline"
          >
            View All News & Stories <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AsFeaturedIn;
