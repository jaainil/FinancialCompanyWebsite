import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Star, Quote, ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Patel",
    goal: "Child Education Planning",
    quote: "Darp Corporation helped me systematically plan for my daughter's engineering education. Their disciplined SIP approach made it achievable without any financial stress. Today, she's studying at a top college, and I have no education loan burden.",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Meena Shah",
    goal: "Retirement Security",
    quote: "In true terms... wealth creators! Mr. Piyush Jani's guidance during the 2020 market downturn was invaluable. Instead of panic selling, we stayed invested and achieved our retirement corpus goal ahead of schedule.",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Amit Desai",
    goal: "Dream House Purchase",
    quote: "The team at Darp Corporation mapped out my financial goals with precision. Their advice on balancing investments and savings helped me purchase my dream home in just 5 years. Highly professional service!",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Priya Joshi",
    goal: "Child Marriage Planning",
    quote: "Planning for my son's wedding seemed overwhelming, but Darp Corporation made it simple. Their goal-based mutual fund planning ensured I had sufficient funds when the time came. Very grateful for their long-term vision.",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Ketan Mehta",
    goal: "Business Protection",
    quote: "As a business owner, I needed comprehensive insurance coverage. Darp Corporation analyzed my needs and provided the perfect mix of life, health, and general insurance. Their unbiased advice saved me money while increasing my coverage.",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Sanjay Parikh",
    goal: "Wealth Creation",
    quote: "I've been with Darp Corporation for 8 years now. Their stock market guidance and PMS recommendations have consistently outperformed. What I appreciate most is their transparency and no-pressure approach.",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Deepa Trivedi",
    goal: "Financial Discipline",
    quote: "Before meeting Darp Corporation, I had no financial plan. They instilled discipline in my investments and helped me understand the importance of diversification. My financial confidence has grown tremendously.",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Hitesh Rana",
    goal: "Tax-Efficient Investing",
    quote: "The tax-saving strategies suggested by Mr. Piyush Jani have been excellent. They recommended the right mix of ELSS, NPS, and insurance that not only built wealth but also optimized my tax outgo significantly.",
    rating: 5,
    location: "Surat, Gujarat",
  },
  {
    name: "Neha Kapadia",
    goal: "Portfolio Diversification",
    quote: "Darp Corporation introduced me to ETFs and digital gold when I was only investing in mutual funds. This diversification has made my portfolio more resilient. Their educational approach is what sets them apart.",
    rating: 5,
    location: "Surat, Gujarat",
  },
];

export default function Testimonials() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-testimonials-page-heading">
              Client Success Stories
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-testimonials-page-intro">
              Hear from families across Surat who achieved their financial dreams with our guidance
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 hover-elevate transition-all" data-testid={`card-testimonial-full-${index}`}>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                      <Quote className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-secondary text-secondary" data-testid={`icon-testimonial-star-${index}-${i}`} />
                      ))}
                    </div>
                    
                    <blockquote className="text-lg text-muted-foreground italic leading-relaxed mb-6" data-testid={`text-testimonial-full-quote-${index}`}>
                      "{testimonial.quote}"
                    </blockquote>
                    
                    <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-border">
                      <div>
                        <p className="font-semibold text-foreground text-lg" data-testid={`text-testimonial-full-name-${index}`}>
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-full-location-${index}`}>
                          {testimonial.location}
                        </p>
                      </div>
                      <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium" data-testid={`text-testimonial-full-goal-${index}`}>
                        Goal: {testimonial.goal}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Card className="p-12 bg-gradient-to-br from-primary/5 to-secondary/5 max-w-3xl mx-auto">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-your-story-heading">
                Your Success Story Starts Here
              </h3>
              <p className="text-lg text-muted-foreground mb-8" data-testid="text-your-story-description">
                Join hundreds of satisfied clients who achieved their financial goals with Darp Corporation
              </p>
              <Link href="/contact">
                <Button size="lg" className="gap-2" data-testid="button-testimonials-cta">
                  Schedule Your Free Consultation
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold mb-3" data-testid="text-stat-rating">5.0</div>
              <div className="flex justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="opacity-90">Average Client Rating</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-3" data-testid="text-stat-experience">13+</div>
              <p className="opacity-90">Years of Experience</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-3" data-testid="text-stat-clients">1000+</div>
              <p className="opacity-90">Families Served</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
