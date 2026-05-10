import type { Metadata } from "next";
import "./globals.css";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import { VoucherProvider } from "@/context/VoucherContext";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Food Voucher Management System",
  description: "Manage food vouchers efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased bg-slate-900 text-slate-100"
      style={{
        fontFamily:
          '"Segoe UI", "Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <body
        className="min-h-full flex flex-col bg-slate-900 text-slate-100 font-normal leading-relaxed"
        cz-shortcut-listen="true"
      >
        <AuthProvider>
          <VoucherProvider>
            <PageTransition>{children}</PageTransition>
          </VoucherProvider>
        </AuthProvider>
        <Footer />
      </body>
    </html>
  );
}
