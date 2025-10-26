import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users, Target, TrendingUp, Shield, Award, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { StaggerContainer, staggerItem } from "@/components/StaggerContainer";

const timeline = [
  { year: "2011", event: "Darp Corporation Founded", description: "Started with a mission to build an affordable wealth creation platform" },
  { year: "2015", event: "Expanded Services", description: "Added comprehensive insurance and retirement planning services" },
  { year: "2020", event: "Digital Transformation", description: "Launched online portfolio tracking and digital consultation services" },
  { year: "2024", event: "10,000+ Clients Served", description: "Celebrating over a decade of trust with 5-star client satisfaction" },
];

const values = [
  {
    icon: Target,
    title: "Goal-Based Approach",
    description: "We focus on your specific financial goals, not just selling products",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description: "Complete transparency in all recommendations and fee structures",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Relationships",
    description: "We build lasting partnerships, guiding you through every life stage",
  },
  {
    icon: Award,
    title: "Expert Guidance",
    description: "Certified advisors with deep market knowledge and regulatory compliance",
  },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-about-heading">
              About <span className="text-primary">Darp Corporation</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-about-intro">
              A family-run financial advisory practice serving the Surat community since 2011, committed to building long-term, goal-oriented relationships.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-story-heading">
                Our Story
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p data-testid="text-story-p1">
                  Founded in 2011, Darp Corporation has established itself as a reputable financial services company serving the Surat community for over a decade. What started as a vision to make professional wealth creation accessible to all has grown into a trusted advisory practice with a solid reputation for excellence.
                </p>
                <p data-testid="text-story-p2">
                  Our core philosophy is simple yet powerful: <span className="text-foreground font-semibold">"To Build An Affordable Wealth Creation Platform For Clients Across Industries."</span> This "Wealth Creator" identity drives everything we do.
                </p>
                <p data-testid="text-story-p3">
                  We don't just sell financial products – we build relationships. Our approach focuses on long-term, goal-oriented partnerships rather than quick sales. This philosophy has earned us 5-star customer ratings and countless success stories from families who achieved their dreams of funding their children's education, planning secure retirements, and purchasing their dream homes.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer className="space-y-6">
              {timeline.map((item, index) => (
                <motion.div key={index} variants={staggerItem}>
                  <motion.div
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  >
                    <Card className="p-6 border-l-4 border-l-primary" data-testid={`card-timeline-${index}`}>
                      <div className="flex items-start gap-4">
                        <motion.div
                          className="bg-primary text-primary-foreground font-bold text-lg px-4 py-2 rounded-md"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.year}
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-2" data-testid={`text-timeline-event-${index}`}>{item.event}</h3>
                          <p className="text-sm text-muted-foreground" data-testid={`text-timeline-description-${index}`}>{item.description}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-leadership-heading">
              Meet Our Leadership
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-leadership-description">
              A family-run practice with experienced professionals committed to your financial success
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {[
              {
                name: "Mr. Piyush Kumar Jani",
                title: "Principal Advisor",
                description: "As a registered Authorised Person / Sub-Broker for Jainam Broking Limited, Mr. Piyush Jani brings regulatory expertise and deep market knowledge. He manages client relationships and provides personalized financial advisory services.",
                credential: "AMFI Registered Advisor",
                testId: "1"
              },
              {
                name: "Ms. Alkaben P. Jani",
                title: "Legal Proprietor",
                description: "As the legal proprietor of Darp Corporation, Ms. Alkaben Jani ensures regulatory compliance and operational excellence. Her leadership has been instrumental in building the firm's reputation for trust and reliability.",
                credential: "Proprietorship Licensed",
                testId: "2"
              }
            ].map((leader, index) => (
              <motion.div key={index} variants={staggerItem}>
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <Card className="p-8 text-center h-full flex flex-col" data-testid={`card-leader-${leader.testId}`}>
                    <motion.div
                      className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-6 flex items-center justify-center"
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Users className="h-16 w-16 text-white" />
                    </motion.div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2" data-testid={`text-leader-name-${leader.testId}`}>
                      {leader.name}
                    </h3>
                    <p className="text-primary font-semibold mb-4" data-testid={`text-leader-title-${leader.testId}`}>{leader.title}</p>
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-1" data-testid={`text-leader-description-${leader.testId}`}>
                      {leader.description}
                    </p>
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>{leader.credential}</span>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-values-heading">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-values-description">
              The principles that guide our every recommendation and interaction
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" staggerDelay={0.1}>
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div key={index} variants={staggerItem}>
                  <motion.div
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  >
                    <Card className="p-6 text-center hover-elevate transition-all h-full" data-testid={`card-value-${index}`}>
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Icon className="h-8 w-8 text-primary" />
                      </motion.div>
                      <h3 className="font-semibold text-foreground mb-3" data-testid={`text-value-title-${index}`}>{value.title}</h3>
                      <p className="text-sm text-muted-foreground" data-testid={`text-value-description-${index}`}>{value.description}</p>
                    </Card>
                  </motion.div>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-card border-y border-card-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="text-mission-heading">
                    Our Mission
                  </h2>
                  <p className="text-xl leading-relaxed mb-8 opacity-95" data-testid="text-mission-statement">
                    "To Build An Affordable Wealth Creation Platform For Clients Across Industries"
                  </p>
                  <p className="text-lg leading-relaxed opacity-90" data-testid="text-mission-description">
                    We believe everyone deserves access to professional financial guidance. Our mission is to democratize wealth creation, making expert advisory services accessible and affordable for families and businesses across all sectors in Surat and beyond.
                  </p>
                </div>
              </Card>
            </motion.div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-about-cta-heading">
              Ready to Start Your Financial Journey?
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground mb-8" data-testid="text-about-cta-description">
              Schedule a free consultation with our expert advisors today
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <Link href="/contact">
              <Button size="lg" className="gap-2" data-testid="button-about-cta">
                Meet Your Financial Advisor
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
