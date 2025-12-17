import { Button } from "@/components/ui/button";
import { InvoiceForm, InvoiceData } from "@/components/InvoiceForm";
import { InvoicePreview } from "@/components/InvoicePreview";
import { Download, Printer, Package } from "lucide-react";
import React, { useState } from "react";
// @ts-ignore
import html2pdf from "html2pdf.js";

export default function Home() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
    invoiceNumber: "INV-001",
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    sender: {
      name: "Logistics Pro Ltd.",
      address: "123 Shipping Lane\nHarbor District, NY 10001",
      email: "billing@logisticspro.com",
      phone: "+1 (555) 123-4567",
    },
    recipient: {
      name: "Global Imports Inc.",
      address: "456 Commerce Blvd\nWarehouse 4B, CA 90210",
      email: "accounts@globalimports.com",
      phone: "+1 (555) 987-6543",
    },
    items: [
      { description: "Sea Freight - 20ft Container", quantity: 1, price: 2500.00, weight: 12000 },
      { description: "Customs Clearance Fee", quantity: 1, price: 150.00, weight: 0 },
      { description: "Port Handling Charges", quantity: 1, price: 350.00, weight: 0 },
    ],
    shippingMethod: "Sea Freight",
    trackingNumber: "TRK-8842-9910",
    notes: "Please include invoice number on your check. Payment due within 30 days of receipt.",
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    const element = document.getElementById('invoice-preview');
    
    if (!element) {
      setIsGenerating(false);
      return;
    }

    const opt = {
      margin: 0,
      filename: `invoice-${invoiceData.invoiceNumber}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("PDF generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Hero Header */}
      <header className="bg-primary text-primary-foreground py-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="/images/hero-logistics.jpg" 
            alt="Logistics Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-orange rounded-sm">
              <Package className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Shipping Invoice Generator</h1>
          </div>
          <p className="text-slate-300 max-w-xl text-lg">
            Create professional, Swiss-style shipping invoices instantly. 
            Enter your logistics data and export to PDF with precision.
          </p>
        </div>
      </header>

      <main className="flex-1 container py-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <span className="w-2 h-6 bg-brand-orange rounded-sm inline-block"></span>
                Invoice Details
              </h2>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Edit Mode</span>
            </div>
            
            <InvoiceForm 
              defaultValues={invoiceData} 
              onUpdate={setInvoiceData} 
            />
          </div>

          {/* Right Column: Preview & Actions */}
          <div className="lg:col-span-7 space-y-6 sticky top-8">
            <div className="flex items-center justify-between mb-2 bg-white p-4 rounded-lg shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <span className="w-2 h-6 bg-primary rounded-sm inline-block"></span>
                Live Preview
              </h2>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.print()}
                  className="hidden sm:flex"
                >
                  <Printer className="mr-2 h-4 w-4" /> Print
                </Button>
                <Button 
                  onClick={handleDownloadPdf} 
                  disabled={isGenerating}
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white border-none"
                >
                  {isGenerating ? (
                    <span className="flex items-center">Generating...</span>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" /> Download PDF
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="bg-slate-200/50 p-4 rounded-xl border border-slate-200 overflow-auto max-h-[calc(100vh-12rem)] shadow-inner">
              <div className="transform scale-[0.6] sm:scale-[0.7] md:scale-[0.8] lg:scale-[0.9] origin-top transition-transform duration-300 ease-in-out">
                <InvoicePreview data={invoiceData} />
              </div>
            </div>
            
            <div className="text-center text-xs text-slate-400 uppercase tracking-widest">
              A4 Format • 210mm x 297mm
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
