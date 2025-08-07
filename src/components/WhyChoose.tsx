import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Shield, Heart, Award, Globe, Microscope } from "lucide-react";

const WhyChoose = () => {
  const benefits = [
    {
      icon: <Leaf className="w-12 h-12 text-primary" />,
      title: "100% Sustainable",
      description: "Ocean-friendly sourcing with zero environmental impact. Our plant-based approach preserves marine ecosystems while delivering superior nutrition."
    },
    {
      icon: <Shield className="w-12 h-12 text-primary" />,
      title: "Absolutely Pure",
      description: "No fishy taste, heavy metals, or ocean contaminants. Cold-pressed extraction ensures maximum purity and nutrient retention."
    },
    {
      icon: <Heart className="w-12 h-12 text-primary" />,
      title: "Ethically Perfect",
      description: "100% vegan-friendly and cruelty-free. Perfectly aligned with plant-based lifestyles and ethical consumer values."
    },
    {
      icon: <Award className="w-12 h-12 text-primary" />,
      title: "Premium Quality",
      description: "11 years of manufacturing excellence with consistent omega-3 content, third-party testing, and complete batch traceability."
    },
    {
      icon: <Globe className="w-12 h-12 text-primary" />,
      title: "Global Standards",
      description: "FSSAI certified, GMP compliant, and meeting international quality standards for pharmaceutical and food-grade applications."
    },
    {
      icon: <Microscope className="w-12 h-12 text-primary" />,
      title: "Science-Backed",
      description: "Research-proven benefits with superior bioavailability. Our extraction methods maximize the nutritional value of every batch."
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Why Choose <span className="text-primary">Plant-Based Omega-3?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of omega-3 nutrition with our sustainably sourced, scientifically proven, 
            and ethically perfect plant-based solutions that deliver superior health benefits.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1 border-primary/10 bg-gradient-card"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 rounded-full bg-accent-light group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <CardTitle className="text-xl font-bold text-primary">
                  {benefit.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats section */}
        <div className="mt-20 bg-gradient-hero rounded-2xl p-12 text-center">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-primary-foreground">
              <div className="text-4xl font-bold mb-2">11+</div>
              <div className="text-lg opacity-90">Years Experience</div>
            </div>
            <div className="text-primary-foreground">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-lg opacity-90">Plant-Based</div>
            </div>
            <div className="text-primary-foreground">
              <div className="text-4xl font-bold mb-2">0</div>
              <div className="text-lg opacity-90">Ocean Impact</div>
            </div>
            <div className="text-primary-foreground">
              <div className="text-4xl font-bold mb-2">∞</div>
              <div className="text-lg opacity-90">Sustainability</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;