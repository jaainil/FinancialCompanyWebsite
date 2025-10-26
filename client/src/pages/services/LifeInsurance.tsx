import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Heart, Shield, Users, Coins, ArrowRight, Phone, CheckCircle } from "lucide-react";

const benefits = [
  { icon: Heart, title: "Family Security", description: "Protect your loved ones' financial future" },
  { icon: Shield, title: "Debt Coverage", description: "Cover outstanding loans and mortgages" },
  { icon: Users, title: "Income Replacement", description: "Replace lost income for dependents" },
  { icon: Coins, title: "Tax Benefits", description: "Premiums eligible for tax deduction" },
];

const types = [
  { title: "Term Insurance", description: "Pure life cover at affordable premiums for specific term" },
  { title: "Endowment Plans", description: "Life cover + savings component for goal achievement" },
  { title: "ULIPs", description: "Life insurance + market-linked investment returns" },
  { title: "Whole Life Insurance", description: "Lifetime coverage with guaranteed payouts" },
];

export default function LifeInsurance() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-life">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">Life Insurance</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-life-heading">
              Life Insurance: Foundation of Financial Security
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-life-intro">
              Ensure your family's financial stability and peace of mind with comprehensive life insurance coverage.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-why-life">Why Life Insurance Matters</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Life insurance is the cornerstone of any comprehensive financial plan. It ensures that your family's financial goals—from your children's education to mortgage payments—remain achievable even in your absence. It's not about you; it's about protecting those who depend on you.
          </p>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 mb-12">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Who Needs Life Insurance?</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground"><span className="font-semibold">Primary Breadwinners</span> – Protect income that your family depends on</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground"><span className="font-semibold">Parents with Young Children</span> – Secure funds for education and upbringing</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground"><span className="font-semibold">Those with Outstanding Loans</span> – Ensure debt doesn't burden your family</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground"><span className="font-semibold">Business Owners</span> – Protect business continuity and partners</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-types-life">Types of Life Insurance</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {types.map((type, index) => (
              <Card key={index} className="p-6 hover-elevate transition-all" data-testid={`card-life-type-${index}`}>
                <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-life-type-title-${index}`}>{type.title}</h3>
                <p className="text-muted-foreground" data-testid={`text-life-type-description-${index}`}>{type.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-life-benefits">Key Benefits</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-life-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-life-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-life-benefit-description-${index}`}>{benefit.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-card-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-life">How Darp Corporation Guides You</h2>
            <p className="text-lg leading-relaxed mb-6 opacity-95">
              As insurance advisors, we represent multiple insurance companies to find the most appropriate and cost-effective life insurance policy for you.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Assess your family's financial needs and coverage gaps</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Compare policies across leading insurance providers</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Recommend optimal coverage amount and policy type</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Assist with policy application and ongoing support</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Protect your family's future today!</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-life">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-life">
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
