"use client";

import { useRouter } from "next/navigation";
import Header from "../../components/Header";
import { useVoucher } from "@/context/VoucherContext";
import ProtectedRoute from "../../components/ProtectedRoute";

const formats = [
  {
    name: "New Voucher Format",
    description: "Create a custom voucher with any items you want",
    emoji: "✨",
    mode: "new" as const,
  },
  {
    name: "Existing Voucher Format",
    description: "Manage preset items (Dal, Egg, Oil)",
    emoji: "📋",
    mode: "existing" as const,
  },
];

export default function Dashboard() {
  const router = useRouter();
  const { setMode } = useVoucher();

  const handleSelect = (mode: "existing" | "new") => {
    setMode(mode);
    router.push(
      mode === "new"
        ? "/voucher/new/form-setup"
        : "/voucher/existing/form-setup",
    );
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-900 flex flex-col">
        <Header />
        <main className="container mx-auto px-4 py-8 flex-1">
          <h1 className="text-3xl font-semibold text-slate-100 mb-8">
            📊 Dashboard
          </h1>

          <div className="mb-8 bg-slate-800 border border-slate-700 rounded-2xl shadow-sm p-6">
            <h2 className="text-2xl font-semibold text-slate-100 mb-4">
              Choose Voucher Format
            </h2>
            <p className="text-slate-400 mb-6">
              Select the type of voucher you want to work with
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {formats.map((format) => (
                <button
                  key={format.mode}
                  type="button"
                  onClick={() => handleSelect(format.mode)}
                  className="group text-left p-6 border border-slate-700 rounded-2xl bg-slate-900 hover:border-blue-500 hover:bg-slate-800 transition-all duration-200 shadow-sm"
                >
                  <div className="text-4xl mb-3">{format.emoji}</div>
                  <h3 className="text-xl font-semibold text-slate-100 group-hover:text-blue-400 transition-colors mb-2">
                    {format.name}
                  </h3>
                  <p className="text-slate-400">{format.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-100 mb-2">
              ℹ️ Quick Info
            </h3>
            <p className="text-slate-400">
              Both voucher formats store data in memory while the app is
              running. Data will reset when you refresh the page or close the
              browser.
            </p>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
