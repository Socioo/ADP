import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, projects as staticProjects } from "@/data/projects";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { ArrowLeft, ArrowRight } from "lucide-react";

type DBProject = Tables<"projects">;

interface Project {
  id: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  image: string;
  description: string;
  concept: string;
  materials: string;
  outcome: string;
  images: string[];
}

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      // First try to fetch from database
      const { data: dbProjects } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (dbProjects && dbProjects.length > 0) {
        const projects = dbProjects.map((p: DBProject) => ({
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
        }));
        
        setAllProjects(projects);
        const found = projects.find((p) => p.slug === slug);
        setProject(found || null);
      } else {
        // Fall back to static data
        setAllProjects(staticProjects);
        const found = getProjectBySlug(slug || "");
        setProject(found || null);
      }
      
      setIsLoading(false);
    };

    fetchProject();
  }, [slug]);

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-32 md:pt-40 section-padding bg-background">
          <div className="container-wide text-center">
            <p className="text-muted-foreground">Loading project...</p>
          </div>
        </section>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout>
        <section className="pt-32 md:pt-40 section-padding bg-background">
          <div className="container-wide text-center">
            <h1 className="text-display-lg mb-6">Project Not Found</h1>
            <Button asChild>
              <Link to="/projects">Back to Projects</Link>
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <Layout>
      {/* Hero Image */}
      <section className="pt-20 md:pt-24">
        <div className="aspect-[16/9] md:aspect-[21/9] w-full">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Project Info */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
            <AnimatedSection className="lg:col-span-2">
              <Link 
                to="/projects" 
                className="inline-flex items-center gap-2 text-body-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
              >
                <ArrowLeft size={16} /> Back to Projects
              </Link>
              
              <h1 className="text-display-lg mb-6">{project.title}</h1>
              <p className="text-body-lg text-muted-foreground mb-12">
                {project.description}
              </p>

              <div className="space-y-8">
                {project.concept && (
                  <div>
                    <h3 className="font-display text-xl mb-3">Concept</h3>
                    <p className="text-muted-foreground">{project.concept}</p>
                  </div>
                )}
                {project.materials && (
                  <div>
                    <h3 className="font-display text-xl mb-3">Materials & Form</h3>
                    <p className="text-muted-foreground">{project.materials}</p>
                  </div>
                )}
                {project.outcome && (
                  <div>
                    <h3 className="font-display text-xl mb-3">Outcome</h3>
                    <p className="text-muted-foreground">{project.outcome}</p>
                  </div>
                )}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="lg:sticky lg:top-32 space-y-6">
                <div className="border-t border-border pt-4">
                  <span className="text-body-sm text-muted-foreground">Type</span>
                  <p className="font-display text-lg mt-1">{project.type}</p>
                </div>
                <div className="border-t border-border pt-4">
                  <span className="text-body-sm text-muted-foreground">Location</span>
                  <p className="font-display text-lg mt-1">{project.location}</p>
                </div>
                <div className="pt-8">
                  <Button asChild className="w-full">
                    <Link to="/contact">Discuss Your Project</Link>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      {project.images.length > 1 && (
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <AnimatedSection>
              <h2 className="text-display-md mb-12">Gallery</h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.images.map((image, index) => (
                <AnimatedSection key={index} delay={index * 100}>
                  <div className="aspect-[4/3] bg-secondary overflow-hidden">
                    <img
                      src={image}
                      alt={`${project.title} - Image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="py-12 border-t border-border bg-background">
        <div className="container-wide">
          <div className="flex justify-between items-center">
            {prevProject ? (
              <Link 
                to={`/projects/${prevProject.slug}`}
                className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-body-sm">Previous</span>
              </Link>
            ) : (
              <div />
            )}
            
            {nextProject && (
              <Link 
                to={`/projects/${nextProject.slug}`}
                className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="text-body-sm">Next</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;
