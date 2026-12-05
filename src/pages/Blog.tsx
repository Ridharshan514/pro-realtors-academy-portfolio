import { getBlogImage } from "@/data/blogImages";
import { SEO } from "@/components/SEO";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { blogPosts, getLatestPosts, type BlogPost } from "@/data/blogPosts";
import { Calendar, User, ArrowRight, Sparkles, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { BlogShareButtons } from "@/components/BlogShareButtons";

// Fade-in animation hook
const useFadeInOnScroll = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

// Blog Card Component with fade-in
const BlogCard = ({ post, image, index }: { post: BlogPost; image: string; index: number }) => {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <article
      ref={ref}
      className={`group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(231,201,111,0.15)] ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ 
        transitionDelay: `${index * 100}ms`,
        transitionProperty: "opacity, transform, border-color, box-shadow"
      }}
    >
      {/* Image Container */}
      <Link to={`/blog/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={post.imageAlt}
          decoding="async"
          loading="lazy"
          width="600"
          height="375"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-accent text-black px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
          {post.category}
        </span>

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/20 backdrop-blur-[2px]">
          <span className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
            Read Article <ArrowRight size={16} />
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 lg:p-7">
        {/* Meta Info */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={13} className="text-accent" />
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
          <span className="flex items-center gap-1.5">
            <User size={13} className="text-accent" />
            {post.author}
          </span>
        </div>

        {/* Title */}
        <Link to={`/blog/${post.slug}`}>
          <h2 className="text-lg lg:text-xl font-display font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300 line-clamp-2 leading-tight">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-muted-foreground font-body text-sm mb-5 line-clamp-2 leading-relaxed">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-5 border-t border-border/30">
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-accent font-bold text-sm hover:gap-3 transition-all duration-300"
          >
            Read More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>

          <BlogShareButtons
            url={`https://www.prorealtorsacademy.com/blog/${post.slug}`}
            title={post.title}
            compact
          />
        </div>
      </div>
    </article>
  );
};

const Blog = () => {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const posts = getLatestPosts(blogPosts.length);


  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Pro Realtors Academy Blog - Real Estate Course in Sri Lanka",
    description: "Expert insights on real estate, real estate course training, and property career tips in Sri Lanka. Government approved, TVEC registered real estate education.",
    url: "https://www.prorealtorsacademy.com/blog",
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: "Pro Realtors Academy",
      url: "https://www.prorealtorsacademy.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.prorealtorsacademy.com/favicon.png",
      },
    },
    about: {
      "@type": "Thing",
      name: "Real Estate Course in Sri Lanka"
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      url: `https://www.prorealtorsacademy.com/blog/${post.slug}`,
      datePublished: post.date,
      keywords: post.keywords,
      author: {
        "@type": "Organization",
        name: post.author,
      },
    })),
  };

  // Get featured post (pinned) — fall back to latest
  const FEATURED_SLUG = "pro-realtors-academy-makes-history-first-real-estate-graduates-sri-lanka";
  const featuredPost = posts.find((p) => p.slug === FEATURED_SLUG) || posts[0];
  const regularPosts = posts.filter((p) => p.slug !== featuredPost.slug);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Real Estate Blogs Sri Lanka"
        description="Read real estate blogs, academy news and property podcasts from Pro Realtors Academy. Explore training tips and career insights in Sri Lanka."
        canonical="/blog"
        keywords="real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, real estate training tips, property career"
        structuredData={structuredData}
      />

      <StickyNav />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-black text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.03] rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-5 py-2.5 mb-8 animate-fade-in">
              <BookOpen size={16} className="text-accent" />
              <span className="text-accent text-sm font-bold tracking-wide">Latest Insights & News</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 animate-fade-in leading-tight"
              style={{ animationDelay: "0.1s" }}
            >
              Real Estate Course <span className="text-accent">Insights</span>
              <br className="hidden sm:block" /> & Training Tips
            </h1>
            <p
              className="text-lg lg:text-xl text-white/70 font-body max-w-2xl mx-auto animate-fade-in leading-relaxed"
              style={{ animationDelay: "0.2s" }}
            >
              Expert articles on real estate courses in Sri Lanka, government approved certification, career guidance, and property market trends.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10">
              <Sparkles size={20} className="text-accent" />
              <span className="text-accent font-display font-bold text-sm uppercase tracking-widest">Featured Article</span>
              <div className="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
            </div>

            <article className="group relative bg-card rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-border/50 hover:border-accent/30 transition-all duration-700">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Featured Image */}
                <Link to={`/blog/${featuredPost.slug}`} className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                  <img
                    src={getBlogImage(featuredPost)}
                    alt={featuredPost.imageAlt}
                    width="800"
                    height="600"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                  <span className="absolute top-6 left-6 bg-accent text-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                    {featuredPost.category}
                  </span>
                </Link>

                {/* Content */}
                <div className="p-8 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-5">
                    <span className="flex items-center gap-2">
                      <Calendar size={15} className="text-accent" />
                      {new Date(featuredPost.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="flex items-center gap-2">
                      <User size={15} className="text-accent" />
                      {featuredPost.author}
                    </span>
                  </div>

                  <Link to={`/blog/${featuredPost.slug}`}>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-5 group-hover:text-accent transition-colors duration-500 leading-tight">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="text-muted-foreground font-body text-base lg:text-lg mb-8 line-clamp-3 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                    <Link
                      to={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center justify-center gap-2 bg-accent text-black px-7 py-3.5 rounded-xl font-bold hover:bg-accent/90 hover:gap-3 transition-all duration-300 shadow-lg shadow-accent/20"
                    >
                      Read Full Article <ArrowRight size={18} />
                    </Link>

                    <BlogShareButtons url={`https://www.prorealtorsacademy.com/blog/${featuredPost.slug}`} title={featuredPost.title} />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <BookOpen size={20} className="text-accent" />
            <span className="text-accent font-display font-bold text-sm uppercase tracking-widest">More Articles</span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {regularPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} image={getBlogImage(post)} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(231,201,111,0.12),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(231,201,111,0.08),transparent_50%)]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-5">
            Ready to Start Your <span className="text-accent">Real Estate Career</span>?
          </h2>
          <p className="text-white/60 font-body mb-10 max-w-2xl mx-auto text-lg">
            Enroll in Sri Lanka's only government approved, registered real estate course and transform your future.
          </p>
          <button
            onClick={() => setEnrollModalOpen(true)}
            className="bg-accent text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-xl shadow-accent/25"
          >
            Enroll Now
          </button>
        </div>
      </section>

      <MinimalFooter onEnrollClick={() => setEnrollModalOpen(true)} />
      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />
    </div>
  );
};

export default Blog;
