import { useEffect, useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ProjectCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects as staticProjects } from "@/data/projects";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import heroMain from "@/assets/hero-main.jpg";

type DBProject = Tables<"projects">;

const services = [
  { title: "Architectural Design", description: "Full-service design from concept to completion" },
  { title: "Real Estate Development", description: "Strategic support for property investments" },
  { title: "Diaspora Home Solutions", description: "Turnkey services for overseas clients" },
  { title: "Planning & Strategy", description: "Site analysis and development planning" },
  { title: "Design Coordination", description: "Managing design across disciplines" },
  { title: "3D Visualization", description: "Photorealistic renders and animations" },
];

const differentiators = [
  { title: "Global Standards", subtitle: "Local Insight" },
  { title: "Transparent", subtitle: "Detail-Oriented Delivery" },
  { title: "Design that Enhances", subtitle: "Property Value" },
  { title: "4 Years UK Experience", subtitle: "+ Nigeria Execution Expertise" },
];

const Index = () => {
  const [projects, setProjects] = useState(staticProjects);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);
      
      if (data && data.length > 0) {
        const formatted = data.map((p: DBProject) => ({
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
        setProjects(formatted);
      }
    };

    fetchProjects();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-end">
        <div className="absolute inset-0">
          <img
            src={heroMain}
            alt="Modern architectural design"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
        </div>
        
        <div className="relative container-wide pb-16 md:pb-24 text-primary-foreground">
          <h1 className="text-display-xl mb-6 max-w-4xl opacity-0 animate-fade-up">
            Design-Led Architecture for Modern Living
          </h1>
          <p className="text-body-lg max-w-2xl opacity-0 animate-fade-up animation-delay-200 text-primary-foreground/80">
            Bringing global design standards to African contexts with clarity, precision, and purpose.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 opacity-0 animate-fade-up animation-delay-300">
            <Button variant="hero" size="lg" asChild>
              <Link to="/projects">View Projects</Link>
            </Button>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Start Your Project</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              <div>
                <h2 className="text-display-lg mb-8">
                  Creating spaces that are functional, timeless, and investment-smart
                </h2>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-body-lg text-muted-foreground">
                  Associated Design Practice is a design-led architectural studio informed 
                  by international experience and grounded in context-driven solutions. 
                  Our mission is to create spaces that elevate everyday living while 
                  maximizing the value of your investment.
                </p>
                <div className="mt-8">
                  <Link 
                    to="/team" 
                    className="inline-flex items-center gap-2 text-body-sm link-underline"
                  >
                    Meet the Team <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16">
              <h2 className="text-display-lg mb-4 md:mb-0">Featured Projects</h2>
              <Link 
                to="/projects" 
                className="inline-flex items-center gap-2 text-body-sm link-underline"
              >
                View All Projects <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard
                key={project.id}
                {...project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <AnimatedSection>
            <h2 className="text-display-lg mb-12 md:mb-16">What We Do</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 100}>
                <div className="group p-8 border border-border hover:border-foreground transition-colors duration-300">
                  <h3 className="font-display text-xl md:text-2xl mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-wide">
          <AnimatedSection>
            <h2 className="text-display-lg mb-12 md:mb-16">Why Work With Us</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {differentiators.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 100}>
                <div className="border-l border-background/20 pl-6">
                  <h3 className="font-display text-2xl md:text-3xl mb-2">{item.title}</h3>
                  <p className="text-background/60">{item.subtitle}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-muted">
        <div className="container-wide text-center">
          <AnimatedSection>
            <h2 className="text-display-lg mb-6">Ready to Start Your Project?</h2>
            <p className="text-body-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Book a consultation or send an enquiry to discuss your vision.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Start Your Project</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
