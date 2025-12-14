import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

type BlogArticle = Tables<"blog_articles">;

const Blog = () => {
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      const { data } = await supabase
        .from("blog_articles")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });

      setArticles(data || []);
      setLoading(false);
    };

    fetchArticles();
  }, []);

  return (
    <Layout>
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 bg-background">
        <div className="container-wide">
          <AnimatedSection>
            <h1 className="text-display-xl mb-6">Journal</h1>
            <p className="text-body-lg text-muted-foreground max-w-2xl">
              Thoughts on architecture, design, and building in Nigeria.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-wide">
          {loading ? (
            <p className="text-muted-foreground">Loading articles...</p>
          ) : articles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No articles yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <AnimatedSection key={article.id} delay={index * 100}>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="group block bg-background border border-border hover:border-foreground transition-colors"
                  >
                    {article.image && (
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <p className="text-body-sm text-muted-foreground mb-2">
                        {new Date(article.created_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <h2 className="text-display-sm mb-3 group-hover:opacity-70 transition-opacity">
                        {article.title}
                      </h2>
                      {article.excerpt && (
                        <p className="text-body text-muted-foreground line-clamp-3">
                          {article.excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
