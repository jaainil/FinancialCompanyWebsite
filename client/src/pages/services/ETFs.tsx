import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Coins, TrendingUp, DollarSign, BarChart3, Shield, ArrowRight, Phone, CheckCircle } from "lucide-react";

const benefits = [
  { icon: DollarSign, title: "Low Cost", description: "Lower expense ratios compared to active mutual funds" },
  { icon: Eye, title: "Full Transparency", description: "See exactly what you own at all times" },
  { icon: TrendingUp, title: "Market Returns", description: "Track the performance of indices or asset classes" },
  { icon: BarChart3, title: "Easy Trading", description: "Buy and sell like stocks on the exchange" },
];

import { Eye } from "lucide-react";

export default function ETFs() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-etfs">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">ETFs & Digital Gold</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-etf-heading">
              Modern Investing: ETFs & Digital Gold
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-etf-intro">
              Low-cost, transparent, and modern investment options for diversifying your portfolio efficiently.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-what-are-etfs">What are ETFs?</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Exchange Traded Funds (ETFs) are investment funds that trade on stock exchanges, just like individual stocks. An ETF holds a basket of assets—such as stocks, bonds, or commodities—and typically tracks the performance of a specific index, sector, or asset class.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Unlike mutual funds where NAV is calculated once daily, ETFs are traded throughout the day at market prices, providing real-time pricing and high liquidity.
            </p>
          </div>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">ETF vs Mutual Funds</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-4">Traditional Mutual Funds</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• NAV calculated once per day</li>
                  <li>• Often actively managed</li>
                  <li>• Higher expense ratios</li>
                  <li>• Direct application to fund house</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">ETFs</h4>
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Trade like stocks (real-time)</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Passively track indices</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Lower expense ratios</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Buy/sell through Demat account</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-etf-benefits">Benefits of ETF Investing</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-etf-benefit-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-etf-benefit-title-${index}`}>{benefit.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-etf-benefit-description-${index}`}>{benefit.description}</p>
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
          <div className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-digital-gold-heading">Digital Gold & Silver</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Digital gold and silver allow you to invest in precious metals without the hassle of physical storage. You can buy, sell, and accumulate gold and silver in small quantities starting from as little as ₹1.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Coins className="h-10 w-10 text-secondary" />
                <h3 className="font-semibold text-foreground text-lg">Digital Gold</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">24K gold backed by physical reserves</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">No making charges or storage worries</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Option for physical delivery if needed</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Instant buying and selling</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-10 w-10 text-primary" />
                <h3 className="font-semibold text-foreground text-lg">Why Add Precious Metals?</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Hedge against inflation and currency fluctuation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Diversification beyond equities and bonds</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Historical store of value during crises</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Low correlation with stock markets</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-card-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-etf">How Darp Corporation Guides You</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Recommend suitable ETFs based on your investment goals and horizon</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Facilitate ETF trading through your Demat account</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Guide on optimal allocation to digital gold/silver for diversification</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Educate on cost benefits and tax implications of ETF investing</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Diversify your portfolio with modern investment options!</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-etf">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-etf">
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
