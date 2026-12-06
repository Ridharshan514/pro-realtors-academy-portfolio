import NotFound from "./NotFound";
import { pageUrl } from "@/utils/seoPolicy";
import { getBlogImage } from "@/data/blogImages";
import { sanitizeBlogHtml } from "@/utils/sanitizeHtml";
import { useParams, Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { getBlogPostBySlug, getLatestPosts } from "@/data/blogPosts";
import { Calendar, User, ArrowLeft, ArrowRight, ExternalLink, Clock, Share2, BookOpen } from "lucide-react";
import { useState, useEffect } from "react";
import { EnrollmentModal } from "@/components/EnrollmentModal";
import { SocialShareButtons } from "@/components/SocialShareButtons";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, [slug]);

  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const relatedPosts = getLatestPosts(4).filter((p) => p.slug !== slug).slice(0, 3);


  if (!post) {
    return <NotFound />;
  }

  // Estimate reading time
  const wordCount = post.content.replace(/<[^>]*>/g, "").split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const featuredImage = getBlogImage(post);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: pageUrl(featuredImage),
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
      url: "https://www.prorealtorsacademy.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Pro Realtors Academy",
      logo: {
        "@type": "ImageObject",
        url: "https://www.prorealtorsacademy.com/favicon.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.prorealtorsacademy.com/blog/${post.slug}`,
    },
    keywords: post.keywords,
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.prorealtorsacademy.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blogs",
        item: "https://www.prorealtorsacademy.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.prorealtorsacademy.com/blog/${post.slug}`,
      },
    ],
  };


  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={post.title}
        description={post.metaDescription}
        canonical={`/blog/${post.slug}`}
        keywords={post.keywords}
        ogType="article"
        structuredData={[structuredData, breadcrumbData]}
      />

      <StickyNav />

      {/* Hero Section with Featured Image */}
      <section className="pt-20 lg:pt-24 bg-black text-white relative overflow-hidden min-h-[50vh] lg:min-h-[60vh] flex items-end">
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0">
          <img 
            src={featuredImage} 
            alt={post.imageAlt || post.title} 
            className={`w-full h-full object-cover transition-all duration-1000 ${isVisible ? 'scale-100 opacity-40' : 'scale-110 opacity-0'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-accent/5 rounded-full blur-2xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative pb-12 lg:pb-16">
          <div className={`max-w-4xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Breadcrumb */}
            <nav className="mb-6 lg:mb-8" aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-white/60">
                <li>
                  <Link to="/" className="hover:text-accent transition-colors duration-300">
                    Home
                  </Link>
                </li>
                <li className="text-white/30">/</li>
                <li>
                  <Link to="/blog" className="hover:text-accent transition-colors duration-300">
                    Blogs
                  </Link>
                </li>
                <li className="text-white/30">/</li>
                <li className="text-accent truncate max-w-[200px] sm:max-w-[300px]">{post.title}</li>
              </ol>
            </nav>

            {/* Category Badge */}
            <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <span className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent/80 text-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-4 lg:mb-6 shadow-lg shadow-accent/30">
                <BookOpen size={14} />
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold mb-6 lg:mb-8 leading-tight transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className={`flex flex-wrap items-center gap-4 sm:gap-6 text-white/70 font-body transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm">
                <Calendar size={16} className="text-accent" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm">
                <User size={16} className="text-accent" />
                {post.author}
              </span>
              <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm">
                <Clock size={16} className="text-accent" />
                {readingTime} min read
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Article Content */}
      <article className="py-10 lg:py-16 bg-background relative">
        {/* Decorative Side Elements */}
        <div className="hidden lg:block absolute left-8 top-32 w-px h-64 bg-gradient-to-b from-accent/30 via-accent/10 to-transparent" />
        <div className="hidden lg:block absolute right-8 top-48 w-px h-48 bg-gradient-to-b from-accent/20 via-accent/5 to-transparent" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Article intro spacing */}
            <div className="mb-8 lg:mb-10" />

            {/* Article Body */}
            <div
              className={`article-content transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
              dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }}
            />

            {/* YouTube Video Embed */}
            {post.youtubeId && (
              <div className="mt-10 lg:mt-14">
                <div className="relative w-full overflow-hidden rounded-2xl border border-accent/20 shadow-2xl shadow-black/40" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${post.youtubeId}`}
                    title={post.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              </div>
            )}

            {/* External Source Link */}
            {post.externalLink && post.externalSource && (
              <div className="mt-12 lg:mt-16 p-6 lg:p-8 bg-gradient-to-br from-accent/15 via-accent/10 to-accent/5 rounded-2xl border border-accent/30 relative overflow-hidden group hover:border-accent/50 transition-all duration-500">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-bl-full" />
                
                <p className="text-sm text-muted-foreground mb-3 font-medium uppercase tracking-wider">Originally Featured In</p>
                <a
                  href={post.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-accent font-bold text-lg lg:text-xl hover:gap-4 transition-all duration-300"
                >
                  Read on {post.externalSource} 
                  <span className="p-2 bg-accent/20 rounded-full group-hover:bg-accent/30 transition-colors">
                    <ExternalLink size={18} />
                  </span>
                </a>
              </div>
            )}

            {/* Share & Navigation */}
            <div className="mt-12 lg:mt-16 pt-8 lg:pt-10 border-t-2 border-border/50">
              <div className="flex flex-col gap-6">
                {/* Share Section */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 bg-secondary/30 rounded-2xl border border-border/50">
                  <span className="flex items-center gap-2 text-foreground font-semibold">
                    <Share2 size={18} className="text-accent" />
                    Share this article:
                  </span>
                  <SocialShareButtons
                    url={`https://www.prorealtorsacademy.com/blog/${post.slug}`}
                    title={post.title}
                    description={post.metaDescription}
                  />
                </div>

                {/* Back to Blogs */}
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-3 text-muted-foreground hover:text-accent font-semibold hover:gap-4 transition-all duration-300 group w-fit"
                >
                  <span className="p-2 bg-secondary rounded-full group-hover:bg-accent/20 transition-colors">
                    <ArrowLeft size={18} />
                  </span>
                  Back to All Articles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 lg:py-20 bg-gradient-to-b from-secondary/30 via-secondary/50 to-secondary/30 relative overflow-hidden">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(231,201,111,0.06),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(231,201,111,0.04),transparent_50%)]" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-10 lg:mb-14">
              <span className="text-accent text-sm font-bold uppercase tracking-widest mb-3 block">Continue Reading</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground">
                Related <span className="text-accent">Articles</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {relatedPosts.map((relatedPost, index) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.slug}`}
                  className="group bg-card rounded-2xl border border-border/50 hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={getBlogImage(relatedPost)}
                      loading="lazy"
                      decoding="async"
                      width="600"
                      height="338"
                      alt={relatedPost.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-xs text-white bg-accent/90 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                      {relatedPost.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 lg:p-6">
                    <h3 className="text-lg font-display font-bold text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors duration-300 leading-snug">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">{relatedPost.excerpt}</p>
                    <span className="inline-flex items-center gap-2 text-accent text-sm font-bold group-hover:gap-3 transition-all duration-300">
                      Read More <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-black text-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(231,201,111,0.15),transparent_70%)]" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-2xl" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23e7c96f\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <span className="inline-block bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-6">
            Your Future Starts Here
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-display font-bold mb-5 lg:mb-6">
            Start Your <span className="text-accent">Real Estate Journey</span> Today
          </h2>
          <p className="text-white/60 font-body mb-8 lg:mb-10 max-w-2xl mx-auto text-base lg:text-lg leading-relaxed">
            Join Sri Lanka's premier TVEC approved real estate course and become a certified property professional with industry-recognized credentials.
          </p>
          <button
            onClick={() => setEnrollModalOpen(true)}
            className="group bg-gradient-to-r from-accent to-accent/90 text-black px-8 lg:px-12 py-4 lg:py-5 rounded-xl font-bold text-base lg:text-lg hover:shadow-2xl hover:shadow-accent/40 transition-all duration-500 hover:scale-105"
          >
            <span className="flex items-center gap-3">
              Enroll Now
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </section>

      <MinimalFooter onEnrollClick={() => setEnrollModalOpen(true)} />
      <EnrollmentModal open={enrollModalOpen} onOpenChange={setEnrollModalOpen} />

      {/* Article Content Styles */}
      <style>{`
        .article-content {
          font-family: 'Inter', sans-serif;
          color: hsl(var(--muted-foreground));
          font-size: 1.125rem;
          line-height: 1.9;
        }
        
        .article-content h2 {
          font-family: 'Montserrat', sans-serif;
          color: hsl(var(--foreground));
          font-weight: 700;
          font-size: 1.75rem;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          padding-left: 1.25rem;
          border-left: 4px solid hsl(var(--accent));
          position: relative;
        }
        
        .article-content h2::before {
          content: '';
          position: absolute;
          left: 0;
          top: -0.5rem;
          bottom: -0.5rem;
          width: 4px;
          background: linear-gradient(to bottom, hsl(var(--accent)), hsl(var(--accent) / 0.3));
          border-radius: 2px;
        }
        
        .article-content h3 {
          font-family: 'Montserrat', sans-serif;
          color: hsl(var(--accent));
          font-weight: 600;
          font-size: 1.375rem;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }
        
        .article-content p {
          margin-bottom: 1.75rem;
          text-align: justify;
        }
        
        .article-content strong {
          color: hsl(var(--foreground));
          font-weight: 600;
        }
        
        .article-content ul,
        .article-content ol {
          margin: 1.5rem 0;
          padding-left: 1.5rem;
        }
        
        .article-content li {
          margin-bottom: 0.75rem;
          padding-left: 0.5rem;
          position: relative;
        }
        
        .article-content ul li::marker {
          color: hsl(var(--accent));
        }
        
        .article-content ol li::marker {
          color: hsl(var(--accent));
          font-weight: 600;
        }
        
        .article-content blockquote {
          margin: 2.5rem 0;
          padding: 1.5rem 2rem;
          border-left: 4px solid hsl(var(--accent));
          background: linear-gradient(to right, hsl(var(--accent) / 0.08), transparent);
          border-radius: 0 1rem 1rem 0;
          font-style: italic;
          color: hsl(var(--foreground) / 0.85);
          position: relative;
        }
        
        .article-content blockquote::before {
          content: '"';
          position: absolute;
          top: -0.5rem;
          left: 1rem;
          font-size: 4rem;
          color: hsl(var(--accent) / 0.3);
          font-family: Georgia, serif;
          line-height: 1;
        }
        
        .article-content a {
          color: hsl(var(--accent));
          text-decoration: none;
          font-weight: 500;
          border-bottom: 1px solid hsl(var(--accent) / 0.3);
          transition: all 0.3s ease;
        }
        
        .article-content a:hover {
          border-bottom-color: hsl(var(--accent));
        }
        
        .article-content em {
          color: hsl(var(--muted-foreground));
        }
        
        .article-content img {
          border-radius: 1rem;
          margin: 2rem 0;
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.2);
        }
        
        .article-content figure.blog-image {
          margin: 2.5rem 0;
          text-align: center;
        }
        
        .article-content figure.blog-image img {
          width: 100%;
          max-width: 100%;
          height: auto;
          border-radius: 1rem;
          margin: 0;
          box-shadow: 0 20px 50px -15px rgba(0, 0, 0, 0.25);
        }
        
        .article-content figure.blog-image figcaption {
          margin-top: 1rem;
          font-size: 0.9rem;
          color: hsl(var(--muted-foreground));
          font-style: italic;
          text-align: center;
        }
        
        .article-content hr {
          margin: 3rem 0;
          border: none;
          height: 1px;
          background: linear-gradient(to right, transparent, hsl(var(--border)), transparent);
        }
        
        @media (min-width: 1024px) {
          .article-content {
            font-size: 1.1875rem;
          }
          
          .article-content h2 {
            font-size: 2rem;
          }
          
          .article-content h3 {
            font-size: 1.5rem;
          }
        }
        
        @media (max-width: 640px) {
          .article-content {
            font-size: 1rem;
            line-height: 1.8;
          }
          
          .article-content h2 {
            font-size: 1.5rem;
            padding-left: 1rem;
          }
          
          .article-content h3 {
            font-size: 1.25rem;
          }
          
          .article-content blockquote {
            padding: 1rem 1.25rem;
            margin: 1.5rem 0;
          }
          
          .article-content blockquote::before {
            font-size: 3rem;
            top: -0.25rem;
            left: 0.5rem;
          }
          
          .article-content p {
            text-align: left;
          }
        }
      `}</style>
    </div>
  );
};

export default BlogPost;
