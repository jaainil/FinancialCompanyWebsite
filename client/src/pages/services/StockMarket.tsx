import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { TrendingUp, BarChart3, PieChart, Shield, CheckCircle, ArrowRight, Phone } from "lucide-react";

const benefits = [
  { icon: TrendingUp, title: "Capital Appreciation", description: "Grow your wealth through strategic equity investments" },
  { icon: BarChart3, title: "Dividend Income", description: "Earn regular income from profitable companies" },
  { icon: PieChart, title: "Portfolio Diversification", description: "Spread risk across multiple sectors and companies" },
  { icon: Shield, title: "Professional Guidance", description: "Expert research and personalized investment advice" },
];

const steps = [
  { title: "Open Demat & Trading Account", description: "Complete KYC formalities with PAN and Aadhaar" },
  { title: "Get Research & Guidance", description: "Receive expert stock recommendations and market analysis" },
  { title: "Execute Trades", description: "Buy and sell stocks through our Jainam Broking platform" },
  { title: "Track & Optimize", description: "Monitor your portfolio and rebalance as needed" },
];

export default function StockMarket() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-stock-market">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">Stock Market & Equity</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-stock-heading">
              Master the Stock Market: Expert Equity Investing Guidance
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-stock-intro">
              Build wealth through strategic stock market investments with professional guidance from Darp Corporation, an Authorised Person of Jainam Broking Limited.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-what-is-equity">What is Equity Investing?</h2>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-6" data-testid="text-equity-description-1">
              Investing in the stock market involves buying stocks, also known as shares or equities. A single share represents a unit of ownership in a public company. When you buy a company's stock, you become a shareholder and a part-owner of that business.
            </p>

            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4 mt-12">How You Earn Returns</h3>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Capital Appreciation
                </h4>
                <p className="text-muted-foreground text-sm">
                  The value of the stock increases over time, allowing you to sell it for a profit. This is the primary way most investors build wealth in the stock market.
                </p>
              </Card>
              
              <Card className="p-6">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-primary" />
                  Dividends
                </h4>
                <p className="text-muted-foreground text-sm">
                  Companies distribute a portion of their profits to shareholders, providing a potential income stream separate from stock price appreciation.
                </p>
              </Card>
            </div>

            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4 mt-12">Understanding the Markets</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In India, stock transactions take place on two main exchanges:
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground"><span className="font-semibold text-foreground">National Stock Exchange (NSE)</span> - India's largest stock exchange by trading volume</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground"><span className="font-semibold text-foreground">Bombay Stock Exchange (BSE)</span> - Asia's oldest stock exchange established in 1875</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-how-to-start">How to Get Started</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <Card key={index} className="p-6 text-center" data-testid={`card-step-${index}`}>
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-foreground mb-3" data-testid={`text-step-title-${index}`}>{step.title}</h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-step-description-${index}`}>{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-benefits-heading">Benefits of Investing with Us</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-benefit-description-${index}`}>{benefit.description}</p>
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
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-we-help">How Darp Corporation Guides You</h2>
            <p className="text-lg leading-relaxed mb-6 opacity-95">
              As an <span className="font-semibold">Authorised Person of Jainam Broking Limited</span>, Darp Corporation provides a seamless and robust platform for all your equity investment needs.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Facilitate Demat and Trading account opening with complete KYC support</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Provide expert research, stock recommendations, and market analysis</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Combine personalized local service with powerful trading infrastructure</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Act as your trusted link to national stock markets (NSE & BSE)</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Ready to start your equity investing journey?</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-stock">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-stock">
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
