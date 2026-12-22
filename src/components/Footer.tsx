import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Aamruth Virgin <span className="text-accent">Omega 3</span>
              </h3>
              <p className="opacity-90 leading-relaxed">
                Leading manufacturer of premium plant-based omega-3 products. 
                14 years of excellence in sustainable nutrition solutions.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span>+91 9448142399</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span>rsridhar220962@gmail.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>#5, 1st Main, 16 Cross Road, AECS Layout, Sanjay Nagar, Bangalore – 560 094, Karnataka</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="space-y-3">
              <Link to="/#home" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/#products" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Products
              </Link>
              <Link to="/#benefits" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Benefits
              </Link>
              <Link to="/#quality" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Quality Assurance
              </Link>
              <Link to="/#about" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                About Us
              </Link>
              <Link to="/#contact" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Products */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Our Products</h4>
            <nav className="space-y-3">
              <Link to="/products/omega-3-powder" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Omega-3 Powder
              </Link>
              <Link to="/products/omega-3-oil" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Omega-3 Oil
              </Link>
              <Link to="/#contact" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Custom Solutions
              </Link>
              <Link to="/#contact" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Bulk Orders
              </Link>
              <Link to="/#contact" className="block opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                Technical Support
              </Link>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Stay Updated</h4>
            <p className="opacity-90">
              Subscribe to our newsletter for the latest product updates, 
              research insights, and industry news.
            </p>
            
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input 
                  placeholder="Enter your email"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Button variant="premium" size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm opacity-75">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                <Facebook className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-primary-foreground/20" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm opacity-75">
            © 2026 SSS Industries — Aamruth Virgin Omega 3. All rights reserved. | 14 Years of Manufacturing Excellence
            <div className="mt-2 space-y-1">
              <div>FSSAI Lic. No.: 11225331000301</div>
              <div>GST: 29CIFPS8395M1Z2</div>
            </div>
          </div>
          
          <div className="flex gap-6 text-sm">
            <a href="#" className="opacity-75 hover:opacity-100 hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="opacity-75 hover:opacity-100 hover:text-accent transition-colors">
              Terms of Service
            </a>
            <Link to="/products/omega-3-oil#lab-verification" className="opacity-75 hover:opacity-100 hover:text-accent transition-colors">
              Quality Certificates
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;