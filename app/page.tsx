"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-6">
        <h1 className="text-3xl font-bold text-blue-700">
          CivicMind AI
        </h1>

        <div className="space-x-4">
          <Link
            href="/login"
            className="rounded-lg border border-blue-600 px-5 py-2 text-blue-600 hover:bg-blue-50"
          >
            Login
          </Link>

          <Link
            href="/dashboard"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            Dashboard
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-20 text-center">
        <h2 className="mb-6 text-6xl font-extrabold text-gray-900">
          CivicMind AI
        </h2>

        <p className="max-w-3xl text-xl text-gray-600">
          AI-powered platform for smarter civic issue reporting, analytics,
          community engagement, and decision making.
        </p>

        <div className="mt-10 flex gap-5">
          <Link
            href="/login"
            className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-blue-700"
          >
            Get Started
          </Link>

          <Link
            href="/dashboard"
            className="rounded-xl border border-gray-300 px-8 py-4 text-lg font-semibold hover:bg-gray-100"
          >
            View Prototype
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto mt-24 grid max-w-6xl gap-8 px-6 pb-20 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-8 shadow">
          <h3 className="mb-3 text-2xl font-bold">
            🤖 AI Assistant
          </h3>
          <p className="text-gray-600">
            AI helps citizens report issues and provides instant guidance.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow">
          <h3 className="mb-3 text-2xl font-bold">
            📊 Analytics
          </h3>
          <p className="text-gray-600">
            Government dashboards with live statistics and trends.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow">
          <h3 className="mb-3 text-2xl font-bold">
            🌍 Community
          </h3>
          <p className="text-gray-600">
            Citizens collaborate and track civic issues together.
          </p>
        </div>
      </section>
    </main>
  );
}