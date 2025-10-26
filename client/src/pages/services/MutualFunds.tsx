import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Target, PiggyBank, Shield, TrendingUp, Users, ArrowRight, Phone, CheckCircle } from "lucide-react";

const benefits = [
  { icon: Users, title: "Professional Management", description: "Expert fund managers handle your investments" },
  { icon: PiggyBank, title: "Low Entry Barrier", description: "Start with as little as ₹500 per month through SIP" },
  { icon: Shield, title: "Diversification", description: "Spread risk across multiple securities automatically" },
  { icon: TrendingUp, title: "Tax Benefits", description: "ELSS funds offer tax deduction under Section 80C" },
];

const sipBenefits = [
  "Rupee Cost Averaging reduces market timing risk",
  "Power of compounding multiplies your wealth",
  "Disciplined investing builds financial habits",
  "Flexibility to increase, pause, or stop anytime",
];

export default function MutualFunds() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-mutual-funds">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">Mutual Funds</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-mf-heading">
              Goal-Based Mutual Fund Planning
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-mf-intro">
              Achieve your financial goals systematically with professionally managed mutual fund investments and strategic SIP planning.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-what-are-mf">What are Mutual Funds?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            A mutual fund is an investment vehicle that pools money from multiple investors to purchase a diversified portfolio of stocks, bonds, or other securities. Professional fund managers make investment decisions on behalf of all investors.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            As an AMFI-registered Mutual Fund Distributor, Darp Corporation can analyze your needs and goals, recommend suitable mutual fund schemes from nearly any fund house in India, and facilitate your investments.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-mf-benefits">Why Choose Mutual Funds?</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-mf-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-mf-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-mf-benefit-description-${index}`}>{benefit.description}</p>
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
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-sip-power">The Power of SIP (Systematic Investment Plan)</h2>
          
          <Card className="p-8 mb-8">
            <p className="text-muted-foreground leading-relaxed mb-6">
              SIP is a method of investing a fixed amount regularly in mutual funds. Instead of investing a lump sum, you invest smaller amounts monthly, making wealth creation accessible and disciplined.
            </p>
            <div className="grid gap-4">
              {sipBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground" data-testid={`text-sip-benefit-${index}`}>{benefit}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-secondary/10 to-primary/10">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Goal-Based Planning Examples</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Target className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Child's Education (15 years)</p>
                  <p className="text-sm text-muted-foreground">Equity-oriented funds for long-term growth potential</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Target className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Home Down Payment (5 years)</p>
                  <p className="text-sm text-muted-foreground">Balanced funds with moderate risk-return profile</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Target className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Retirement Corpus (20+ years)</p>
                  <p className="text-sm text-muted-foreground">Mix of equity and debt funds for optimal growth</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-card-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-mf">How Darp Corporation Guides You</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Comprehensive financial goal mapping and timeline planning</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Recommend suitable mutual fund schemes from top fund houses</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Set up SIPs with optimal amount and frequency for your goals</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Regular portfolio review and rebalancing as needed</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>AMFI-registered expertise ensuring regulatory compliance</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Start your SIP journey today!</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-mf">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-mf">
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
