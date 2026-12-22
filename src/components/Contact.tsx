import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Send, Download } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Ready to <span className="text-primary">Get Started?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Whether you're looking for product samples, bulk pricing, or technical specifications, 
            our team is here to help. We respond to all inquiries within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="text-muted-foreground">+91 9448142399</p>
                  <p className="text-sm text-muted-foreground">Mon-Fri, 9AM-6PM IST</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-muted-foreground">rsridhar220962@gmail.com</p>
                  <p className="text-sm text-muted-foreground">24-hour response guarantee</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Manufacturing Facility</h3>
                  <p className="text-muted-foreground">
                    #5, 1st Main, 16 Cross Road<br />
                    AECS Layout, Sanjay Nagar<br />
                    Bangalore – 560 094, Karnataka
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Business Hours</h3>
                  <p className="text-muted-foreground">
                    Monday - Friday: 9:00 AM - 6:00 PM IST<br />
                    Saturday: 10:00 AM - 2:00 PM IST<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Get In Touch</CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name *</label>
                    <Input placeholder="Enter your first name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name *</label>
                    <Input placeholder="Enter your last name" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email *</label>
                    <Input type="email" placeholder="Enter your email" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input placeholder="Enter your phone number" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Company</label>
                    <Input placeholder="Enter your company name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Inquiry Type *</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sample">Product Samples</SelectItem>
                        <SelectItem value="bulk">Bulk Pricing</SelectItem>
                        <SelectItem value="technical">Technical Specifications</SelectItem>
                        <SelectItem value="wellness">Wellness Inquiry</SelectItem>
                        <SelectItem value="fortification">Fortification of any food product</SelectItem>
                        <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Product Interest</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select product of interest" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="powder">Omega-3 Powder</SelectItem>
                      <SelectItem value="oil">Omega-3 Oil</SelectItem>
                      <SelectItem value="both">Both Products</SelectItem>
                      <SelectItem value="custom">Custom Solution</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message *</label>
                  <Textarea 
                    placeholder="Tell us about your requirements, volume needs, timeline, or any questions you have..."
                    className="min-h-[120px]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="hero" className="flex-1">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Download Catalog
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground text-center">
                  * Required fields. We respect your privacy and will never share your information.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <Card className="p-6 text-center hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
            <h3 className="font-semibold mb-2 text-primary">Need Samples?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Request free product samples to test quality and compatibility
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Request Samples
            </Button>
          </Card>

          <Card className="p-6 text-center hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
            <h3 className="font-semibold mb-2 text-primary">Bulk Pricing?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get custom quotes for large volume orders and wholesale pricing
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Get Quote
            </Button>
          </Card>

          <Card className="p-6 text-center hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
            <h3 className="font-semibold mb-2 text-primary">Technical Support?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Speak with our technical team about specifications and applications
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Technical Support
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;