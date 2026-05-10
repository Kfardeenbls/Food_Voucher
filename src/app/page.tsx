"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Full-screen hero section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-3xl">
          {/* App name */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Voucher System
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-slate-400 mb-12 font-light">
            Smart Food Voucher Management System
          </p>

          {/* Get Started Button */}
          <Link
            href="/login"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40"
          >
            Get Started
          </Link>
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
        </div>
      </main>
    </div>
  );
}
