import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Lightbulb, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">
                <span className="text-primary">11 Years</span> of Plant-Based Innovation
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Founded with a vision to provide pure, sustainable nutrition, we've dedicated over a decade 
                to perfecting plant-based omega-3 extraction and processing techniques.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-accent-light">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To promote global health through pure, sustainable, and scientifically-proven 
                    plant-based omega-3 solutions that benefit both people and planet.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-accent-light">
                  <Lightbulb className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Our Innovation</h3>
                  <p className="text-muted-foreground">
                    Continuous research and development in cold-pressing technology, ensuring maximum 
                    nutrient retention while maintaining the highest quality standards.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-accent-light">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Our Growth</h3>
                  <p className="text-muted-foreground">
                    From a small startup to a trusted manufacturer, we've grown while maintaining 
                    our commitment to quality, sustainability, and customer satisfaction.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Timeline */}
            <Card className="p-8 bg-gradient-card border-primary/10">
              <h3 className="text-2xl font-bold mb-8 text-center text-primary">Our Journey</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold">2013 - Foundation</div>
                    <div className="text-sm text-muted-foreground">Started with a vision for sustainable nutrition</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold">2016 - First Certification</div>
                    <div className="text-sm text-muted-foreground">Achieved FSSAI certification and GMP compliance</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold">2019 - Technology Upgrade</div>
                    <div className="text-sm text-muted-foreground">Invested in advanced cold-pressing equipment</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-accent flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold">2024 - Market Leadership</div>
                    <div className="text-sm text-muted-foreground">Recognized as premium plant-based omega-3 supplier</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center hover:shadow-soft transition-shadow">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">People First</h4>
                <p className="text-sm text-muted-foreground">Health and well-being of our customers guides every decision</p>
              </Card>
              
              <Card className="p-6 text-center hover:shadow-soft transition-shadow">
                <Target className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Quality Focused</h4>
                <p className="text-sm text-muted-foreground">Uncompromising standards in every aspect of production</p>
              </Card>
            </div>
          </div>
        </div>

        {/* Founder's Message */}
        <div className="mt-20 bg-gradient-hero rounded-2xl p-12 text-center">
          <blockquote className="text-xl text-primary-foreground/90 mb-6 max-w-3xl mx-auto italic">
            "Our commitment to providing the purest, most sustainable omega-3 solutions drives us every day. 
            We believe that what's good for your health should also be good for our planet."
          </blockquote>
          <div className="text-primary-foreground">
            <div className="font-semibold text-lg">Dr. Sarah Chen</div>
            <div className="opacity-80">Founder & CEO, Aamruth Virgin Omega 3</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;