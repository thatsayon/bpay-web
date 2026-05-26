import Link from "next/link";

import {
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export function CTASection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-6 md:py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-[2rem] border border-white/5 bg-gradient-to-b from-white/[0.04] to-white/[0.02] p-10 text-center md:p-16">
          {/* LABEL */}
          <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-400">
            Start Building
          </div>

          {/* HEADING */}
          <div className="space-y-6">
            <h2 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              Build modern Bangladesh payment integrations with BPay.
            </h2>

            <p className="mx-auto max-w-2xl text-lg leading-8 text-zinc-400">
              Start integrating bKash, Nagad, Rocket, and more using
              a clean developer-first SDK built for modern Python
              applications.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* DOCS */}
            <Link
              href="/docs"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-emerald-400 px-6 text-sm font-semibold text-black transition-all duration-200 hover:bg-emerald-300"
            >
              <BookOpen className="mr-2 h-4 w-4" />

              Read the docs

              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

            {/* GITHUB */}
            <Link
              href="https://github.com"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-6 text-sm font-medium text-white transition-all duration-200 hover:bg-white/[0.06]"
            >
              <FaGithub className="mr-2 h-4 w-4" />

              View on GitHub
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}