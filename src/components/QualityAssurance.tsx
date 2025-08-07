import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Award, Microscope, Factory, CheckCircle, FileText } from "lucide-react";

const QualityAssurance = () => {
  return (
    <section id="quality" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-primary">11 Years</span> of Manufacturing Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our commitment to quality is unwavering. From raw material sourcing to final packaging, 
            every step is meticulously controlled and third-party verified for your peace of mind.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Cold-Pressed Extraction</h3>
                  <p className="text-muted-foreground">
                    Our gentle cold-pressing process maintains temperatures below 40°C, preserving 
                    the integrity of omega-3 fatty acids and ensuring maximum nutritional value.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <Microscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Third-Party Tested</h3>
                  <p className="text-muted-foreground">
                    Every batch undergoes rigorous testing by independent laboratories for omega-3 content, 
                    purity, and microbiological safety. Full COAs available upon request.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Consistent Content</h3>
                  <p className="text-muted-foreground">
                    Our standardized processes ensure consistent omega-3 ALA content across all batches, 
                    with complete traceability from seed to final product.
                  </p>
                </div>
              </div>
            </div>

            <Button variant="hero" size="lg" className="w-full">
              Download Quality Certificates
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Card className="text-center p-6 hover:shadow-soft transition-shadow">
              <Award className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold mb-2">FSSAI Certified</h3>
              <p className="text-sm text-muted-foreground">Food Safety Standards Authority certification</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-soft transition-shadow">
              <Factory className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold mb-2">GMP Compliant</h3>
              <p className="text-sm text-muted-foreground">Good Manufacturing Practices certified facility</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-soft transition-shadow">
              <Microscope className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Lab Tested</h3>
              <p className="text-sm text-muted-foreground">Third-party laboratory verification</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-soft transition-shadow">
              <FileText className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Full COAs</h3>
              <p className="text-sm text-muted-foreground">Certificate of Analysis for every batch</p>
            </Card>
          </div>
        </div>

        {/* Process Timeline */}
        <div className="bg-card rounded-2xl p-8 border border-primary/10">
          <h3 className="text-2xl font-bold text-center mb-12 text-primary">Our Quality Process</h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="font-semibold mb-2">Sourcing</h4>
              <p className="text-sm text-muted-foreground">Premium flaxseeds from certified organic farms</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="font-semibold mb-2">Processing</h4>
              <p className="text-sm text-muted-foreground">Cold-pressed extraction preserving nutrients</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="font-semibold mb-2">Testing</h4>
              <p className="text-sm text-muted-foreground">Comprehensive third-party lab analysis</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h4 className="font-semibold mb-2">Packaging</h4>
              <p className="text-sm text-muted-foreground">Nitrogen-flushed protective packaging</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityAssurance;