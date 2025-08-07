import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import WhyChoose from "@/components/WhyChoose";
import QualityAssurance from "@/components/QualityAssurance";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProductShowcase />
        <WhyChoose />
        <QualityAssurance />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
