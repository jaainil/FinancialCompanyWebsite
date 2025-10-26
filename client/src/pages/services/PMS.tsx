import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Award, Target, Eye, Shield, TrendingUp, ArrowRight, Phone, CheckCircle } from "lucide-react";

const pmsTypes = [
  { title: "Discretionary PMS", description: "Portfolio manager has complete autonomy to make all investment decisions on your behalf" },
  { title: "Non-Discretionary PMS", description: "Manager provides recommendations, but final decision rests with you" },
  { title: "Advisory PMS", description: "Receive expert advice while you execute trades independently" },
];

const benefits = [
  { icon: Award, title: "Professional Expertise", description: "Direct access to seasoned fund managers and research teams" },
  { icon: Target, title: "Customization", description: "Strategies tailored to your specific risk tolerance and goals" },
  { icon: Eye, title: "Transparency", description: "Real-time portfolio tracking with complete visibility" },
  { icon: Shield, title: "Risk Management", description: "Active diversification and professional rebalancing" },
];

export default function PMS() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-pms">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">Portfolio Management Services</span>
          </nav>
          
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-semibold mb-6">
              For High Net Worth Individuals
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-pms-heading">
              Bespoke Wealth Creation: Portfolio Management Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-pms-intro">
              Sophisticated, professional investment services designed for serious investors seeking customized wealth creation strategies.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-what-is-pms">What is Portfolio Management Services (PMS)?</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Portfolio Management Services (PMS) are sophisticated investment services designed primarily for High-Net-Worth Individuals (HNIs). A PMS provides a customized investment portfolio, professionally managed by expert portfolio managers and research teams, to help you achieve specific financial goals.
            </p>
          </div>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Key Difference: PMS vs Mutual Funds</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Mutual Funds</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><span className="text-muted-foreground">•</span> You own units of a pooled fund</li>
                  <li className="flex gap-2"><span className="text-muted-foreground">•</span> Standardized strategies</li>
                  <li className="flex gap-2"><span className="text-muted-foreground">•</span> Lower minimum investment</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">PMS</h4>
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Direct ownership of securities</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Fully customized strategies</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Minimum ₹50 lakhs+ investment</li>
                </ul>
              </div>
            </div>
          </Card>

          <div>
            <p className="text-muted-foreground leading-relaxed">
              The critical advantage of PMS is that you have <span className="font-semibold text-foreground">direct ownership</span> of individual securities (stocks, bonds, etc.) in your personal Demat account. This allows for much higher customization, transparency, and tax-optimization strategies. SEBI mandates a minimum investment of typically ₹50 lakhs or more.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-pms-types">Types of PMS</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {pmsTypes.map((type, index) => (
              <Card key={index} className="p-6 text-center hover-elevate transition-all" data-testid={`card-pms-type-${index}`}>
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-foreground mb-3" data-testid={`text-pms-type-title-${index}`}>{type.title}</h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-pms-type-description-${index}`}>{type.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-pms-benefits">Benefits of PMS</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-pms-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-pms-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-pms-benefit-description-${index}`}>{benefit.description}</p>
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
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-pms">How Darp Corporation Guides You</h2>
            <p className="text-lg leading-relaxed mb-8 opacity-95">
              PMS is a premium service for serious investors. As your trusted financial advisor, Darp Corporation's role is comprehensive and personalized:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Conduct in-depth analysis of your wealth creation objectives and risk profile</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Recommend suitable SEBI-registered PMS providers from our vetted network</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Ensure the PMS strategy aligns perfectly with your long-term goals</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Provide ongoing support and performance monitoring</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Ready to explore bespoke portfolio management?</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-pms">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-pms">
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
