import React from "react";
import { InvoiceData } from "./InvoiceForm";
import { cn } from "@/lib/utils";

interface InvoicePreviewProps {
  data: InvoiceData;
  id?: string;
  className?: string;
}

export function InvoicePreview({ data, id = "invoice-preview", className }: InvoicePreviewProps) {
  // Calculate totals
  const subtotal = data.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const taxRate = 0.0; // Could be a field in the future
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  const totalWeight = data.items.reduce((sum, item) => sum + ((item.weight || 0) * item.quantity), 0);

  return (
    <div 
      id={id} 
      className={cn(
        "bg-white text-slate-900 p-8 md:p-12 shadow-lg min-h-[297mm] w-full max-w-[210mm] mx-auto relative overflow-hidden",
        className
      )}
      style={{ aspectRatio: "210/297" }} // A4 aspect ratio
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-slate-50 rounded-tl-full -z-0" />
      
      {/* Header */}
      <div className="flex justify-between items-start mb-12 relative z-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-primary mb-2">INVOICE</h1>
          <p className="text-sm text-slate-500 font-medium uppercase tracking-widest">Logistics & Shipping</p>
        </div>
        <div className="text-right">
          <div className="inline-block bg-slate-100 px-4 py-2 rounded-sm border border-slate-200">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Invoice Number</p>
            <p className="text-xl font-mono font-bold text-primary">{data.invoiceNumber}</p>
          </div>
        </div>
      </div>

      {/* Dates & Tracking */}
      <div className="grid grid-cols-3 gap-8 mb-12 border-y border-slate-200 py-6">
        <div>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Date Issued</p>
          <p className="font-medium">{data.date}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Due Date</p>
          <p className="font-medium">{data.dueDate}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Tracking Number</p>
          <p className="font-mono font-medium text-brand-orange">{data.trackingNumber || "—"}</p>
        </div>
      </div>

      {/* Addresses */}
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <h3 className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-4 border-b border-slate-100 pb-2">From (Sender)</h3>
          <div className="space-y-1">
            <p className="font-bold text-lg text-primary">{data.sender.name || "Sender Name"}</p>
            <p className="text-slate-600 whitespace-pre-line">{data.sender.address || "Sender Address"}</p>
            {data.sender.email && <p className="text-sm text-slate-500 mt-2">{data.sender.email}</p>}
            {data.sender.phone && <p className="text-sm text-slate-500">{data.sender.phone}</p>}
          </div>
        </div>
        <div>
          <h3 className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-4 border-b border-slate-100 pb-2">Bill To (Recipient)</h3>
          <div className="space-y-1">
            <p className="font-bold text-lg text-primary">{data.recipient.name || "Recipient Name"}</p>
            <p className="text-slate-600 whitespace-pre-line">{data.recipient.address || "Recipient Address"}</p>
            {data.recipient.email && <p className="text-sm text-slate-500 mt-2">{data.recipient.email}</p>}
            {data.recipient.phone && <p className="text-sm text-slate-500">{data.recipient.phone}</p>}
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-12">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-primary">
              <th className="text-left py-3 text-xs font-bold text-primary uppercase tracking-wider w-1/2">Description</th>
              <th className="text-right py-3 text-xs font-bold text-primary uppercase tracking-wider">Weight</th>
              <th className="text-right py-3 text-xs font-bold text-primary uppercase tracking-wider">Qty</th>
              <th className="text-right py-3 text-xs font-bold text-primary uppercase tracking-wider">Price</th>
              <th className="text-right py-3 text-xs font-bold text-primary uppercase tracking-wider">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.items.map((item, index) => (
              <tr key={index}>
                <td className="py-4 text-sm font-medium text-slate-700">{item.description}</td>
                <td className="py-4 text-sm text-right font-mono text-slate-500">
                  {item.weight ? `${item.weight} kg` : "—"}
                </td>
                <td className="py-4 text-sm text-right font-mono text-slate-500">{item.quantity}</td>
                <td className="py-4 text-sm text-right font-mono text-slate-500">${item.price.toFixed(2)}</td>
                <td className="py-4 text-sm text-right font-mono font-bold text-slate-700">
                  ${(item.quantity * item.price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary & Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-1/2 space-y-3">
          <div className="flex justify-between text-sm text-slate-500">
            <span>Subtotal</span>
            <span className="font-mono">${subtotal.toFixed(2)}</span>
          </div>
          {totalWeight > 0 && (
            <div className="flex justify-between text-sm text-slate-500">
              <span>Total Weight</span>
              <span className="font-mono">{totalWeight.toFixed(2)} kg</span>
            </div>
          )}
          <div className="flex justify-between text-sm text-slate-500">
            <span>Shipping Method</span>
            <span className="font-medium text-slate-700">{data.shippingMethod || "Standard"}</span>
          </div>
          <div className="border-t border-slate-200 pt-3 mt-3 flex justify-between items-center">
            <span className="font-bold text-primary uppercase tracking-wider">Total Due</span>
            <span className="text-2xl font-bold text-brand-orange font-mono">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Footer / Notes */}
      <div className="mt-auto pt-8 border-t border-slate-200">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Notes & Terms</h4>
        <p className="text-sm text-slate-500 leading-relaxed">
          {data.notes || "Payment is due within 30 days. Thank you for your business."}
        </p>
        
        <div className="mt-8 flex items-center justify-between text-xs text-slate-400 uppercase tracking-widest">
          <span>Generated by Shipping Invoice App</span>
          <div className="flex gap-1">
            <div className="w-8 h-1 bg-slate-200"></div>
            <div className="w-1 h-1 bg-slate-200"></div>
            <div className="w-1 h-1 bg-slate-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
