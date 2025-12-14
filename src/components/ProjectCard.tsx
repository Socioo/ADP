import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  type: string;
  location?: string;
  image: string;
  slug: string;
  className?: string;
  index?: number;
}

export const ProjectCard = ({
  title,
  type,
  location,
  image,
  slug,
  className,
  index = 0,
}: ProjectCardProps) => {
  return (
    <Link
      to={`/projects/${slug}`}
      className={cn(
        "group block opacity-0 animate-fade-up",
        className
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="image-reveal aspect-[4/3] mb-6 bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="space-y-2">
        <h3 className="font-display text-xl md:text-2xl group-hover:opacity-60 transition-opacity">
          {title}
        </h3>
        <div className="flex items-center gap-3 text-muted-foreground">
          <span className="text-body-sm">{type}</span>
          {location && (
            <>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span className="text-body-sm">{location}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
};
