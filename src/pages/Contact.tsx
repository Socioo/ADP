import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, Instagram, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    const { error } = await supabase.from("contact_submissions").insert({
      name,
      email,
      message,
    });

    if (error) {
      toast.error("Failed to send message. Please try again.");
    } else {
      toast.success("Message sent successfully! We'll be in touch soon.");
      (e.target as HTMLFormElement).reset();
    }
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 bg-background">
        <div className="container-wide">
          <AnimatedSection>
            <h1 className="text-display-xl mb-6">
              Let's design something exceptional
            </h1>
            <p className="text-body-lg text-muted-foreground max-w-2xl">
              Whether you're a homeowner, developer, or diaspora investor, 
              we'd love to connect and discuss your vision.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Form */}
            <AnimatedSection>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      required
                      className="bg-background border-border h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="bg-background border-border h-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+234 XXX XXX XXXX"
                      className="bg-background border-border h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="projectType">Project Type</Label>
                    <Select name="projectType">
                      <SelectTrigger className="bg-background border-border h-12">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residential</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="interior">Interior Design</SelectItem>
                        <SelectItem value="diaspora">Diaspora Home</SelectItem>
                        <SelectItem value="consultation">Consultation</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project..."
                    rows={6}
                    required
                    className="bg-background border-border resize-none"
                  />
                </div>

                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection delay={200}>
              <div className="lg:pl-12 lg:border-l lg:border-border">
                <h2 className="text-display-md mb-8">Direct Contact</h2>
                
                <div className="space-y-8">
                  <a 
                    href="mailto:hello@adpractice.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="p-3 border border-border group-hover:border-foreground transition-colors">
                      <Mail size={20} />
                    </div>
                    <div>
                      <span className="text-body-sm text-muted-foreground block mb-1">Email</span>
                      <span className="text-lg">hello@adpractice.com</span>
                    </div>
                  </a>

                  <a 
                    href="https://wa.me/2341234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="p-3 border border-border group-hover:border-foreground transition-colors">
                      <Phone size={20} />
                    </div>
                    <div>
                      <span className="text-body-sm text-muted-foreground block mb-1">WhatsApp</span>
                      <span className="text-lg">+234 123 456 7890</span>
                    </div>
                  </a>

                  <a 
                    href="https://instagram.com/adpractice"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="p-3 border border-border group-hover:border-foreground transition-colors">
                      <Instagram size={20} />
                    </div>
                    <div>
                      <span className="text-body-sm text-muted-foreground block mb-1">Instagram</span>
                      <span className="text-lg">@adpractice</span>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="p-3 border border-border">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <span className="text-body-sm text-muted-foreground block mb-1">Office</span>
                      <span className="text-lg">Lagos, Nigeria</span>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-border">
                  <Button variant="outline" size="lg" asChild className="w-full">
                    <a 
                      href="https://calendly.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Book a Consultation
                    </a>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
