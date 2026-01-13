import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, TechVentures Inc.",
    location: "United States",
    content: "Global Nexus Fluxion helped us expand into three new markets within six months. Their network and expertise are unmatched.",
    rating: 5,
  },
  {
    name: "Ahmed Al-Hassan",
    role: "Director, Gulf Trading Co.",
    location: "Dubai, UAE",
    content: "The import/export services are exceptional. They handled our complex logistics with precision and saved us significant costs.",
    rating: 5,
  },
  {
    name: "Maria Garcia",
    role: "Founder, Creative Studios",
    location: "Barcelona, Spain",
    content: "When I said I had a limited budget, they didn't turn me away. Instead, they created a custom plan that worked perfectly.",
    rating: 5,
  },
  {
    name: "James Chen",
    role: "CTO, InnovateTech",
    location: "Singapore",
    content: "Their AI solutions transformed our operations. The team understood our needs and delivered beyond expectations.",
    rating: 5,
  },
  {
    name: "Emma Thompson",
    role: "Property Investor",
    location: "London, UK",
    content: "They made international real estate acquisition seamless. Professional, transparent, and incredibly efficient.",
    rating: 5,
  },
  {
    name: "Carlos Rodriguez",
    role: "Marketing Director",
    location: "São Paulo, Brazil",
    content: "The marketing campaign they designed increased our visibility by 300%. True global expertise at work.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-custom mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
            Trusted by Clients{" "}
            <span className="text-gradient-gold">Worldwide</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. Here's what our clients have to say 
            about working with Global Nexus Fluxion.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover-lift hover:border-primary/30 transition-all duration-500"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold">
                    {testimonial.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-primary">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
