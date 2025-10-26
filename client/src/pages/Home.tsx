import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Shield, PiggyBank, Lock, Star, ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { StaggerContainer, staggerItem } from "@/components/StaggerContainer";
import { AnimatedCounter } from "@/components/AnimatedCounter";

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
        <motion.div
          className="absolute inset-0 bg-grid-pattern opacity-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.05 }}
          transition={{ duration: 1 }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <FadeIn delay={0.1} direction="down">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Star className="h-4 w-4 fill-current" />
                  <span data-testid="text-hero-badge">Trusted Since 2011 • 5-Star Rated</span>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.2}>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight" data-testid="text-hero-heading">
                  Your Lifelong Partner in{" "}
                  <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text">
                    Wealth Creation
                  </span>
                </h1>
              </FadeIn>
              
              <FadeIn delay={0.3}>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-subheading">
                  A 360° Financial Solution for Your Family's Future, Right Here in Surat.
                </p>
              </FadeIn>

              <FadeIn delay={0.4}>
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
              </FadeIn>

              <FadeIn delay={0.5}>
                <div className="flex items-center gap-8 pt-4">
                  <div className="text-center">
                    <AnimatedCounter value={13} suffix="+" className="text-3xl font-bold text-primary" data-testid="text-years-experience" />
                    <div className="text-sm text-muted-foreground">Years of Trust</div>
                  </div>
                  <div className="h-12 w-px bg-border"></div>
                  <div className="text-center">
                    <AnimatedCounter value={5.0} suffix="" className="text-3xl font-bold text-primary" data-testid="text-client-rating" />
                    <div className="text-sm text-muted-foreground">Client Rating</div>
                  </div>
                  <div className="h-12 w-px bg-border"></div>
                  <div className="text-center">
                    <AnimatedCounter value={8} suffix="+" className="text-3xl font-bold text-primary" data-testid="text-services-count" />
                    <div className="text-sm text-muted-foreground">Services</div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.4} direction="right" className="relative hidden lg:block">
              <motion.div
                className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 mix-blend-multiply"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-center space-y-4"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <TrendingUp className="h-32 w-32 text-primary mx-auto" />
                    <p className="text-xl font-serif font-semibold text-foreground">Building Financial Futures</p>
                  </motion.div>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-pillars-heading">
              Four Pillars of Financial Success
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-pillars-description">
              Our comprehensive approach to wealth management covers every aspect of your financial journey
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div key={index} variants={staggerItem}>
                  <motion.div
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  >
                    <Card className="p-8 hover-elevate transition-all border-2 h-full" data-testid={`card-pillar-${index}`}>
                      <div className="flex items-start gap-6">
                        <motion.div
                          className={`p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl ${pillar.color}`}
                          whileHover={{ rotate: 5, scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Icon className="h-10 w-10" />
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="font-serif text-2xl font-bold text-foreground mb-3" data-testid={`text-pillar-title-${index}`}>
                            {pillar.title}
                          </h3>
                          <p className="text-muted-foreground mb-4" data-testid={`text-pillar-description-${index}`}>
                            {pillar.description}
                          </p>
                          <ul className="space-y-2">
                            {pillar.services.map((service, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * idx, duration: 0.3 }}
                                className="flex items-center gap-2 text-sm text-foreground"
                                data-testid={`text-pillar-service-${index}-${idx}`}
                              >
                                <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                                {service}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </motion.div>
              );
            })}
          </StaggerContainer>

          <FadeIn delay={0.3} className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-pillars-cta">
                Start Your Wealth Journey
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-testimonials-heading">
              Client Success Stories
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-testimonials-description">
              Hear from families who achieved their financial goals with our guidance
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={staggerItem}>
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <Card className="p-6 h-full flex flex-col" data-testid={`card-testimonial-${index}`}>
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.05 * i, duration: 0.3 }}
                        >
                          <Star className="h-5 w-5 fill-secondary text-secondary" data-testid={`icon-star-${index}-${i}`} />
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic leading-relaxed flex-1" data-testid={`text-testimonial-quote-${index}`}>
                      "{testimonial.quote}"
                    </p>
                    <div className="border-t border-border pt-4">
                      <p className="font-semibold text-foreground" data-testid={`text-testimonial-name-${index}`}>{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-goal-${index}`}>Goal: {testimonial.goal}</p>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.3} className="text-center mt-12">
            <Link href="/testimonials">
              <Button variant="outline" className="gap-2" data-testid="button-view-testimonials">
                View All Testimonials
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-primary text-primary-foreground overflow-hidden relative">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="text-cta-heading">
              Ready to Build Your Wealth?
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg mb-8 opacity-90" data-testid="text-cta-description">
              Schedule a free consultation with our expert advisors and start your journey towards financial freedom
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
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
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
