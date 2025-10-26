import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Menu, X, ChevronDown } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const services = [
  { title: "Stock Market & Equity", href: "/services/stock-market", description: "Direct equity investing & Demat account services" },
  { title: "Portfolio Management (PMS)", href: "/services/pms", description: "Bespoke wealth creation for HNIs" },
  { title: "Mutual Funds", href: "/services/mutual-funds", description: "Goal-based SIP planning & fund selection" },
  { title: "ETFs & Digital Gold", href: "/services/etfs", description: "Modern, low-cost investing options" },
  { title: "Life Insurance", href: "/services/life-insurance", description: "Comprehensive life coverage solutions" },
  { title: "Health Insurance", href: "/services/health-insurance", description: "Medical coverage for your family" },
  { title: "General Insurance", href: "/services/general-insurance", description: "Property & asset protection" },
  { title: "Retirement Planning", href: "/services/retirement", description: "NPS, APY & pension solutions" },
  { title: "Fixed Deposits", href: "/services/fixed-deposits", description: "Guaranteed returns & capital protection" },
];

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <>
      <div className="bg-primary text-primary-foreground py-2">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+919825675827" className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1" data-testid="link-phone-header">
                <Phone className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">9825675827</span>
              </a>
              <a href="mailto:darpcorp@gmail.com" className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1" data-testid="link-email-header">
                <Mail className="h-3.5 w-3.5" />
                <span className="hidden md:inline">darpcorp@gmail.com</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs hidden lg:inline">Mon-Fri: 9 AM - 8 PM | Sat-Sun: 9 AM - 1 PM</span>
              <a 
                href="https://wa.me/919825675827" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1"
                data-testid="link-whatsapp-header"
              >
                <SiWhatsapp className="h-4 w-4" />
                <span className="hidden sm:inline text-xs font-medium">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" data-testid="link-home">
              <div className="flex items-center gap-3">
                <div className="text-2xl font-serif font-bold text-primary">
                  Darp <span className="text-secondary">Corporation</span>
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link href="/" data-testid="link-nav-home">
                      <NavigationMenuLink className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${location === "/" ? "text-primary" : "text-foreground"}`}>
                        Home
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-sm font-medium" data-testid="button-services-menu">
                      Services
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid w-[600px] gap-3 p-6 md:grid-cols-2">
                        {services.map((service) => (
                          <Link key={service.href} href={service.href} data-testid={`link-service-${service.href.split('/').pop()}`}>
                            <div className="group rounded-md p-4 hover-elevate active-elevate-2 transition-all">
                              <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                                {service.title}
                              </div>
                              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                {service.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <Link href="/about" data-testid="link-nav-about">
                      <NavigationMenuLink className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${location === "/about" ? "text-primary" : "text-foreground"}`}>
                        About Us
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <Link href="/testimonials" data-testid="link-nav-testimonials">
                      <NavigationMenuLink className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${location === "/testimonials" ? "text-primary" : "text-foreground"}`}>
                        Testimonials
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <Link href="/contact" data-testid="link-nav-contact">
                      <NavigationMenuLink className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${location === "/contact" ? "text-primary" : "text-foreground"}`}>
                        Contact
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <Link href="/contact">
                <Button size="default" data-testid="button-book-consultation">
                  Book Consultation
                </Button>
              </Link>
              
              <ThemeToggle />
            </nav>

            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="px-6 py-4 space-y-4">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-home">
                <div className={`py-2 text-sm font-medium ${location === "/" ? "text-primary" : "text-foreground"}`}>
                  Home
                </div>
              </Link>

              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between w-full py-2 text-sm font-medium"
                  data-testid="button-mobile-services"
                >
                  Services
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 mt-2 space-y-2">
                    {services.map((service) => (
                      <Link 
                        key={service.href} 
                        href={service.href}
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`link-mobile-service-${service.href.split('/').pop()}`}
                      >
                        <div className="py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                          {service.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/about" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-about">
                <div className={`py-2 text-sm font-medium ${location === "/about" ? "text-primary" : "text-foreground"}`}>
                  About Us
                </div>
              </Link>

              <Link href="/testimonials" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-testimonials">
                <div className={`py-2 text-sm font-medium ${location === "/testimonials" ? "text-primary" : "text-foreground"}`}>
                  Testimonials
                </div>
              </Link>

              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-contact">
                <div className={`py-2 text-sm font-medium ${location === "/contact" ? "text-primary" : "text-foreground"}`}>
                  Contact
                </div>
              </Link>

              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full" data-testid="button-mobile-consultation">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
