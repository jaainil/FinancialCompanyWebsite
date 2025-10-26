import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Palmtree, PiggyBank, Shield, TrendingUp, ArrowRight, Phone, CheckCircle } from "lucide-react";

const schemes = [
  { title: "National Pension System (NPS)", description: "Government-backed pension scheme with tax benefits and market-linked returns", minAge: "18-70 years" },
  { title: "Atal Pension Yojana (APY)", description: "Guaranteed minimum pension for unorganized sector workers", minAge: "18-40 years" },
  { title: "Provident Fund (PF)", description: "Mandatory employee savings with employer contribution", minAge: "Salaried employees" },
  { title: "Pension Plans", description: "Insurance-based pension plans with life cover and retirement corpus", minAge: "18+ years" },
];

const benefits = [
  { icon: PiggyBank, title: "Tax Benefits", description: "Additional ₹50,000 deduction under 80CCD(1B) for NPS" },
  { icon: Shield, title: "Guaranteed Income", description: "Regular pension ensuring financial independence" },
  { icon: TrendingUp, title: "Compound Growth", description: "Decades of systematic investing creates substantial corpus" },
  { icon: Palmtree, title: "Peaceful Retirement", description: "Maintain your lifestyle without depending on others" },
];

export default function Retirement() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-retirement">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">Retirement Planning</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-retirement-heading">
              Retirement Planning: Secure Your Golden Years
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-retirement-intro">
              Build a robust retirement corpus through NPS, APY, and disciplined SIP planning for financial independence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-why-retirement">Why Start Retirement Planning Early?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Life expectancy in India is increasing, with many people living 25-30 years post-retirement. Without adequate planning, you risk outliving your savings or compromising your lifestyle. Starting early gives you the power of compounding—the most powerful wealth-building tool.
          </p>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">The Power of Starting Early</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Start at Age 25</p>
                <p className="text-sm text-muted-foreground">₹5,000/month for 35 years @ 12% CAGR = <span className="font-bold text-success">₹1.76 Crore</span></p>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Start at Age 35</p>
                <p className="text-sm text-muted-foreground">₹5,000/month for 25 years @ 12% CAGR = <span className="font-bold text-foreground">₹56 Lakh</span></p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4 italic">*Past performance doesn't guarantee future returns. For illustrative purposes only.</p>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-retirement-schemes">Retirement Planning Options</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {schemes.map((scheme, index) => (
              <Card key={index} className="p-6 hover-elevate transition-all" data-testid={`card-retirement-scheme-${index}`}>
                <h3 className="font-semibold text-foreground text-lg mb-2" data-testid={`text-scheme-title-${index}`}>{scheme.title}</h3>
                <p className="text-sm text-muted-foreground mb-4" data-testid={`text-scheme-description-${index}`}>{scheme.description}</p>
                <div className="flex items-center gap-2 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-full inline-flex">
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span data-testid={`text-scheme-age-${index}`}>{scheme.minAge}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-retirement-benefits">Benefits of Systematic Retirement Planning</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-retirement-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-retirement-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-retirement-benefit-description-${index}`}>{benefit.description}</p>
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
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-our-approach">Our Disciplined SIP Approach</h2>
          
          <Card className="p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Calculate Retirement Corpus</h4>
                  <p className="text-sm text-muted-foreground">Determine how much you'll need based on current expenses, inflation, and life expectancy</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Select Optimal Mix</h4>
                  <p className="text-sm text-muted-foreground">Combine NPS, equity mutual funds, and debt for balanced growth and stability</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Automate SIPs</h4>
                  <p className="text-sm text-muted-foreground">Set up automatic monthly investments for disciplined wealth creation</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Review & Rebalance</h4>
                  <p className="text-sm text-muted-foreground">Annual reviews to adjust strategy based on age and market conditions</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-card-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-retirement">How Darp Corporation Guides You</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Calculate your retirement corpus based on your lifestyle goals</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Design optimal mix of NPS, mutual funds, and pension plans</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Set up disciplined SIPs tailored to your age and risk profile</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Regular monitoring and rebalancing to stay on track</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Maximize tax benefits under various sections (80C, 80CCD)</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Start building your retirement corpus today!</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-retirement">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-retirement">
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
