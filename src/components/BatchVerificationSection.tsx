import { useState } from "react";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileCheck2,
  Mail,
  MessageCircle,
  Microscope,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { buildMailtoUrl, buildWhatsAppUrl, type ProductData } from "@/data/products";

interface BatchVerificationSectionProps {
  product: ProductData;
}

const BatchVerificationSection = ({ product }: BatchVerificationSectionProps) => {
  const [selectedBatchCode, setSelectedBatchCode] = useState(product.batchReports[0]?.batchCode ?? "");

  const selectedReport =
    product.batchReports.find((report) => report.batchCode === selectedBatchCode) ??
    product.batchReports[0];

  const requestCoaWhatsApp = buildWhatsAppUrl(
    `Hello SSS Industries, I would like to request the latest COA / lab report for ${product.name}. My batch code is: `
  );
  const requestCoaEmail = buildMailtoUrl(
    `COA Request — ${product.name}`,
    `Hello SSS Industries,\n\nPlease share the lab report / COA for ${product.name}.\nBatch Code on pack: \nDOP: \n\nThank you.`
  );

  const hasSafetyPanels = Boolean(product.heavyMetalsPanel && product.microbiologyPanel);

  return (
    <section id="lab-verification" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary px-4 py-1">
            <Microscope className="w-3.5 h-3.5 mr-1.5" />
            Semi-Annual Testing Cycle
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Lab Testing &amp; <span className="text-primary">Batch Verification</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Independent NABL testing and internal COAs are conducted on a 6-month cycle. Review the
            latest verified snapshot below or download the full PDF report for your specific batch.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Inline Snapshot Card */}
          <Card className="lg:col-span-7 border-primary/15 shadow-soft">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-xl text-primary flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5" />
                    {product.labSnapshotTitle}
                  </CardTitle>
                  <CardDescription className="mt-1">{product.labSnapshotSubtitle}</CardDescription>
                </div>
                <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border border-primary/20">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  All Tested Specs Pass
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {hasSafetyPanels ? (
                <Tabs defaultValue="summary" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-4">
                    <TabsTrigger value="summary">Key Summary</TabsTrigger>
                    <TabsTrigger value="metals">Heavy Metals</TabsTrigger>
                    <TabsTrigger value="microbio">Microbiology</TabsTrigger>
                  </TabsList>

                  <TabsContent value="summary">
                    <div className="rounded-lg border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50">
                            <TableHead className="font-semibold text-foreground">Parameter</TableHead>
                            <TableHead className="font-semibold text-foreground">Spec / Limit</TableHead>
                            <TableHead className="font-semibold text-foreground">Latest Result</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {product.labSnapshot.map((row) => (
                            <TableRow key={row.parameter}>
                              <TableCell className="font-medium">{row.parameter}</TableCell>
                              <TableCell className="text-muted-foreground">{row.limit}</TableCell>
                              <TableCell>
                                <span className="font-semibold text-primary">{row.result}</span>
                                <span className="block text-xs text-muted-foreground">{row.source}</span>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>

                  <TabsContent value="metals">
                    <div className="rounded-lg border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50">
                            <TableHead className="font-semibold text-foreground">Metal Contaminant</TableHead>
                            <TableHead className="font-semibold text-foreground">Mettex Lab Result (Aug 2025)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {product.heavyMetalsPanel?.map((row) => (
                            <TableRow key={row.parameter}>
                              <TableCell className="font-medium">{row.parameter}</TableCell>
                              <TableCell className="font-semibold text-primary">{row.result}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>

                  <TabsContent value="microbio">
                    <div className="rounded-lg border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50">
                            <TableHead className="font-semibold text-foreground">Organism</TableHead>
                            <TableHead className="font-semibold text-foreground">Test Method</TableHead>
                            <TableHead className="font-semibold text-foreground">Result</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {product.microbiologyPanel?.map((row) => (
                            <TableRow key={row.parameter}>
                              <TableCell className="font-medium italic">{row.parameter}</TableCell>
                              <TableCell className="text-muted-foreground text-sm">{row.method}</TableCell>
                              <TableCell className="font-semibold text-primary">{row.result}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>
                </Tabs>
              ) : (
                <div className="rounded-lg border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="font-semibold text-foreground">Parameter</TableHead>
                        <TableHead className="font-semibold text-foreground">Spec / FSSAI Limit</TableHead>
                        <TableHead className="font-semibold text-foreground">Latest Result</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {product.labSnapshot.map((row) => (
                        <TableRow key={row.parameter}>
                          <TableCell className="font-medium">{row.parameter}</TableCell>
                          <TableCell className="text-muted-foreground">{row.limit}</TableCell>
                          <TableCell>
                            <span className="font-semibold text-primary">{row.result}</span>
                            <span className="block text-xs text-muted-foreground">{row.source}</span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}

              <div className="mt-5 rounded-lg bg-secondary/70 border border-primary/15 p-4 text-sm">
                <p className="text-foreground leading-relaxed">{product.labRemark}</p>
                <p className="text-xs text-muted-foreground mt-1.5 font-medium">{product.labRemarkRef}</p>
              </div>
            </CardContent>
          </Card>

          {/* Batch Lookup & Download Card */}
          <Card className="lg:col-span-5 border-primary/20 shadow-premium">
            <CardHeader>
              <CardTitle className="text-xl text-primary flex items-center gap-2">
                <FileCheck2 className="w-5 h-5" />
                Download Batch Report (PDF)
              </CardTitle>
              <CardDescription>
                Select the batch code printed on your {product.slug === "omega-3-oil" ? "jar" : "pouch"} to
                download its certificate.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <label htmlFor={`batch-select-${product.slug}`} className="text-sm font-medium">
                  Select Batch Code
                </label>
                <Select value={selectedBatchCode} onValueChange={setSelectedBatchCode}>
                  <SelectTrigger id={`batch-select-${product.slug}`} className="w-full">
                    <SelectValue placeholder="Choose a batch code" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.batchReports.map((report) => (
                      <SelectItem key={report.batchCode} value={report.batchCode}>
                        {report.batchCode} — {report.date} ({report.type})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedReport && (
                <div className="rounded-xl border border-primary/15 bg-background p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                        {selectedReport.type}
                      </div>
                      <div className="text-lg font-bold text-primary">
                        Batch {selectedReport.batchCode}
                      </div>
                    </div>
                    <Badge variant="secondary">{selectedReport.date}</Badge>
                  </div>

                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>
                      <span className="font-medium text-foreground">Lab:</span> {selectedReport.labName}
                    </div>
                    <div>
                      <span className="font-medium text-foreground">DOP:</span> {selectedReport.dop}
                    </div>
                    {selectedReport.referenceNo && (
                      <div>
                        <span className="font-medium text-foreground">Ref:</span>{" "}
                        {selectedReport.referenceNo}
                      </div>
                    )}
                    {selectedReport.printedCode && (
                      <div className="text-xs">
                        (Printed on sheet as <span className="font-mono">{selectedReport.printedCode}</span>)
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-foreground/90 bg-secondary/60 rounded-md p-2.5 leading-relaxed">
                    {selectedReport.highlights}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <Button variant="hero" className="flex-1" asChild>
                      <a href={selectedReport.pdfUrl} download>
                        <Download className="w-4 h-4" />
                        Download PDF
                      </a>
                    </Button>
                    <Button variant="outline" className="sm:w-auto" asChild>
                      <a href={selectedReport.pdfUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Preview
                      </a>
                    </Button>
                  </div>
                </div>
              )}

              {/* Quick Archive Links */}
              <div className="space-y-2 pt-2 border-t">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  6-Month Report Archive (2025–2026)
                </p>
                <div className="space-y-1.5">
                  {product.batchReports.map((report) => (
                    <a
                      key={report.batchCode}
                      href={report.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-sm rounded-md px-3 py-2 hover:bg-secondary transition-colors border border-transparent hover:border-primary/15"
                    >
                      <span>
                        <span className="font-semibold text-foreground">{report.batchCode}</span>
                        <span className="text-muted-foreground"> · {report.date}</span>
                      </span>
                      <span className="text-xs font-medium text-primary flex items-center gap-1">
                        PDF <Download className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Request Unlisted Batch */}
              <div className="rounded-lg bg-accent-light/70 border border-accent/40 p-4 space-y-2.5">
                <p className="text-sm font-medium text-foreground">
                  Have a newer batch code not listed above?
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" className="bg-background" asChild>
                    <a href={requestCoaWhatsApp} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-4 h-4" />
                      Request via WhatsApp
                    </a>
                  </Button>
                  <Button size="sm" variant="ghost" asChild>
                    <a href={requestCoaEmail}>
                      <Mail className="w-4 h-4" />
                      Email Us
                    </a>
                  </Button>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                Lab certificates apply to the tested production batch. Please retain your{" "}
                {product.slug === "omega-3-oil" ? "jar" : "pouch"} batch code and DOP for reference.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BatchVerificationSection;
