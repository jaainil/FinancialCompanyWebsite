import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertConsultationRequestSchema, type InsertConsultationRequest } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<InsertConsultationRequest>({
    resolver: zodResolver(insertConsultationRequestSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      serviceInterest: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertConsultationRequest) => {
      return await apiRequest("POST", "/api/consultation", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Request Submitted!",
        description: "We'll contact you within 24 hours to schedule your consultation.",
      });
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or call us directly at 9825675827",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertConsultationRequest) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-contact-heading">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-contact-intro">
              Schedule your free financial consultation or visit our office in Surat
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-form-heading">
                Book Your Free Consultation
              </h2>

              {isSubmitted ? (
                <Card className="p-12 text-center bg-gradient-to-br from-success/10 to-primary/10">
                  <div className="w-20 h-20 bg-success text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="h-10 w-10" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Thank You!</h3>
                  <p className="text-muted-foreground mb-6">
                    Your consultation request has been received. We'll contact you within 24 hours to schedule your appointment.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" data-testid="button-submit-another">
                    Submit Another Request
                  </Button>
                </Card>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Enter your full name" data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input {...field} type="tel" placeholder="10-digit mobile number" data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" placeholder="your.email@example.com" data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="serviceInterest"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Interest *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-service">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="stock-market">Stock Market & Equity</SelectItem>
                              <SelectItem value="pms">Portfolio Management (PMS)</SelectItem>
                              <SelectItem value="mutual-funds">Mutual Funds</SelectItem>
                              <SelectItem value="etfs">ETFs & Digital Gold</SelectItem>
                              <SelectItem value="life-insurance">Life Insurance</SelectItem>
                              <SelectItem value="health-insurance">Health Insurance</SelectItem>
                              <SelectItem value="general-insurance">General Insurance</SelectItem>
                              <SelectItem value="retirement">Retirement Planning</SelectItem>
                              <SelectItem value="comprehensive">Comprehensive Financial Planning</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message *</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="Tell us about your financial goals and how we can help"
                              rows={5}
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full gap-2" 
                      disabled={mutation.isPending}
                      data-testid="button-submit-form"
                    >
                      <Send className="h-5 w-5" />
                      {mutation.isPending ? "Submitting..." : "Schedule Free Consultation"}
                    </Button>
                  </form>
                </Form>
              )}
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-contact-info-heading">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <Card className="p-6">
                    <div className="flex gap-4">
                      <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Office Address</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-contact-address">
                          14, Ruchi Shopping Centre, Kawas Patiya,<br />
                          Opp. Ichhapor Police Station,<br />
                          Surat, Gujarat – 394510
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex gap-4">
                      <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                        <div className="space-y-1">
                          <a href="tel:+919825675827" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="link-contact-phone-1">
                            +91 9825675827
                          </a>
                          <a href="tel:+919825228575" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="link-contact-phone-2">
                            +91 9825228575
                          </a>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex gap-4">
                      <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Email</h3>
                        <a href="mailto:darpcorp@gmail.com" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-contact-email">
                          darpcorp@gmail.com
                        </a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex gap-4">
                      <Clock className="h-6 w-6 text-primary flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Office Hours</h3>
                        <div className="text-sm text-muted-foreground space-y-1" data-testid="text-contact-hours">
                          <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
                          <p>Saturday - Sunday: 9:00 AM - 1:00 PM</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-[#25D366]/10 border-[#25D366]/20">
                    <div className="flex gap-4">
                      <SiWhatsapp className="h-6 w-6 text-[#25D366] flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                        <p className="text-sm text-muted-foreground mb-3">Get instant responses to your queries</p>
                        <a
                          href="https://wa.me/919825675827"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="default" className="gap-2 bg-[#25D366] hover:bg-[#20BA5A]" data-testid="button-whatsapp-contact">
                            <SiWhatsapp className="h-4 w-4" />
                            Message on WhatsApp
                          </Button>
                        </a>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-8" data-testid="text-map-heading">
            Visit Our Office
          </h2>
          <Card className="overflow-hidden">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.0!2d72.7!3d21.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEyJzAwLjAiTiA3MsKwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Darp Corporation Office Location"
                data-testid="iframe-map"
              />
            </div>
          </Card>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Easily accessible from major areas in Surat. Free parking available.
          </p>
        </div>
      </section>
    </div>
  );
}
