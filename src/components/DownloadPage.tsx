"use client";

import { useEffect, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useVoucher } from "@/context/VoucherContext";
import Header from "./Header";
import VoucherTable from "./VoucherTable";

type DownloadPageProps = {
  mode: "existing" | "new";
};

export default function DownloadPage({ mode }: DownloadPageProps) {
  const { dateData, mainFormData, mainCostData, additionalCostData, items } =
    useVoucher();
  const printRef = useRef<HTMLDivElement | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    // Logs final voucher data for debugging data flow issues
    console.log("FORM DATA:", mainFormData, mainCostData, additionalCostData);
  }, [dateData, mainFormData, mainCostData, additionalCostData, items]);

  const monthYear =
    dateData.month && dateData.year
      ? `${dateData.month} ${dateData.year}`
      : "Date not selected";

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
            <p className="text-sm text-slate-400">Download Voucher</p>
            <h1 className="text-3xl font-semibold text-slate-100">
              {monthYear}
            </h1>
            <p className="mt-2 text-slate-400">
              {mode === "existing" ? "Existing" : "New"} voucher download page.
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

        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
          {/* <VoucherTable
            items={items.map(({ name, rate }) => ({ name, rate }))}
          />*/}
          <VoucherTable />
        </div>

        <div
          ref={printRef}
          className="bg-white text-black p-6"
          style={{
            position: "absolute",
            left: "-9999px",
            top: 0,
            width: 900,
            boxSizing: "border-box",
          }}
        >
          <div className="mb-6">
            <h1 className="text-2xl font-semibold">Voucher - {monthYear}</h1>
          </div>
          <table
            className="w-full border-collapse"
            style={{ border: "1px solid #d1d5db" }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  Food Stuff
                </th>
                <th
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  Total quantity supplied during the month
                </th>
                <th
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  Rate/Kg
                </th>
                <th
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  Total Cost of food stuff supplied
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={`${item.name}-${item.rate}-${index}`}>
                  <td
                    style={{
                      border: "1px solid #6b7280",
                      padding: "12px",
                      textAlign: "center",
                    }}
                  >
                    {item.name}
                  </td>
                  <td
                    style={{
                      border: "1px solid #6b7280",
                      padding: "12px",
                      textAlign: "center",
                    }}
                  >
                    -
                  </td>
                  <td
                    style={{
                      border: "1px solid #6b7280",
                      padding: "12px",
                      textAlign: "center",
                    }}
                  >
                    {item.rate}
                  </td>
                  <td
                    style={{
                      border: "1px solid #6b7280",
                      padding: "12px",
                      textAlign: "center",
                    }}
                  >
                    -
                  </td>
                </tr>
              ))}
              <tr>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  Total Cost
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  Morning Snacks
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  Grand Total
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
                <td
                  style={{
                    border: "1px solid #6b7280",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  -
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
