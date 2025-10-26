import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Heart, Activity, Users, Shield, ArrowRight, Phone, CheckCircle } from "lucide-react";

const benefits = [
  { icon: Heart, title: "Medical Coverage", description: "Hospitalization, surgery, and treatment costs covered" },
  { icon: Activity, title: "Cashless Treatment", description: "Network hospitals allow treatment without upfront payment" },
  { icon: Users, title: "Family Protection", description: "Cover spouse, children, and parents under one policy" },
  { icon: Shield, title: "Lifetime Renewability", description: "Continuous coverage throughout your life" },
];

export default function HealthInsurance() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-health">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">Health Insurance</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-health-heading">
              Health Insurance: Medical Coverage for Your Family
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-health-intro">
              Rising medical costs make health insurance essential. Protect your family's health and your savings.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-why-health">Why Health Insurance is Critical</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            With medical inflation running at 10-15% annually in India, a single hospitalization can wipe out years of savings. Health insurance ensures you get the best medical care without financial stress, allowing you to focus on recovery rather than bills.
          </p>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">What's Covered?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Hospitalization expenses (room, nursing, ICU)</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Surgical procedures and doctor fees</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Pre and post-hospitalization costs</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Ambulance charges</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Day care procedures</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Diagnostic tests and investigations</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Critical illness coverage (optional)</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Annual health check-ups</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-health-benefits">Key Benefits</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-health-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-health-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-health-benefit-description-${index}`}>{benefit.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-policy-types">Policy Options</h2>
          
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-foreground text-lg mb-2">Individual Health Insurance</h3>
              <p className="text-muted-foreground text-sm">Coverage for a single person with customized sum insured</p>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold text-foreground text-lg mb-2">Family Floater Plans</h3>
              <p className="text-muted-foreground text-sm">One policy covering entire family with shared sum insured</p>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold text-foreground text-lg mb-2">Senior Citizen Plans</h3>
              <p className="text-muted-foreground text-sm">Specialized coverage for parents above 60 years</p>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold text-foreground text-lg mb-2">Critical Illness Plans</h3>
              <p className="text-muted-foreground text-sm">Lump sum payout on diagnosis of specified critical illnesses</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-card-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-health">How Darp Corporation Guides You</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Assess your family's health coverage needs and existing gaps</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Compare plans across multiple insurance providers for best value</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Recommend optimal sum insured based on family size and medical history</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Assist with policy purchase and claim settlement support</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Secure your family's health today!</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-health">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-health">
                    Book Consultation
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
