import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export default function BlogPage() {
  useEffect(() => {
    document.title = "Blog — Alleppey Backwater Travel Guide | GoVillage Alleppey";
    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta("description", "Travel tips, guides & stories about Alleppey backwaters, shikara rides, Kuttanadu canals, and Kerala tourism. Plan your perfect backwater trip.");
    setMeta("og:title", "Blog — Alleppey Backwater Travel Guide | GoVillage Alleppey", "property");
    setMeta("og:description", "Travel tips, guides & stories about Alleppey backwaters, shikara rides, Kuttanadu canals, and Kerala tourism.", "property");
  }, []);

  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Blog & Travel Guide
            </p>
            <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl mb-6">
              Alleppey <span className="text-gradient-gold">Stories</span>
            </h1>
            <p className="text-muted-foreground text-lg body-refined">
              Tips, guides, and stories to help you plan the perfect Alleppey backwaters experience.
            </p>
            <div className="divider-gold mx-auto mt-8" />
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <Link to={`/blog/${featuredPost.slug}`} className="group block">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="relative overflow-hidden rounded-2xl img-hover-zoom">
                  <ImageWithSkeleton
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full aspect-[16/10] object-cover"
                    containerClassName="w-full aspect-[16/10] rounded-2xl"
                  />
                  <div className="absolute top-4 left-4 bg-gold text-emerald-dark px-3 py-1 rounded-full text-xs font-semibold">
                    {featuredPost.category}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} />
                      {new Date(featuredPost.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={14} />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <h2 className="heading-premium text-2xl md:text-3xl group-hover:text-gold transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground body-refined text-lg">
                    {featuredPost.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-gold font-medium group-hover:gap-3 transition-all">
                    Read More <ArrowRight size={16} className="arrow-slide" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Other Posts */}
      <section className="py-16 lg:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {otherPosts.map((post) => (
              <ScrollReveal key={post.id}>
                <Link to={`/blog/${post.slug}`} className="group block h-full">
                  <article className="bg-background rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                    <div className="relative overflow-hidden img-hover-zoom">
                      <ImageWithSkeleton
                        src={post.image}
                        alt={post.title}
                        className="w-full aspect-[16/10] object-cover"
                        containerClassName="w-full aspect-[16/10]"
                      />
                      <div className="absolute top-4 left-4 bg-gold text-emerald-dark px-3 py-1 rounded-full text-xs font-semibold">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={12} />
                          {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock size={12} />
                          {post.readTime}
                        </span>
                      </div>
                      <h2 className="heading-premium text-xl mb-3 group-hover:text-gold transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-muted-foreground text-sm line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-gold font-medium text-sm mt-4 group-hover:gap-3 transition-all">
                        Read More <ArrowRight size={14} className="arrow-slide" />
                      </span>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
