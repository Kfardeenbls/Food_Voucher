"use client";

import { useRouter } from "next/navigation";
import { useVoucher } from "@/context/VoucherContext";
import Header from "./Header";
import UserDataTable from "./UserDataTable";
import VoucherTable from "./VoucherTable";

type FinalPageProps = {
  mode: "existing" | "new";
};

export default function FinalPage({ mode }: FinalPageProps) {
  const router = useRouter();
  const { dateData } = useVoucher();

  const monthYear =
    dateData.month && dateData.year
      ? `${dateData.month} ${dateData.year}`
      : "Date not selected";

  const downloadPath =
    mode === "existing"
      ? "/voucher/existing/download"
      : "/voucher/new/download";

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-6">
          <div>
            <p className="text-sm text-slate-400">Final Voucher Preview</p>
            <h1 className="text-3xl font-semibold text-slate-100">
              {monthYear}
            </h1>
            <p className="mt-2 text-slate-400">
              {mode === "existing" ? "Existing" : "New"} voucher preview.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push(downloadPath)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
          >
            Go to Download
          </button>
        </div>

        <UserDataTable />

        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
          <VoucherTable />
        </div>
      </main>
    </div>
  );
}
