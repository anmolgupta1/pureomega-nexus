import { Button } from "@/components/ui/button";
import { Shield, Award, Leaf } from "lucide-react";
import heroImage from "@/assets/aamruth-lineup.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Pure Plant-Based
                <span className="block text-primary">Omega-3</span>
                <span className="block text-lg font-normal text-muted-foreground mt-2">
                  Where Nature Meets Science
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                14 Years of Manufacturing Excellence | Est. 01-08-2009 | 100% Natural | Sustainably Sourced
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="hero" className="text-lg">
                Discover Our Products
              </Button>
              <Button size="lg" variant="outline" className="text-lg">
                Download Product Catalog
              </Button>
            </div>
            
            {/* Trust indicators */}
            <div className="flex items-center gap-8 pt-8">
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">FSSAI Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">GMP Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">100% Organic</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-premium bg-[#f6f5f0] border border-primary/10">
              <img 
                src={heroImage} 
                alt="Aamruth Virgin Omega 3 Oil (500 ML & 200 ML) and Powder (200 GM) product lineup"
                className="w-full aspect-[4/3] object-contain"
              />
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">14+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-card p-6 rounded-xl shadow-lg border">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">100%</div>
                <div className="text-sm text-muted-foreground">Natural & Pure</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;