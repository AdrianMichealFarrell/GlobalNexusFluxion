import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Megaphone, 
  Cpu, 
  Ship, 
  Building2, 
  Sparkles, 
  Gift,
  Globe,
  Users,
  Award,
  ArrowLeft,
  CheckCircle
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const serviceData: Record<string, {
  icon: typeof Megaphone;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  stats: { label: string; value: string }[];
  testimonial: { quote: string; author: string; company: string };
}> = {
  marketing: {
    icon: Megaphone,
    title: "Marketing",
    description: "Expand your market reach and grow your business globally",
    longDescription: "At Global Nexus Fluxion, our marketing specialists craft data-driven strategies that amplify your brand's presence across continents. From digital campaigns to brand positioning, we leverage our global network of partners to ensure your message reaches the right audience, at the right time, in the right way.",
    features: ["Brand Strategy", "Digital Marketing", "Global Campaigns", "Market Analysis", "SEO & Content", "Social Media Management"],
    stats: [{ label: "Campaigns Launched", value: "500+" }, { label: "Countries Reached", value: "80+" }, { label: "Client Satisfaction", value: "98%" }],
    testimonial: { quote: "Global Nexus Fluxion transformed our brand presence across Europe and Asia. Their strategic approach delivered results beyond our expectations.", author: "Sarah Chen", company: "TechVentures Inc." }
  },
  "tech-ai": {
    icon: Cpu,
    title: "Tech & AI Agents",
    description: "Innovative tech solutions and AI-powered automation",
    longDescription: "Our technology division delivers cutting-edge solutions that transform businesses. From custom AI agents that automate complex workflows to enterprise software development, we bring together the world's top tech talent to build solutions that drive efficiency and innovation.",
    features: ["Custom AI Solutions", "Software Development", "Automation Systems", "Tech Consulting", "Machine Learning", "Cloud Infrastructure"],
    stats: [{ label: "AI Projects Delivered", value: "200+" }, { label: "Automation Hours Saved", value: "1M+" }, { label: "Tech Partners", value: "50+" }],
    testimonial: { quote: "The AI automation system they built reduced our operational costs by 40%. Truly world-class expertise.", author: "Marcus Williams", company: "FinanceFlow Global" }
  },
  "import-export": {
    icon: Ship,
    title: "Import / Export",
    description: "Large-scale import/export services worldwide",
    longDescription: "Navigate the complexities of international trade with our comprehensive import/export services. Our logistics experts and global partnerships ensure your goods move efficiently across borders, with full compliance and optimal cost management.",
    features: ["Global Sourcing", "Logistics Management", "Customs Clearance", "Supply Chain", "Freight Forwarding", "Trade Compliance"],
    stats: [{ label: "Shipments Handled", value: "10K+" }, { label: "Trade Routes", value: "120+" }, { label: "On-Time Delivery", value: "99.5%" }],
    testimonial: { quote: "They handled our entire supply chain from Asia to the Americas seamlessly. Professional and reliable.", author: "David Okonkwo", company: "MegaTrade Corp" }
  },
  "business-real-estate": {
    icon: Building2,
    title: "Business & Real Estate",
    description: "Company setup, property acquisition, and business establishment",
    longDescription: "Whether you're establishing a new business entity, acquiring premium real estate, or expanding your corporate footprint, our specialists guide you through every step. We combine legal expertise with market intelligence to ensure your investments are protected and optimized.",
    features: ["Company Formation", "Property Investment", "Legal Services", "Business Advisory", "Due Diligence", "Asset Management"],
    stats: [{ label: "Companies Formed", value: "300+" }, { label: "Properties Managed", value: "$2B+" }, { label: "Legal Jurisdictions", value: "45+" }],
    testimonial: { quote: "From company registration to property acquisition in Dubai, they made the entire process effortless.", author: "Elena Petrova", company: "Horizon Investments" }
  },
  "anything-else": {
    icon: Sparkles,
    title: "Anything Else",
    description: "Got something unique? We can handle literally anything",
    longDescription: "No project is too unique or complex for Global Nexus Fluxion. Our diverse network of specialists and partners means we can tackle virtually any challenge you bring to us. From niche industries to unconventional requests, we find solutions where others see obstacles.",
    features: ["Custom Projects", "Specialized Services", "Unique Requests", "Problem Solving", "Niche Industries", "Creative Solutions"],
    stats: [{ label: "Unique Projects", value: "150+" }, { label: "Industries Served", value: "60+" }, { label: "Success Rate", value: "95%" }],
    testimonial: { quote: "They handled a complex multi-country project that three other firms said was impossible. Exceptional.", author: "James Morrison", company: "Innovative Labs" }
  },
  "exclusive-offers": {
    icon: Gift,
    title: "Exclusive Offers",
    description: "Flexible payment plans and tailored solutions for any budget",
    longDescription: "We believe everyone deserves access to premium global services. Our exclusive offers and flexible payment plans are designed to work within your budget constraints while still delivering exceptional results. Let us find a way to make your project happen.",
    features: ["Flexible Payment", "Custom Plans", "Special Discounts", "Partnership Deals", "Phased Delivery", "Budget Optimization"],
    stats: [{ label: "Custom Plans Created", value: "400+" }, { label: "Budget Savings", value: "35% avg" }, { label: "Payment Options", value: "15+" }],
    testimonial: { quote: "They worked within our limited startup budget and delivered premium results. True partners.", author: "Aisha Rahman", company: "NextGen Startups" }
  }
};

const partnerLogos = [
  "Global Partners Network",
  "WorldTrade Alliance", 
  "Tech Innovation Hub",
  "Finance Leaders Group",
  "Real Estate Consortium"
];

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyType: "",
    location: "",
    budget: "",
    message: ""
  });

  const service = slug ? serviceData[slug] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Service not found</h1>
          <Button variant="gold" onClick={() => navigate("/")}>Return Home</Button>
        </div>
      </div>
    );
  }

  const ServiceIcon = service.icon;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    navigate("/thank-you", { state: { serviceName: service.title } });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container-custom mx-auto relative z-10">
          <Link 
            to="/#services" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <ServiceIcon className="w-8 h-8 text-primary" />
            </div>
            <div>
              <span className="text-primary font-medium text-sm tracking-wider uppercase">
                {service.title}
              </span>
            </div>
          </div>
          
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            Connect with <span className="text-gradient-gold">Specialists</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Learn more about what we can do for you
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-20">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Service Info */}
            <div className="space-y-8">
              {/* Service Description */}
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  About This Service
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.longDescription}
                </p>
                
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  What We Offer
                </h3>
                <ul className="grid grid-cols-2 gap-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {service.stats.map((stat, idx) => (
                  <div key={idx} className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center">
                    <div className="font-display text-2xl font-bold text-gradient-gold mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Testimonial */}
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                <div className="flex items-start gap-4">
                  <div className="text-primary text-4xl font-serif">"</div>
                  <div>
                    <p className="text-muted-foreground italic mb-4">
                      {service.testimonial.quote}
                    </p>
                    <div>
                      <div className="font-semibold text-foreground">{service.testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{service.testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Global Partners */}
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  Our Global Partners
                </h3>
                <div className="flex flex-wrap gap-3">
                  {partnerLogos.map((partner, idx) => (
                    <div 
                      key={idx} 
                      className="px-4 py-2 bg-muted/50 rounded-lg text-sm text-muted-foreground border border-border/30"
                    >
                      {partner}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:sticky lg:top-32 h-fit">
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-6 h-6 text-primary" />
                  <h2 className="font-display text-2xl font-semibold text-foreground">
                    Get Started
                  </h2>
                </div>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and one of our specialists will contact you shortly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+1 234 567 8900"
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="companyType">Company / Project Type</Label>
                      <Input
                        id="companyType"
                        name="companyType"
                        placeholder="E-commerce, SaaS, etc."
                        value={formData.companyType}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        name="location"
                        placeholder="City, Country"
                        value={formData.location}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="budget">Estimated Budget</Label>
                      <Input
                        id="budget"
                        name="budget"
                        placeholder="$5,000 - $10,000"
                        value={formData.budget}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Tell Us About Your Project *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Describe your project, goals, and any specific requirements..."
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-background/50 resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="gold" 
                    size="lg" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit & Connect"}
                  </Button>
                </form>

                {/* Budget Message */}
                <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      <span className="text-foreground font-medium">Limited budget?</span> Even if your budget is limited, we have exclusive offers and tailored plans. Submit your info, and we'll figure out the best way to help you.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
