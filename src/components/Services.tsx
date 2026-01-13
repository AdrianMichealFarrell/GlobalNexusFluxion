import { 
  Megaphone, 
  Cpu, 
  Ship, 
  Building2, 
  Sparkles, 
  Gift,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Megaphone,
    title: "Marketing",
    slug: "marketing",
    description: "Expand your market reach, increase visibility, and grow your business globally with data-driven marketing strategies.",
    features: ["Brand Strategy", "Digital Marketing", "Global Campaigns", "Market Analysis"],
  },
  {
    icon: Cpu,
    title: "Tech & AI Agents",
    slug: "tech-ai",
    description: "Innovative tech solutions, AI-powered automation, software development, and advanced tools for the modern enterprise.",
    features: ["Custom AI Solutions", "Software Development", "Automation Systems", "Tech Consulting"],
  },
  {
    icon: Ship,
    title: "Import / Export",
    slug: "import-export",
    description: "Large-scale import/export services worldwide, sourcing and delivering goods efficiently across continents.",
    features: ["Global Sourcing", "Logistics Management", "Customs Clearance", "Supply Chain"],
  },
  {
    icon: Building2,
    title: "Business & Real Estate",
    slug: "business-real-estate",
    description: "Company setup, property acquisition, home services, and all essential business establishment projects.",
    features: ["Company Formation", "Property Investment", "Legal Services", "Business Advisory"],
  },
  {
    icon: Sparkles,
    title: "Anything Else",
    slug: "anything-else",
    description: "Got something unique in mind? We can handle literally anything at very reasonable prices. Just ask us.",
    features: ["Custom Projects", "Specialized Services", "Unique Requests", "Problem Solving"],
  },
  {
    icon: Gift,
    title: "Exclusive Offers",
    slug: "exclusive-offers",
    description: "Even if your budget isn't supportive, we can help with exclusive offers and tailored plans—we'll figure out a way.",
    features: ["Flexible Payment", "Custom Plans", "Special Discounts", "Partnership Deals"],
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding">
      <div className="container-custom mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need,{" "}
            <span className="text-gradient-gold">Everywhere You Need It</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From tech innovation to global logistics, we offer comprehensive solutions 
            tailored to your unique requirements and budget.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover-lift hover:border-primary/30 transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button variant="ghost" className="group/btn p-0 h-auto text-primary hover:text-primary" asChild>
                <Link to={`/services/${service.slug}`}>
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Don't see what you need? We handle projects of all kinds.
          </p>
          <Button variant="gold" size="lg">
            Contact Us for Custom Solutions
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
