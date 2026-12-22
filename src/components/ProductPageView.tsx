import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Droplets,
  FileText,
  FlaskConical,
  Heart,
  Leaf,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Sun,
  Utensils,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BatchVerificationSection from "@/components/BatchVerificationSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  COMPANY_INFO,
  PRODUCTS,
  WHITEPAPER_OUTLINE,
  type ProductBenefit,
  type ProductData,
} from "@/data/products";
import oil500Front from "@/assets/oil-500ml-front.jpg";
import oil500Back from "@/assets/oil-500ml-back.jpg";
import oil200Front from "@/assets/oil-200ml-front.jpg";
import oil200Back from "@/assets/oil-200ml-back.jpg";
import powderFront from "@/assets/powder-200g-front.jpg";
import powderBack from "@/assets/powder-200g-back.jpg";

const PACK_IMAGES: Record<string, { front: string; back: string; label: string }> = {
  "oil-200ml": { front: oil200Front, back: oil200Back, label: "200 ML Jar" },
  "oil-500ml": { front: oil500Front, back: oil500Back, label: "500 ML Jar" },
  "powder-200g": { front: powderFront, back: powderBack, label: "200 GM Pouch" },
};

interface ProductPageViewProps {
  product: ProductData;
}

const benefitIconMap: Record<ProductBenefit["icon"], typeof Leaf> = {
  leaf: Leaf,
  heart: Heart,
  sparkles: Sparkles,
  shield: ShieldCheck,
  droplets: Droplets,
  flask: FlaskConical,
  check: CheckCircle2,
  sun: Sun,
};

const ProductPageView = ({ product }: ProductPageViewProps) => {
  const [selectedPackId, setSelectedPackId] = useState(product.packs[0].id);
  const [viewSide, setViewSide] = useState<"front" | "back">("front");

  useEffect(() => {
    setSelectedPackId(product.packs[0].id);
    setViewSide("front");
  }, [product]);

  useEffect(() => {
    document.title = product.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", product.seoDescription);
    }
  }, [product.seoTitle, product.seoDescription]);

  const selectedPack =
    product.packs.find((pack) => pack.id === selectedPackId) ?? product.packs[0];
  const activeImages = PACK_IMAGES[selectedPack.id] ?? {
    front: product.imageKey === "oil" ? oil500Front : powderFront,
    back: product.imageKey === "oil" ? oil500Back : powderBack,
    label: selectedPack.label,
  };
  const productImage = viewSide === "front" ? activeImages.front : activeImages.back;
  const otherProduct = product.slug === "omega-3-oil" ? PRODUCTS.powder : PRODUCTS.oil;
  const otherProductImage = otherProduct.imageKey === "oil" ? oil500Front : powderFront;

  const orderWhatsAppUrl = buildWhatsAppUrl(
    `Hello SSS Industries, I'd like to order / enquire about ${product.name} — ${selectedPack.label} (${selectedPack.netWeight}, MRP ₹${selectedPack.price}).`
  );
  const dossierWhatsAppUrl = buildWhatsAppUrl(
    `Hello SSS Industries, please share the Aamruth Omega-3 Technical Dossier & Purity Report whitepaper for ${product.name}.`
  );
  const dossierMailtoUrl = buildMailtoUrl(
    `Technical Dossier Request — ${product.name}`,
    `Hello SSS Industries,\n\nPlease send me the Aamruth Omega-3 Technical Dossier & Purity Report PDF.\n\nProduct of interest: ${product.name}\n\nThank you.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Bar */}
        <div className="border-b border-border bg-secondary/40">
          <div className="container mx-auto px-4 py-3">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/#products">Products</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{product.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Image Column (Front / Back Studio Gallery synced to Selected Pack) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative rounded-2xl overflow-hidden shadow-premium border border-primary/15 bg-[#f7f6f2] aspect-square max-w-md mx-auto">
                  <img
                    src={productImage}
                    alt={`${product.name} — ${selectedPack.label} (${viewSide} view)`}
                    className="w-full h-full object-contain transition-opacity duration-200"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-background/90 backdrop-blur-sm rounded-xl px-3.5 py-2.5 border border-primary/15 shadow-soft flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-muted-foreground font-medium">
                        {selectedPack.label} • {viewSide === "front" ? "Front View" : "Back Label"}
                      </div>
                      <div className="text-xs font-semibold text-primary">
                        Made in India • {COMPANY_INFO.manufacturer}
                      </div>
                    </div>
                    <Badge className="bg-primary text-primary-foreground">
                      {product.highlights[0].value} ALA
                    </Badge>
                  </div>
                </div>

                {/* Thumbnail Switcher */}
                <div className="flex items-center justify-center gap-3 max-w-md mx-auto">
                  {(["front", "back"] as const).map((side) => {
                    const isSelected = viewSide === side;
                    const thumbSrc = side === "front" ? activeImages.front : activeImages.back;
                    return (
                      <button
                        key={side}
                        type="button"
                        onClick={() => setViewSide(side)}
                        aria-pressed={isSelected}
                        className={`flex items-center gap-2.5 rounded-xl p-1.5 pr-3 border-2 transition-all bg-card ${
                          isSelected
                            ? "border-primary shadow-soft"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        <img
                          src={thumbSrc}
                          alt={`${selectedPack.label} ${side} thumbnail`}
                          className="w-12 h-12 rounded-lg object-contain bg-[#f7f6f2]"
                        />
                        <span className="text-xs font-semibold text-foreground capitalize">
                          {side === "front" ? "Front View" : "Back Label"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Content Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-primary">
                    {product.eyebrow}
                  </p>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
                    {product.headline}
                  </h1>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    {product.subheadline}
                  </p>
                  {product.tagline && (
                    <p className="text-sm font-semibold text-primary italic">
                      “{product.tagline}”
                    </p>
                  )}
                </div>

                {/* Pack Selector */}
                <div className="space-y-3 pt-2">
                  <div className="text-sm font-semibold text-foreground">
                    {product.packs.length > 1 ? "Select Pack Size:" : "Pack Size & Price:"}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 max-w-xl">
                    {product.packs.map((pack) => {
                      const isSelected = pack.id === selectedPack.id;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => setSelectedPackId(pack.id)}
                          aria-pressed={isSelected}
                          className={`text-left rounded-xl p-4 border-2 transition-all ${
                            isSelected
                              ? "border-primary bg-secondary/70 shadow-soft"
                              : "border-border bg-card hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-bold text-foreground">{pack.label}</span>
                            <span className="text-xl font-bold text-primary">₹{pack.price}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                            <span>Net Wt: {pack.netWeight}</span>
                            <span>{pack.priceNote}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Button variant="hero" size="lg" asChild>
                    <a href={orderWhatsAppUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-5 h-5" />
                      Order / Enquire on WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/#contact">Request Sample / Bulk Quote</Link>
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {product.trustBadges.map((badge) => (
                    <Badge
                      key={badge}
                      variant="secondary"
                      className="px-3 py-1.5 text-xs font-medium border border-primary/15"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary mr-1.5" />
                      {badge}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* At-a-Glance Highlights Strip */}
        <section className="py-10 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {product.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="text-3xl md:text-4xl font-bold text-accent">{item.value}</div>
                  <div className="font-semibold text-sm md:text-base">{item.label}</div>
                  <div className="text-xs opacity-85">{item.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <section id="benefits" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why <span className="text-primary">{product.shortName}?</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Crafted for daily vegetarian nutrition with verified purity and clean ingredients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {product.benefits.map((benefit) => {
                const Icon = benefitIconMap[benefit.icon];
                return (
                  <Card
                    key={benefit.title}
                    className="border-primary/10 hover:shadow-premium transition-all duration-300 hover:-translate-y-1"
                  >
                    <CardHeader className="pb-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                        <Icon className="w-6 h-6" />
                      </div>
                      <CardTitle className="text-lg leading-snug">{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process Advantage */}
        <section id="process" className="py-20 bg-gradient-subtle border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <Badge variant="outline" className="border-primary/30 text-primary px-4 py-1">
                  <FlaskConical className="w-3.5 h-3.5 mr-1.5" />
                  Process Advantage
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  {product.processTitle}
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {product.processDescription}
                </p>

                {product.processPillars && (
                  <div className="grid sm:grid-cols-3 gap-4 pt-2">
                    {product.processPillars.map((pillar) => (
                      <Card key={pillar.title} className="border-primary/20 bg-card shadow-soft">
                        <CardContent className="p-4 space-y-1.5">
                          <div className="text-sm font-bold text-primary">{pillar.title}</div>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {pillar.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <Card className="border-primary/15 shadow-premium bg-card">
                  <CardHeader>
                    <CardTitle className="text-lg text-primary">Key Quality Characteristics</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    {product.processStats.map((stat) => (
                      <div key={stat.label} className="rounded-lg bg-secondary/70 p-4 border border-primary/10">
                        <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                        <div className="text-sm sm:text-base font-bold text-foreground">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Nutrition Information */}
        <section id="nutrition" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Nutrition Facts <span className="text-primary">&amp; Ingredients</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Values shown below match the printed product label per 100 g. Reference Daily
                  Allowances (RDA) follow FSSAI guidelines.
                </p>

                <Card className="border-primary/15 bg-secondary/50">
                  <CardContent className="p-5 space-y-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                        Ingredients
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">{product.ingredients}</p>
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                        Available Packs
                      </div>
                      <ul className="space-y-1 text-sm text-foreground">
                        {product.packs.map((pack) => (
                          <li key={pack.id} className="flex justify-between">
                            <span>
                              {pack.label} ({pack.netWeight})
                            </span>
                            <span className="font-semibold text-primary">₹{pack.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-7">
                <Card className="border-2 border-primary/20 shadow-soft overflow-hidden">
                  <CardHeader className="bg-primary text-primary-foreground py-4">
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>Nutrition Information</span>
                      <span className="text-sm font-normal opacity-90">Per 100 g</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/60">
                          <TableHead className="font-semibold text-foreground">Nutrient</TableHead>
                          <TableHead className="font-semibold text-foreground">Per 100 g</TableHead>
                          <TableHead className="font-semibold text-foreground">% RDA (Per Serve)</TableHead>
                          <TableHead className="font-semibold text-foreground">RDA (FSSAI)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {product.nutrition.map((row) => (
                          <TableRow
                            key={row.nutrient}
                            className={row.highlight ? "bg-accent-light/60 font-semibold" : undefined}
                          >
                            <TableCell className={row.highlight ? "text-primary font-bold" : "font-medium"}>
                              {row.nutrient}
                            </TableCell>
                            <TableCell className={row.highlight ? "text-primary font-bold" : undefined}>
                              {row.per100g}
                            </TableCell>
                            <TableCell className="text-muted-foreground">{row.rdaPerServe}</TableCell>
                            <TableCell className="text-muted-foreground">{row.fssaiRda}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    {product.nutritionFootnote && (
                      <p className="text-xs text-muted-foreground px-4 py-3 border-t bg-muted/20">
                        {product.nutritionFootnote}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Lab Testing & Batch Verification */}
        <BatchVerificationSection product={product} />

        {/* How to Use & Storage */}
        <section id="usage" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How to Use <span className="text-primary">&amp; Storage</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Follow these simple guidelines to protect delicate ALA fatty acids and preserve freshness.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="border-primary/15 shadow-soft">
                <CardHeader>
                  <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg">Daily Usage</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
                  <p className="font-semibold text-foreground">{product.dosage}</p>
                  <p>{product.servingIdeas}</p>
                  {product.tagline && (
                    <p className="text-primary font-semibold pt-1 italic">{product.tagline}</p>
                  )}
                </CardContent>
              </Card>

              <Card className="border-destructive/30 bg-destructive/5 shadow-soft">
                <CardHeader>
                  <div className="w-11 h-11 rounded-lg bg-destructive/15 text-destructive flex items-center justify-center mb-2">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg text-destructive">Important: Do Not Heat</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-foreground/90 leading-relaxed">
                  <p>{product.warning}</p>
                </CardContent>
              </Card>

              <Card className="border-primary/15 shadow-soft">
                <CardHeader>
                  <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2">
                    <Snowflake className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg">Storage &amp; Shelf Life</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <p>{product.storage}</p>
                  <p className="font-semibold text-foreground">{product.shelfLife}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Technical Whitepaper CTA */}
        <section id="whitepaper" className="py-16 bg-gradient-subtle border-y border-border">
          <div className="container mx-auto px-4">
            <Card className="max-w-5xl mx-auto border-primary/20 shadow-premium overflow-hidden">
              <div className="grid md:grid-cols-12">
                <div className="md:col-span-5 bg-primary text-primary-foreground p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-primary-foreground/15 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold leading-snug">
                      Aamruth Omega-3 Technical Dossier &amp; Purity Report
                    </h2>
                    <p className="text-sm opacity-90 leading-relaxed">
                      Designed for health-conscious buyers, dietitians, and B2B food formulators
                      evaluating plant-based ALA ingredients.
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <Button variant="premium" className="w-full" asChild>
                      <a href={dossierWhatsAppUrl} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="w-4 h-4" />
                        Request Technical Dossier
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                      asChild
                    >
                      <a href={dossierMailtoUrl}>
                        <Mail className="w-4 h-4" />
                        Request via Email
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="md:col-span-7 p-8 bg-card flex flex-col justify-center">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                    What’s Inside the Technical Brief
                  </h3>
                  <ol className="space-y-3">
                    {WHITEPAPER_OUTLINE.map((item, index) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center mt-0.5">
                          {index + 1}
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-20 bg-background">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {product.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left font-semibold text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Compare Other Format */}
        <section className="py-14 bg-secondary/50 border-t border-border">
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto border-primary/15 shadow-soft overflow-hidden">
              <div className="grid sm:grid-cols-12 items-center">
                <div className="sm:col-span-4 h-56 sm:h-full bg-[#f7f6f2] flex items-center justify-center p-2">
                  <img
                    src={otherProductImage}
                    alt={otherProduct.imageAlt}
                    className="w-full h-full object-contain max-h-56"
                  />
                </div>
                <div className="sm:col-span-8 p-6 sm:p-8 space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Also From Aamruth
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{otherProduct.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {otherProduct.subheadline}
                  </p>
                  <Button variant="outline" asChild className="mt-1">
                    <Link to={otherProduct.route}>
                      Explore {otherProduct.shortName}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Manufacturer & Compliance Strip */}
        <section className="py-10 bg-background border-t border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-foreground">
                    Produced &amp; Marketed by {COMPANY_INFO.manufacturer}
                  </div>
                  <p className="mt-1 leading-relaxed">{COMPANY_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-foreground">Customer Care</div>
                  <p className="mt-1">{COMPANY_INFO.phoneDisplay}</p>
                  <p>{COMPANY_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-foreground">Compliance</div>
                  <p className="mt-1">FSSAI Lic. No.: {COMPANY_INFO.fssai}</p>
                  <p>GST: {COMPANY_INFO.gst}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPageView;
