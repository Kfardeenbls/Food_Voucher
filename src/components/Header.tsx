"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-slate-900 border-b border-slate-700 text-slate-100 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="text-2xl font-semibold text-slate-100">
            🍽️ Food Voucher
          </Link>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <Link href="/" className="transition hover:text-blue-400">
              Home
            </Link>
            <Link href="/dashboard" className="transition hover:text-blue-400">
              Dashboard
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
