import { Globe2, Users, Shield, Zap } from "lucide-react";

const features = [
  {
    icon: Globe2,
    title: "Global Reach",
    description: "Operating across 50+ countries with local partners who understand regional markets.",
  },
  {
    icon: Users,
    title: "Expert Network",
    description: "Access to a curated network of specialists across every industry and domain.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Your projects are handled with the highest standards of confidentiality and professionalism.",
  },
  {
    icon: Zap,
    title: "Swift Execution",
    description: "From concept to completion, we deliver results faster than traditional approaches.",
  },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-card/30">
      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
              About Us
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Your Gateway to{" "}
              <span className="text-gradient-gold">Unlimited Possibilities</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Global Nexus Fluxion was founded with a singular vision: to bridge the gap 
              between ambition and achievement, regardless of geography or industry. We believe 
              that every project, big or small, deserves world-class execution.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our mission is to make exceptional services accessible to everyone. Whether you're 
              launching a startup, expanding internationally, or need specialized solutions, 
              we handle it all—at prices that work for you.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-3xl" />
            <div className="relative bg-glass rounded-3xl p-8 border border-border/50">
              {/* World Map Placeholder */}
              <div className="aspect-square relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Animated Globe Effect */}
                    <div className="absolute inset-0 rounded-full border border-primary/20 animate-pulse" />
                    <div className="absolute inset-4 rounded-full border border-primary/30 animate-pulse delay-100" />
                    <div className="absolute inset-8 rounded-full border border-primary/40 animate-pulse delay-200" />
                    <div className="absolute inset-12 rounded-full border border-primary/50 animate-pulse delay-300" />
                    
                    {/* Center Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse-glow">
                        <Globe2 className="w-12 h-12 text-primary-foreground" />
                      </div>
                    </div>

                    {/* Connection Points */}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-3 h-3 rounded-full bg-primary"
                        style={{
                          top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 8)}%`,
                          left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 8)}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-card rounded-xl p-4 text-center border border-border/50">
                  <div className="font-display text-2xl font-bold text-gradient-gold">150+</div>
                  <div className="text-sm text-muted-foreground">Partners</div>
                </div>
                <div className="bg-card rounded-xl p-4 text-center border border-border/50">
                  <div className="font-display text-2xl font-bold text-gradient-gold">$2B+</div>
                  <div className="text-sm text-muted-foreground">Handled</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
