import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const services = [
  { name: "Stock Market & Equity", href: "/services/stock-market" },
  { name: "Portfolio Management", href: "/services/pms" },
  { name: "Mutual Funds", href: "/services/mutual-funds" },
  { name: "ETFs & Digital Gold", href: "/services/etfs" },
  { name: "Life Insurance", href: "/services/life-insurance" },
  { name: "Health Insurance", href: "/services/health-insurance" },
  { name: "General Insurance", href: "/services/general-insurance" },
  { name: "Retirement Planning", href: "/services/retirement" },
  { name: "Fixed Deposits", href: "/services/fixed-deposits" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold text-primary mb-4">
              Darp <span className="text-secondary">Corporation</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Your lifelong partner in wealth creation. A 360° financial solution for your family's future since 2011.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919825675827"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2"
                data-testid="button-whatsapp-footer"
              >
                <SiWhatsapp className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" data-testid="link-footer-home">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/about" data-testid="link-footer-about">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/testimonials" data-testid="link-footer-testimonials">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors">Testimonials</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" data-testid="link-footer-contact">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.href}>
                  <Link href={service.href} data-testid={`link-footer-service-${service.href.split('/').pop()}`}>
                    <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {service.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground" data-testid="text-footer-address">
                  14, Ruchi Shopping Centre, Kawas Patiya, Opp. Ichhapor Police Station, Surat – 394510
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <a href="tel:+919825675827" className="text-muted-foreground hover:text-primary transition-colors block" data-testid="link-footer-phone-1">
                    9825675827
                  </a>
                  <a href="tel:+919825228575" className="text-muted-foreground hover:text-primary transition-colors block" data-testid="link-footer-phone-2">
                    9825228575
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:darpcorp@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-email">
                  darpcorp@gmail.com
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="text-sm text-muted-foreground" data-testid="text-footer-hours">
                  <div>Mon-Fri: 9 AM - 8 PM</div>
                  <div>Sat-Sun: 9 AM - 1 PM</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © {new Date().getFullYear()} Darp Corporation. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-gstn">
              GSTN: 24ABGPJ0874J2ZM | Established 2011
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
