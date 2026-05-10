"use client";

import { useRef, useState } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import Header from "./Header";
import type { DynamicField, VoucherItem } from "@/lib/types";
import { useVoucher } from "@/context/VoucherContext";

type VoucherFinalProps = {
  mode: "existing" | "new";
};

export default function VoucherFinal({ mode }: VoucherFinalProps) {
  const { dateData, mainFormData, mainCostData, additionalCostData, items } =
    useVoucher();
  const printRef = useRef<HTMLDivElement | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const monthYear =
    dateData.month && dateData.year
      ? `${dateData.month} ${dateData.year}`
      : "Date not selected";

  const renderSection = (title: string, data: DynamicField[]) => (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-slate-100 mb-4">{title}</h2>
      <div className="space-y-3">
        {data.map((field) => (
          <div
            key={field.id}
            className="flex flex-col gap-1 rounded-2xl bg-slate-900 border border-slate-700 p-4"
          >
            <span className="text-sm text-slate-400">{field.label}</span>
            <span className="text-lg font-medium text-slate-100">
              {field.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const handleDownloadPdf = async () => {
    if (!printRef.current) return;
    setIsDownloading(true);

    try {
      const canvas = await html2canvas(printRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("voucher.pdf");
    } catch (error) {
      // fallback is handled by browser console if capture fails
      console.error("PDF generation failed", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-6">
          <div>
            <p className="text-sm text-slate-400">Final Voucher Output</p>
            <h1 className="text-3xl font-semibold text-slate-100">
              {monthYear}
            </h1>
            <p className="mt-2 text-slate-400">
              {mode === "existing" ? "Existing" : "New"} voucher summary.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-6 py-3 rounded-xl transition"
          >
            {isDownloading ? "Generating PDF..." : "Download PDF"}
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {renderSection("Main Form Data", mainFormData)}
          {renderSection("Main Cost Data", mainCostData)}
          {renderSection("Additional Cost Data", additionalCostData)}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-slate-100 mb-4">
              Voucher Items
            </h2>
            {items.length === 0 ? (
              <p className="text-slate-400">No voucher items available.</p>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-700">
                <table className="min-w-full table-auto text-left">
                  <thead>
                    <tr className="bg-slate-900">
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Item
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Quantity
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Rate
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-slate-950 divide-y divide-slate-700">
                    {items.map((item: VoucherItem) => (
                      <tr key={item.id}>
                        <td className="px-4 py-3 text-slate-100">
                          {item.name}
                        </td>
                        <td className="px-4 py-3 text-slate-100">
                          {item.quantity}
                        </td>
                        <td className="px-4 py-3 text-slate-100">
                          {item.rate.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-slate-100">
                          {item.total.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      <div
        ref={printRef}
        style={{
          all: "initial",
          position: "absolute",
          left: "-9999px",
          top: 0,
          width: "900px",
          padding: "24px",
          backgroundColor: "#ffffff",
          color: "#000000",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "14px",
          lineHeight: 1.5,
          zIndex: -1,
        }}
      >
        <div
          style={{ color: "#000", fontFamily: "Arial, Helvetica, sans-serif" }}
        >
          <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>
            Voucher - {monthYear}
          </h1>

          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Main Form Data
            </h2>
            {mainFormData.map((field: DynamicField) => (
              <div key={field.id} style={{ marginBottom: "12px" }}>
                <div style={{ fontSize: "14px", color: "#444" }}>
                  {field.label}
                </div>
                <div style={{ fontSize: "16px", fontWeight: 600 }}>
                  {field.value}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Main Cost Data
            </h2>
            {mainCostData.map((field: DynamicField) => (
              <div key={field.id} style={{ marginBottom: "12px" }}>
                <div style={{ fontSize: "14px", color: "#444" }}>
                  {field.label}
                </div>
                <div style={{ fontSize: "16px", fontWeight: 600 }}>
                  {field.value}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Additional Cost Data
            </h2>
            {additionalCostData.map((field: DynamicField) => (
              <div key={field.id} style={{ marginBottom: "12px" }}>
                <div style={{ fontSize: "14px", color: "#444" }}>
                  {field.label}
                </div>
                <div style={{ fontSize: "16px", fontWeight: 600 }}>
                  {field.value}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Voucher Items
            </h2>
            {items.length === 0 ? (
              <p>No voucher items available.</p>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "8px",
                        borderBottom: "1px solid #ccc",
                      }}
                    >
                      Item
                    </th>
                    <th
                      style={{
                        textAlign: "right",
                        padding: "8px",
                        borderBottom: "1px solid #ccc",
                      }}
                    >
                      Quantity
                    </th>
                    <th
                      style={{
                        textAlign: "right",
                        padding: "8px",
                        borderBottom: "1px solid #ccc",
                      }}
                    >
                      Rate
                    </th>
                    <th
                      style={{
                        textAlign: "right",
                        padding: "8px",
                        borderBottom: "1px solid #ccc",
                      }}
                    >
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item: VoucherItem) => (
                    <tr key={item.id}>
                      <td style={{ padding: "8px 8px 8px 0" }}>{item.name}</td>
                      <td
                        style={{ padding: "8px 8px 0 0", textAlign: "right" }}
                      >
                        {item.quantity}
                      </td>
                      <td
                        style={{ padding: "8px 8px 0 0", textAlign: "right" }}
                      >
                        {item.rate.toFixed(2)}
                      </td>
                      <td style={{ padding: "8px 0 0 0", textAlign: "right" }}>
                        {item.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
