import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Shield, PiggyBank, Lock, Star, ArrowRight, Phone } from "lucide-react";

const pillars = [
  {
    icon: TrendingUp,
    title: "Create Wealth",
    description: "Build your financial future with strategic investments",
    services: ["Stocks & Equity", "Portfolio Management", "Mutual Funds"],
    color: "text-chart-3",
  },
  {
    icon: PiggyBank,
    title: "Diversify Wealth",
    description: "Spread your investments across multiple asset classes",
    services: ["ETFs", "Digital Gold & Silver", "Balanced Portfolios"],
    color: "text-secondary",
  },
  {
    icon: Shield,
    title: "Protect Wealth",
    description: "Safeguard your family's financial security",
    services: ["Life Insurance", "Health Insurance", "General Insurance"],
    color: "text-primary",
  },
  {
    icon: Lock,
    title: "Secure Wealth",
    description: "Ensure stable returns and long-term financial peace",
    services: ["Fixed Deposits", "NPS & APY", "Retirement Planning"],
    color: "text-success",
  },
];

const testimonials = [
  {
    name: "Satisfied Client",
    goal: "Child Education & Marriage",
    quote: "In true terms... wealth creators! They helped me map my financial goals and achieve them systematically.",
    rating: 5,
  },
  {
    name: "Happy Investor",
    goal: "Retirement Planning",
    quote: "The discipline and guidance provided by Darp Corporation during market downturns has been invaluable.",
    rating: 5,
  },
  {
    name: "Grateful Customer",
    goal: "Dream House Plan",
    quote: "Professional advice and personalized service. Highly recommend for anyone looking for financial planning in Surat.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Star className="h-4 w-4 fill-current" />
                <span data-testid="text-hero-badge">Trusted Since 2011 • 5-Star Rated</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight" data-testid="text-hero-heading">
                Your Lifelong Partner in{" "}
                <span className="text-primary">Wealth Creation</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-subheading">
                A 360° Financial Solution for Your Family's Future, Right Here in Surat.
              </p>

              <div className="flex items-center gap-4 flex-wrap">
                <Link href="/contact">
                  <Button size="lg" className="gap-2" data-testid="button-hero-consultation">
                    Schedule Free Consultation
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <a href="tel:+919825675827">
                  <Button size="lg" variant="outline" className="gap-2" data-testid="button-hero-call">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </Button>
                </a>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary" data-testid="text-years-experience">13+</div>
                  <div className="text-sm text-muted-foreground">Years of Trust</div>
                </div>
                <div className="h-12 w-px bg-border"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary" data-testid="text-client-rating">5.0</div>
                  <div className="text-sm text-muted-foreground">Client Rating</div>
                </div>
                <div className="h-12 w-px bg-border"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary" data-testid="text-services-count">8+</div>
                  <div className="text-sm text-muted-foreground">Services</div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 mix-blend-multiply"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <TrendingUp className="h-32 w-32 text-primary mx-auto" />
                    <p className="text-xl font-serif font-semibold text-foreground">Building Financial Futures</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-pillars-heading">
              Four Pillars of Financial Success
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-pillars-description">
              Our comprehensive approach to wealth management covers every aspect of your financial journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all border-2" data-testid={`card-pillar-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className={`p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl ${pillar.color}`}>
                      <Icon className="h-10 w-10" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-2xl font-bold text-foreground mb-3" data-testid={`text-pillar-title-${index}`}>
                        {pillar.title}
                      </h3>
                      <p className="text-muted-foreground mb-4" data-testid={`text-pillar-description-${index}`}>
                        {pillar.description}
                      </p>
                      <ul className="space-y-2">
                        {pillar.services.map((service, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-foreground" data-testid={`text-pillar-service-${index}-${idx}`}>
                            <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-pillars-cta">
                Start Your Wealth Journey
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-testimonials-heading">
              Client Success Stories
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-testimonials-description">
              Hear from families who achieved their financial goals with our guidance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6" data-testid={`card-testimonial-${index}`}>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" data-testid={`icon-star-${index}-${i}`} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic leading-relaxed" data-testid={`text-testimonial-quote-${index}`}>
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground" data-testid={`text-testimonial-name-${index}`}>{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-goal-${index}`}>Goal: {testimonial.goal}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/testimonials">
              <Button variant="outline" className="gap-2" data-testid="button-view-testimonials">
                View All Testimonials
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="text-cta-heading">
            Ready to Build Your Wealth?
          </h2>
          <p className="text-lg mb-8 opacity-90" data-testid="text-cta-description">
            Schedule a free consultation with our expert advisors and start your journey towards financial freedom
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="gap-2" data-testid="button-cta-consultation">
                Book Free Consultation
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <a href="tel:+919825675827">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-cta-call">
                <Phone className="h-5 w-5" />
                Call: 9825675827
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
