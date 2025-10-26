import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Lock, Shield, TrendingUp, Percent, ArrowRight, Phone, CheckCircle } from "lucide-react";

const benefits = [
  { icon: Lock, title: "Capital Protection", description: "100% principal amount guaranteed and protected" },
  { icon: Percent, title: "Fixed Returns", description: "Predetermined interest rate known upfront" },
  { icon: Shield, title: "Low Risk", description: "Safest investment option for conservative investors" },
  { icon: TrendingUp, title: "Tax Benefits", description: "Tax-saving FDs under Section 80C available" },
];

const types = [
  { title: "Regular Fixed Deposits", description: "Standard FDs with tenure from 7 days to 10 years", rate: "5.0% - 7.5% p.a." },
  { title: "Senior Citizen FDs", description: "Higher interest rates for investors above 60 years", rate: "5.5% - 8.0% p.a." },
  { title: "Tax-Saver FDs", description: "5-year lock-in with Section 80C tax deduction", rate: "6.0% - 7.5% p.a." },
  { title: "Corporate FDs", description: "Higher returns from non-banking financial companies", rate: "7.0% - 9.0% p.a." },
];

export default function FixedDeposits() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-fixed-deposits">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">Fixed Deposits</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-fd-heading">
              Fixed Deposits: Stability That Safeguards Your Growth
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-fd-intro">
              Secure, predictable returns with guaranteed capital protection from trusted banks and NBFCs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-what-are-fds">What are Fixed Deposits?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            A Fixed Deposit (FD) is a financial instrument offered by banks and NBFCs that provides investors with a higher rate of interest than a regular savings account, until the maturity date. You invest a lump sum for a fixed tenure at a predetermined interest rate, and at maturity, you receive your principal plus accumulated interest.
          </p>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Why Choose Fixed Deposits?</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Perfect for risk-averse investors seeking guaranteed returns</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Ideal for short to medium-term financial goals</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Deposits up to ₹5 lakh per bank are insured by DICGC</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Can be used as collateral for loans at lower interest rates</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-fd-types">Types of Fixed Deposits</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {types.map((type, index) => (
              <Card key={index} className="p-6 hover-elevate transition-all" data-testid={`card-fd-type-${index}`}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-semibold text-foreground text-lg" data-testid={`text-fd-type-title-${index}`}>{type.title}</h3>
                  <div className="bg-success/10 text-success px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                    {type.rate}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground" data-testid={`text-fd-type-description-${index}`}>{type.description}</p>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground italic">*Interest rates are indicative and vary by institution. Actual rates subject to change.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-fd-benefits">Key Benefits</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-fd-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-fd-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-fd-benefit-description-${index}`}>{benefit.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-interest-options">Interest Payout Options</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <h3 className="font-semibold text-foreground mb-2">Cumulative FD</h3>
              <p className="text-sm text-muted-foreground">Interest compounded quarterly and paid at maturity along with principal</p>
              <div className="mt-4 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-full inline-flex">Best for long-term</div>
            </Card>
            <Card className="p-6 text-center">
              <h3 className="font-semibold text-foreground mb-2">Non-Cumulative FD</h3>
              <p className="text-sm text-muted-foreground">Interest paid out monthly, quarterly, half-yearly, or annually</p>
              <div className="mt-4 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-full inline-flex">Regular income</div>
            </Card>
            <Card className="p-6 text-center">
              <h3 className="font-semibold text-foreground mb-2">Reinvestment FD</h3>
              <p className="text-sm text-muted-foreground">Interest automatically reinvested to maximize returns through compounding</p>
              <div className="mt-4 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-full inline-flex">Maximum growth</div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-fd-strategy">Strategic FD Planning</h2>
          
          <Card className="p-8">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">FD Laddering Strategy</h3>
            <p className="text-muted-foreground mb-6">
              Instead of investing all your money in a single FD, split it across multiple FDs with different maturity dates. This strategy:
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Provides regular liquidity as FDs mature at different times</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Allows you to reinvest at potentially higher rates</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Reduces the risk of locking all funds at low interest rates</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Avoids premature withdrawal penalties</span>
              </div>
            </div>
            <div className="bg-muted p-4 rounded-md">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Example:</span> If you have ₹10 lakh to invest, split it into 5 FDs of ₹2 lakh each with tenures of 1, 2, 3, 4, and 5 years. As each FD matures, you can reinvest at prevailing rates.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-card-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-fd">How Darp Corporation Guides You</h2>
            <p className="text-lg leading-relaxed mb-6 opacity-95">
              As comprehensive financial planners, we help you optimize your FD investments across our network of partner banks and NBFCs.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Compare FD rates across multiple banks and NBFCs to get the best returns</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Design FD laddering strategies tailored to your liquidity needs</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Advise on optimal allocation between FDs and other investment options</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Assist with FD opening, renewals, and maturity management</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Maximize tax benefits through tax-saving FDs under Section 80C</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Secure your capital with competitive FD rates!</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-fd">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-fd">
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
