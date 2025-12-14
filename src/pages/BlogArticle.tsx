import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { ArrowLeft } from "lucide-react";

type BlogArticle = Tables<"blog_articles">;

const BlogArticlePage = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState<BlogArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      const { data } = await supabase
        .from("blog_articles")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      setArticle(data);
      setLoading(false);
    };

    if (slug) {
      fetchArticle();
    }
  }, [slug]);

  if (loading) {
    return (
      <Layout>
        <section className="min-h-screen pt-32 pb-24">
          <div className="container-wide text-center">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </section>
      </Layout>
    );
  }

  if (!article) {
    return (
      <Layout>
        <section className="min-h-screen pt-32 pb-24">
          <div className="container-wide text-center">
            <h1 className="text-display-md mb-4">Article not found</h1>
            <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
              ← Back to Journal
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <article>
        <section className="pt-32 md:pt-40 pb-8 bg-background">
          <div className="container-wide max-w-3xl">
            <AnimatedSection>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
              >
                <ArrowLeft size={16} />
                Back to Journal
              </Link>
              <p className="text-body-sm text-muted-foreground mb-4">
                {new Date(article.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                {article.author && ` · ${article.author}`}
              </p>
              <h1 className="text-display-lg mb-6">{article.title}</h1>
              {article.excerpt && (
                <p className="text-body-lg text-muted-foreground">{article.excerpt}</p>
              )}
            </AnimatedSection>
          </div>
        </section>

        {article.image && (
          <section className="pb-12">
            <div className="container-wide">
              <AnimatedSection delay={100}>
                <div className="aspect-[21/9] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </AnimatedSection>
            </div>
          </section>
        )}

        <section className="section-padding">
          <div className="container-wide max-w-3xl">
            <AnimatedSection delay={200}>
              <div className="prose prose-lg max-w-none text-foreground">
                {article.content.split("\n").map((paragraph, index) => (
                  <p key={index} className="mb-6 text-body-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </article>
    </Layout>
  );
};

export default BlogArticlePage;
