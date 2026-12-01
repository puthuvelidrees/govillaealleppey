import { useParams, Link, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { Calendar, Clock, ArrowLeft, ArrowRight, Tag } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/businessInfo";
import { breadcrumb, setJsonLd } from "@/lib/schema";
import { BookingModal } from "@/components/BookingModal";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sailboat } from "lucide-react";
import { packages } from "@/data/packages";
import { packageEnquiryUrl } from "@/lib/whatsapp";

// Each post links to the tour it is most about; others fall back to the classic 2-hour ride.
const RELATED_PACKAGE: Record<string, string> = {
  "alleppey-sunset-cruise-guide": "sunset-boat-ride",
  "kuttanadu-hidden-canals-guide": "kuttanadu-village-tour",
  "places-to-visit-in-alleppey-one-day-itinerary": "kuttanadu-village-tour",
  "best-time-to-visit-alleppey-backwaters": "sunrise-photography-tour",
};
export const relatedPackageFor = (postSlug: string) =>
  packages.find((p) => p.slug === (RELATED_PACKAGE[postSlug] ?? "2-hour-shikara-ride")) ?? packages[0];

function BlogBookingCta({ postSlug }: { postSlug: string }) {
  const pkg = relatedPackageFor(postSlug);
  return (
    <aside className="my-12 rounded-2xl border border-gold/40 bg-secondary p-6 md:p-8 shadow-sm">
      <div className="flex items-center gap-2 text-gold text-xs font-semibold tracking-widest uppercase mb-3">
        <Sailboat size={16} /> Foldable-Roof Shikara
      </div>
      <h3 className="heading-premium text-xl md:text-2xl mb-3">
        Want to Explore the Narrow Kuttanadu Canals Houseboats Can't Reach?
      </h3>
      <p className="text-muted-foreground body-refined mb-6">
        Cruise under low village bridges on our 100% private Foldable-Roof Shikara starting near Raja Tea Shop,
        Pallathuruthy. Packages from ₹1,000 per boat (up to 7 guests).
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <BookingModal
          trigger={
            <Button size="lg" className="bg-gold hover:bg-gold-light text-jet-black font-semibold">
              Book Your Ride Now
            </Button>
          }
        />
        <Button asChild size="lg" variant="outline" className="border-primary text-primary font-semibold">
          <a href={packageEnquiryUrl(pkg.name)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> Enquire about this tour on WhatsApp
          </a>
        </Button>
        <Button asChild size="lg" variant="link" className="text-primary font-semibold">
          <Link to={`/packages/${pkg.slug}`}>View {pkg.name} <ArrowRight size={16} /></Link>
        </Button>
      </div>
    </aside>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    if (!post) return;

    document.title = post.metaTitle;

    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", post.metaDescription);
    setMeta("og:title", post.metaTitle, "property");
    setMeta("og:description", post.metaDescription, "property");
    setMeta("og:type", "article", "property");
    setMeta("og:url", `https://govillagealleppey.com/blog/${post.slug}`, "property");
    setMeta("og:image", `https://govillagealleppey.com${post.image}`, "property");
    setMeta("article:published_time", post.date, "property");
    setMeta("article:author", post.author, "property");

    // JSON-LD Article schema
    const jsonLd = {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      image: `https://govillagealleppey.com${post.image}`,
      datePublished: post.date,
      author: {
        "@type": "Organization",
        name: BUSINESS_INFO.name,
        url: "https://govillagealleppey.com",
      },
      publisher: {
        "@type": "Organization",
        name: BUSINESS_INFO.name,
        logo: {
          "@type": "ImageObject",
          url: "https://govillagealleppey.com/favicon.jpeg",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `https://govillagealleppey.com/blog/${post.slug}`,
      },
    };

    const removeJsonLd = setJsonLd("blog", {
      "@context": "https://schema.org",
      "@graph": [
        jsonLd,
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]),
      ],
    });

    return () => {
      document.title = "Alleppey Shikara Boating & Foldable-Roof Canal Tour | From ₹1,000/Hr – GoVillage Alleppey (Alappuzha)";
      removeJsonLd();
    };
  }, [post]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const currentIndex = blogPosts.findIndex((p) => p.id === post.id);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const renderContent = (block: string) => {
    const lines = block.split("\n");
    const tableRows = lines.filter((l) => l.startsWith("|") && !/^\|[\s:|-]+\|?$/.test(l));
    const cells = (l: string) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    const firstTable = lines.findIndex((l) => l.startsWith("|"));
    return lines.map((line, i) => {
      if (line.startsWith("|")) {
        if (i !== firstTable || tableRows.length === 0) return null;
        const [head, ...body] = tableRows;
        return (
          <div key={i} className="my-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-secondary">
                <tr>{cells(head).map((c, j) => <th key={j} className="px-4 py-3 font-semibold text-foreground">{c}</th>)}</tr>
              </thead>
              <tbody>
                {body.map((r, k) => (
                  <tr key={k} className="border-t border-border">
                    {cells(r).map((c, j) => <td key={j} className="px-4 py-3 text-muted-foreground">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h2 key={i} className="heading-premium text-2xl md:text-3xl mt-10 mb-4">
            {line.replace("## ", "")}
          </h2>
        );
      }
      if (line.startsWith("### ")) {
        return (
          <h3 key={i} className="heading-premium text-xl mt-8 mb-3">
            {line.replace("### ", "")}
          </h3>
        );
      }
      if (line.startsWith("- ")) {
        return (
          <li key={i} className="text-muted-foreground body-refined ml-4 list-disc">
            {line.replace("- ", "")}
          </li>
        );
      }
      if (line.trim() === "") return null;
      return (
        <p key={i} className="text-muted-foreground body-refined text-lg leading-relaxed mb-4">
          {line.replace(/\*\*(.*?)\*\*/g, (_m, t) => t)}
        </p>
      );
    });
  };

  return (
    <Layout>
      {/* Hero Image */}
      <div className="relative w-full h-[40vh] md:h-[50vh]">
        <ImageWithSkeleton
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          containerClassName="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-foreground line-clamp-1">{post.title}</span>
        </nav>
      </div>

      {/* Article Content */}
      <article className="py-8 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="bg-gold/10 text-gold px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} />
                    {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} />
                    {post.readTime}
                  </span>
                </div>
                <h1 className="heading-display text-3xl md:text-4xl lg:text-5xl mb-6">
                  {post.title}
                </h1>
                <div className="divider-gold-left mb-8" />
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="prose-content">
                {post.content.map((block, i) => (
                  <div key={i}>
                    {renderContent(block)}
                    {i === Math.floor((post.content.length - 1) / 2) && <BlogBookingCta postSlug={post.slug} />}
                  </div>
                ))}
                <BlogBookingCta postSlug={post.slug} />
                {post.slug === "shikara-vs-houseboat-alleppey" && (
                  <Link to="/shikara-vs-houseboat-alleppey-price-guide" className="text-primary underline">
                    Compare current private-boat rates and booking options
                  </Link>
                )}
              </div>
            </ScrollReveal>

            {/* Tags */}
            <ScrollReveal>
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag size={16} className="text-muted-foreground" />
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-card text-muted-foreground px-3 py-1 rounded-full text-xs border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Prev/Next Navigation */}
            <div className="mt-12 pt-8 border-t border-border grid grid-cols-2 gap-4">
              {prevPost ? (
                <Link
                  to={`/blog/${prevPost.slug}`}
                  className="group flex flex-col items-start p-4 rounded-xl hover:bg-card transition-colors"
                >
                  <span className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                    <ArrowLeft size={12} /> Previous
                  </span>
                  <span className="text-sm font-medium group-hover:text-gold transition-colors line-clamp-2">
                    {prevPost.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {nextPost ? (
                <Link
                  to={`/blog/${nextPost.slug}`}
                  className="group flex flex-col items-end text-right p-4 rounded-xl hover:bg-card transition-colors"
                >
                  <span className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                    Next <ArrowRight size={12} />
                  </span>
                  <span className="text-sm font-medium group-hover:text-gold transition-colors line-clamp-2">
                    {nextPost.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
