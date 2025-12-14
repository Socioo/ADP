import { Link } from "react-router-dom";
import { Instagram, Mail, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl md:text-3xl mb-6">
              Associated Design Practice
            </h3>
            <p className="text-background/70 text-body-lg max-w-md">
              Design-led architecture studio bringing global standards to African contexts 
              with clarity, precision, and purpose.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-body-sm mb-6 text-background/50">Navigation</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-background/70 hover:text-background transition-colors">
                Home
              </Link>
              <Link to="/team" className="text-background/70 hover:text-background transition-colors">
                Team
              </Link>
              <Link to="/projects" className="text-background/70 hover:text-background transition-colors">
                Projects
              </Link>
              <Link to="/contact" className="text-background/70 hover:text-background transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-body-sm mb-6 text-background/50">Get in Touch</h4>
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:hello@adpractice.com" 
                className="flex items-center gap-3 text-background/70 hover:text-background transition-colors"
              >
                <Mail size={18} />
                hello@adpractice.com
              </a>
              <a 
                href="tel:+2341234567890" 
                className="flex items-center gap-3 text-background/70 hover:text-background transition-colors"
              >
                <Phone size={18} />
                +234 123 456 7890
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-background/70 hover:text-background transition-colors"
              >
                <Instagram size={18} />
                @adpractice
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Associated Design Practice. All rights reserved.
          </p>
          <p className="text-background/50 text-sm">
            Lagos, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
};
