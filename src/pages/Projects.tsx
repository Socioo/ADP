import { Layout } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { projects as staticProjects } from "@/data/projects";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

type DBProject = Tables<"projects">;

const categories = ["All", "Residential", "Commercial", "Interior"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [dbProjects, setDbProjects] = useState<DBProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (data && data.length > 0) {
        setDbProjects(data);
      }
      setIsLoading(false);
    };

    fetchProjects();
  }, []);

  // Use database projects if available, otherwise fall back to static
  const projects = dbProjects.length > 0 
    ? dbProjects.map(p => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        type: p.type,
        location: p.location,
        image: p.image || "",
        description: p.description || "",
        concept: p.concept || "",
        materials: p.materials || "",
        outcome: p.outcome || "",
        images: p.images || [],
      }))
    : staticProjects;

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.type === activeCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 bg-background">
        <div className="container-wide">
          <AnimatedSection>
            <h1 className="text-display-xl mb-6">Projects</h1>
            <p className="text-body-lg text-muted-foreground max-w-2xl">
              A curated selection of our work across residential, commercial, 
              and concept design.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-8 bg-background border-b border-border">
        <div className="container-wide">
          <div className="flex flex-wrap gap-4 md:gap-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "text-body-sm transition-opacity duration-300",
                  activeCategory === category
                    ? "opacity-100"
                    : "opacity-40 hover:opacity-70"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          {isLoading ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">Loading projects...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    {...project}
                    index={index}
                  />
                ))}
              </div>
              
              {filteredProjects.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">
                    No projects found in this category.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
