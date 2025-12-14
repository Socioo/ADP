import projectDuplex from "@/assets/project-duplex.jpg";
import projectLagos from "@/assets/project-lagos.jpg";
import projectCourtyard from "@/assets/project-courtyard.jpg";
import projectMixedUse from "@/assets/project-mixed-use.jpg";
import projectInterior from "@/assets/project-interior.jpg";
import heroMain from "@/assets/hero-main.jpg";

export interface Project {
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

export const projects: Project[] = [
  {
    id: "1",
    slug: "modern-duplex-prototype",
    title: "Modern Duplex Prototype",
    type: "Residential",
    location: "Lagos, Nigeria",
    image: projectDuplex,
    description: "A contemporary two-story residence designed for the modern Nigerian family, balancing privacy with open-plan living.",
    concept: "The design prioritizes natural ventilation and daylight while maintaining privacy from the street. The split-level approach creates distinct zones for living and sleeping.",
    materials: "White stucco exterior, natural timber accents, polished concrete floors, floor-to-ceiling glass.",
    outcome: "A prototype design that has been adapted for multiple clients, demonstrating the versatility of the core concept.",
    images: [projectDuplex, projectInterior],
  },
  {
    id: "2",
    slug: "lagos-urban-residence",
    title: "Lagos Urban Residence",
    type: "Residential",
    location: "Ikoyi, Lagos",
    image: projectLagos,
    description: "A luxury family home with pool and extensive outdoor living spaces, designed for the Lagos climate.",
    concept: "Indoor-outdoor living is central to the design, with the pool acting as the heart of the home. Multiple terraces provide varied outdoor experiences.",
    materials: "Exposed concrete, thermal glass, tropical hardwood, natural stone paving.",
    outcome: "Completed in 2023, the residence has become a landmark in the neighborhood.",
    images: [projectLagos, heroMain],
  },
  {
    id: "3",
    slug: "minimalist-courtyard-home",
    title: "Minimalist Courtyard Home",
    type: "Residential",
    location: "Abuja, Nigeria",
    image: projectCourtyard,
    description: "A serene family home organized around a central courtyard with reflecting pool and mature landscaping.",
    concept: "The courtyard typology is reinterpreted for contemporary living, creating a private oasis within the urban context.",
    materials: "White render, timber screens, water features, native planting.",
    outcome: "Award-winning design recognized for its integration of traditional and modern elements.",
    images: [projectCourtyard],
  },
  {
    id: "4",
    slug: "mixed-use-development",
    title: "Mixed-Use Development",
    type: "Commercial",
    location: "Victoria Island, Lagos",
    image: projectMixedUse,
    description: "A landmark mixed-use building combining retail, office, and residential spaces in Lagos' commercial heart.",
    concept: "Vertical zoning creates distinct experiences for different users while maintaining a cohesive architectural language.",
    materials: "Curtain wall glazing, aluminum panels, granite base, landscaped podium.",
    outcome: "Currently in development phase with completion expected in 2025.",
    images: [projectMixedUse],
  },
  {
    id: "5",
    slug: "interior-visualization",
    title: "3D Visualization Set",
    type: "Interior",
    location: "Various Locations",
    image: projectInterior,
    description: "A collection of interior visualizations showcasing our approach to residential interiors.",
    concept: "Each visualization explores different approaches to space, light, and material within residential contexts.",
    materials: "Various - from minimal to rich material palettes.",
    outcome: "These visualizations serve as design development tools and client presentations.",
    images: [projectInterior, projectCourtyard],
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((p) => p.slug === slug);
};
