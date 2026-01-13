import { MousePointerClick, Users, ListChecks, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    step: "01",
    title: "Choose Service",
    description: "Browse our comprehensive service offerings or tell us about your unique project needs.",
  },
  {
    icon: Users,
    step: "02",
    title: "Connect with Partners",
    description: "We match you with the best global partners and specialists suited to your requirements.",
  },
  {
    icon: ListChecks,
    step: "03",
    title: "Receive Your Options",
    description: "Get detailed proposals, pricing options, and timelines—transparent and straightforward.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Decide & Proceed",
    description: "The choice is completely yours. No pressure, no hidden fees—just full transparency.",
  },
];

const Process = () => {
  return (
    <section id="process" className="section-padding bg-card/30">
      <div className="container-custom mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            How It Works
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
            Simple Process,{" "}
            <span className="text-gradient-gold">Powerful Results</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We've streamlined our approach to make working with us effortless. 
            Your freedom of choice is always respected.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Step Number */}
                <div className="relative z-10 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-card border border-border/50 flex items-center justify-center mx-auto lg:mx-0 group-hover:border-primary/50 transition-colors">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 lg:right-auto lg:-left-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-foreground">{step.step}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center lg:text-left">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 text-primary/30">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Trust Banner */}
        <div className="mt-20 bg-glass rounded-2xl p-8 md:p-12 text-center border border-border/50">
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Your Choice, Your Options, <span className="text-gradient-gold">Completely On You</span>
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We believe in empowering our clients with information and choices. 
            There's never any pressure to commit—we're here to support your decisions, 
            not make them for you.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Process;
