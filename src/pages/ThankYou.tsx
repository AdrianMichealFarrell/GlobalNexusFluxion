import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Mail, Clock, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ThankYou = () => {
  const location = useLocation();
  const serviceName = location.state?.serviceName || "our services";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="container-custom mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Icon */}
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8 animate-scale-in">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            
            {/* Heading */}
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 animate-fade-up">
              Thank You!
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Your request for <span className="text-primary font-semibold">{serviceName}</span> has been received.
            </p>

            {/* What's Next */}
            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 mb-8 text-left animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
                What Happens Next?
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Confirmation Email</h3>
                    <p className="text-sm text-muted-foreground">
                      You'll receive a confirmation email with your request details shortly.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Specialist Assignment</h3>
                    <p className="text-sm text-muted-foreground">
                      Our team will review your request and assign the best specialist for your needs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Personal Contact</h3>
                    <p className="text-sm text-muted-foreground">
                      A specialist will reach out within 24-48 hours to discuss your project in detail.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button variant="gold" size="lg" asChild>
                <Link to="/">
                  Return Home
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/#services">
                  Explore More Services
                </Link>
              </Button>
            </div>

            {/* Trust Message */}
            <p className="text-sm text-muted-foreground mt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              Questions? Reach out anytime at{" "}
              <a href="mailto:contact@globalnexusfluxion.com" className="text-primary hover:underline">
                contact@globalnexusfluxion.com
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ThankYou;
