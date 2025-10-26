import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, Car, Briefcase, Shield, ArrowRight, Phone, CheckCircle } from "lucide-react";

const types = [
  { icon: Home, title: "Home Insurance", description: "Protect your home and contents against fire, theft, natural disasters" },
  { icon: Car, title: "Motor Insurance", description: "Comprehensive coverage for your car and two-wheeler" },
  { icon: Briefcase, title: "Business Insurance", description: "Protect your business assets, inventory, and liability" },
  { icon: Shield, title: "Travel Insurance", description: "Coverage for medical emergencies and trip cancellations abroad" },
];

export default function GeneralInsurance() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb-general">
            <Link href="/">Home</Link> / <Link href="/">Services</Link> / <span className="text-foreground">General Insurance</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-general-heading">
              General Insurance: Protect Your Assets
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-general-intro">
              Comprehensive coverage for your home, vehicle, business, and other valuable assets.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-what-is-general">What is General Insurance?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            General insurance, also known as non-life insurance, provides financial protection against losses and damages to your property and assets. Unlike life insurance which covers people, general insurance covers your valuable possessions—from your home and car to your business and travel plans.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12" data-testid="text-types-general">Types of General Insurance</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {types.map((type, index) => {
              const Icon = type.icon;
              return (
                <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-general-type-${index}`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-3" data-testid={`text-general-type-title-${index}`}>{type.title}</h3>
                      <p className="text-muted-foreground" data-testid={`text-general-type-description-${index}`}>{type.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-detailed-coverage">Detailed Coverage Options</h2>
          </div>

          <Card className="p-8">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Home Insurance</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground mb-2">Structure Coverage</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Fire and allied perils</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Natural disasters (earthquake, floods)</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Burglary and theft</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground mb-2">Contents Coverage</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Furniture and electronics</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Jewelry and valuables</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Personal belongings</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Motor Insurance</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Third-Party Insurance (Mandatory)</h4>
                <p className="text-sm text-muted-foreground">Covers legal liability for injury or death to third parties and damage to third-party property</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Comprehensive Insurance (Recommended)</h4>
                <p className="text-sm text-muted-foreground mb-2">Third-party coverage plus own damage coverage including:</p>
                <ul className="space-y-2 text-sm text-muted-foreground pl-4">
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Accidents and collisions</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Theft and vandalism</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Natural calamities</li>
                  <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-success mt-0.5" /> Personal accident cover for owner-driver</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-card-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <h2 className="font-serif text-3xl font-bold mb-6 text-center" data-testid="text-how-darp-helps-general">How Darp Corporation Guides You</h2>
            <p className="text-lg leading-relaxed mb-6 opacity-95">
              As insurance advisors representing multiple insurance companies, we find the most appropriate and cost-effective coverage for your assets.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Assess the value of your assets and determine adequate coverage</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Compare policies across leading general insurance providers</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Recommend optimal coverage with appropriate add-ons</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span>Assist with policy purchase, renewals, and claim support</span>
              </li>
            </ul>
            <div className="text-center">
              <p className="text-lg mb-6 opacity-95">Protect your valuable assets today!</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <a href="tel:+919825675827">
                  <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-general">
                    <Phone className="h-5 w-5" />
                    Call: 9825675827
                  </Button>
                </a>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-general">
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
