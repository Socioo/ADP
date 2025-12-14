import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import teamImran from "@/assets/team-imran.jpg";
import teamMentor from "@/assets/team-mentor.jpg";

const values = [
  { title: "Design Excellence", description: "Uncompromising commitment to quality in every detail" },
  { title: "Professional Transparency", description: "Clear communication and honest collaboration" },
  { title: "Innovation", description: "Pushing boundaries while respecting context" },
  { title: "Client Partnership", description: "Building long-term relationships, not transactions" },
  { title: "Context-Driven Thinking", description: "Solutions rooted in place, climate, and culture" },
];

const Team = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 bg-background">
        <div className="container-wide">
          <AnimatedSection>
            <h1 className="text-display-xl mb-6">Meet the Team</h1>
            <p className="text-body-lg text-muted-foreground max-w-2xl">
              A team of dedicated professionals combining international training 
              with deep local expertise.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Principal */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <AnimatedSection>
              <div className="aspect-[4/5] bg-secondary overflow-hidden">
                <img
                  src={teamImran}
                  alt="Imran - Principal Architect"
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={200}>
              <div>
                <span className="text-body-sm text-muted-foreground mb-4 block">
                  Principal Architect
                </span>
                <h2 className="text-display-lg mb-6">Imran</h2>
                <div className="space-y-4 text-body-lg text-muted-foreground">
                  <p>
                    A UK-trained architect with a Master's degree from one of the UK's 
                    leading architecture schools. Following two years of professional 
                    experience in renowned UK architectural practices, Imran returned 
                    to Nigeria to establish Associated Design Practice.
                  </p>
                  <p>
                    Now working at Associate level with a senior mentor, his focus 
                    includes design leadership, project delivery, and real estate 
                    development strategy.
                  </p>
                  <p>
                    His expertise spans global design standards, diaspora-focused 
                    housing, and design-led development approaches that maximize 
                    both aesthetic and investment value.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Senior Mentor */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <AnimatedSection delay={200} className="order-2 lg:order-1">
              <div>
                <span className="text-body-sm text-muted-foreground mb-4 block">
                  Senior Mentor & Collaborator
                </span>
                <h2 className="text-display-lg mb-6">Chief Adebayo</h2>
                <div className="space-y-4 text-body-lg text-muted-foreground">
                  <p>
                    With over 30 years of experience in Nigerian architecture and 
                    construction, Chief Adebayo brings invaluable local expertise 
                    and industry connections to the practice.
                  </p>
                  <p>
                    His portfolio includes landmark projects across Nigeria, from 
                    high-end residential estates to commercial developments. His 
                    mentorship ensures every project benefits from decades of 
                    practical wisdom.
                  </p>
                  <p>
                    Notable works include the Victoria Island Corporate Plaza and 
                    the Abuja Diplomatic Quarters residential complex.
                  </p>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection className="order-1 lg:order-2">
              <div className="aspect-[4/5] bg-secondary overflow-hidden">
                <img
                  src={teamMentor}
                  alt="Chief Adebayo - Senior Mentor"
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-wide">
          <AnimatedSection>
            <h2 className="text-display-lg mb-12 md:mb-16">Our Values</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 100}>
                <div className="border-t border-background/20 pt-6">
                  <h3 className="font-display text-2xl mb-3">{value.title}</h3>
                  <p className="text-background/60">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
