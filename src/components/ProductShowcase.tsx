import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Beaker, Droplets, Zap, Heart, CheckCircle } from "lucide-react";
import powderImage from "@/assets/powder-200g-front.jpg";
import oilImage from "@/assets/oil-500ml-front.jpg";

const ProductShowcase = () => {
  return (
    <section id="products" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Premium Plant-Based <span className="text-primary">Omega-3 Products</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our scientifically-crafted omega-3 solutions, sustainably sourced and expertly processed 
            for maximum potency and purity. Choose between powder and oil formats to suit your needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Omega-3 Powder */}
          <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-2 border-primary/10">
            <CardHeader className="text-center pb-8">
              <div className="relative mx-auto mb-6 w-72 h-72 rounded-xl overflow-hidden bg-[#f7f6f2] border border-primary/10">
                <img 
                  src={powderImage}
                  alt="Aamruth Virgin Omega 3 Powder — 200 GM Pouch"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardTitle className="text-2xl font-bold text-primary">
                <Link to="/products/omega-3-powder" className="hover:underline">
                  Plant-Based Omega-3 Powder
                </Link>
              </CardTitle>
              <p className="text-muted-foreground">
                Fine mesh powder for superior mixing and bioavailability
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <Beaker className="w-8 h-8 text-accent" />
                  <span className="text-sm font-medium">Easy Mixing</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Zap className="w-8 h-8 text-accent" />
                  <span className="text-sm font-medium">High Bioavailability</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle className="w-8 h-8 text-accent" />
                  <span className="text-sm font-medium">Versatile Use</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Key Benefits:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Cold-milled to preserve nutrients
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    200-300 mesh fineness for easy blending
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    18-24 month shelf life
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Perfect for supplements & smoothies
                  </li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" asChild>
                  <Link to="/products/omega-3-powder">View Details &amp; Lab Reports</Link>
                </Button>
                <Button variant="hero" className="flex-1" asChild>
                  <Link to="/#contact">Request Sample</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Omega-3 Oil */}
          <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-2 border-primary/10">
            <CardHeader className="text-center pb-8">
              <div className="relative mx-auto mb-6 w-72 h-72 rounded-xl overflow-hidden bg-[#f7f6f2] border border-primary/10">
                <img 
                  src={oilImage}
                  alt="Aamruth Virgin Omega 3 Oil — 500 ML Bottle"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardTitle className="text-2xl font-bold text-primary">
                <Link to="/products/omega-3-oil" className="hover:underline">
                  Plant-Based Omega-3 Oil
                </Link>
              </CardTitle>
              <p className="text-muted-foreground">
                Cold-pressed oil for maximum potency and purity
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <Droplets className="w-8 h-8 text-accent" />
                  <span className="text-sm font-medium">Cold-Pressed</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Heart className="w-8 h-8 text-accent" />
                  <span className="text-sm font-medium">Maximum Potency</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle className="w-8 h-8 text-accent" />
                  <span className="text-sm font-medium">Pure & Natural</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Key Benefits:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Cold-pressed extraction (below 40°C)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Nitrogen flushed for freshness
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    12-18 month shelf life
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Ideal for capsules & direct use
                  </li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" asChild>
                  <Link to="/products/omega-3-oil">View Details &amp; Lab Reports</Link>
                </Button>
                <Button variant="hero" className="flex-1" asChild>
                  <Link to="/#contact">Request Sample</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;