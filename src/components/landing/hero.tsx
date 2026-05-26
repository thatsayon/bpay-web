import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-24 md:px-6 md:pb-32 md:pt-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {/* GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-20" />

        {/* GLOW */}
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      {/* CONTAINER */}
      <div className="mx-auto grid w-full max-w-7xl items-center gap-20 lg:grid-cols-2">
        {/* LEFT */}
        <div className="space-y-8">
          {/* BADGE */}
          <div className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-300">
            Developer-first payment infrastructure
          </div>

          {/* HEADING */}
          <div className="space-y-6">
            <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white md:text-7xl">
              Bangladesh payment APIs,
              <span className="block text-zinc-400">
                without the integration pain.
              </span>
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
              BPay standardizes Bangladeshi payment integrations with clean
              APIs, async support, and production-ready SDKs for bKash, Nagad,
              Rocket, and more.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* PRIMARY */}
            <Link
              href="/docs/getting-started"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-emerald-400 px-6 text-base font-medium text-black transition-colors hover:bg-emerald-300"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

            {/* SECONDARY */}
            <Link
              href="https://github.com"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/80 px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <FaGithub className="mr-2 h-4 w-4" />
              GitHub
            </Link>
          </div>

          {/* SMALL INFO */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-500">
            <span>Async support</span>
            <span>Type-safe SDKs</span>
            <span>Production-ready</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          {/* TERMINAL */}
          <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/80 shadow-2xl shadow-emerald-500/5 backdrop-blur-xl">
            {/* TOP BAR */}
            <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />

              <div className="ml-4 text-sm text-zinc-500">payment.py</div>
            </div>

            {/* CODE */}
            <div className="overflow-x-auto p-6">
              <pre className="overflow-x-auto text-sm leading-8">
                <code>
                  <span className="text-purple-400">from</span>{" "}
                  <span className="text-white">bpay</span>{" "}
                  <span className="text-purple-400">import</span>{" "}
                  <span className="text-emerald-300">BkashGateway</span>
                  {"\n\n"}
                  <span className="text-white">gateway</span>{" "}
                  <span className="text-zinc-500">=</span>{" "}
                  <span className="text-emerald-300">BkashGateway</span>
                  <span className="text-zinc-500">(</span>
                  {"\n    "}
                  <span className="text-orange-300">username</span>
                  <span className="text-zinc-500">=</span>
                  <span className="text-green-400">"sandbox_user"</span>,
                  {"\n    "}
                  <span className="text-orange-300">password</span>
                  <span className="text-zinc-500">=</span>
                  <span className="text-green-400">"sandbox_pass"</span>,
                  {"\n    "}
                  <span className="text-orange-300">app_key</span>
                  <span className="text-zinc-500">=</span>
                  <span className="text-green-400">"your_app_key"</span>,
                  {"\n    "}
                  <span className="text-orange-300">app_secret</span>
                  <span className="text-zinc-500">=</span>
                  <span className="text-green-400">"your_app_secret"</span>,
                  {"\n"}
                  <span className="text-zinc-500">)</span>
                  {"\n\n"}
                  <span className="text-white">payment</span>{" "}
                  <span className="text-zinc-500">=</span>{" "}
                  <span className="text-purple-400">await</span>{" "}
                  <span className="text-white">gateway</span>
                  <span className="text-zinc-500">.</span>
                  <span className="text-blue-300">create_payment</span>
                  <span className="text-zinc-500">(</span>
                  {"\n    "}
                  <span className="text-orange-300">amount</span>
                  <span className="text-zinc-500">=</span>
                  <span className="text-cyan-300">100</span>,{"\n    "}
                  <span className="text-orange-300">intent</span>
                  <span className="text-zinc-500">=</span>
                  <span className="text-green-400">"sale"</span>,{"\n"}
                  <span className="text-zinc-500">)</span>
                  {"\n\n"}
                  <span className="text-blue-300">print</span>
                  <span className="text-zinc-500">(</span>
                  <span className="text-white">payment</span>
                  <span className="text-zinc-500">.</span>
                  <span className="text-white">payment_id</span>
                  <span className="text-zinc-500">)</span>
                </code>
              </pre>
            </div>
          </div>

          {/* GLOW */}
          <div className="absolute -bottom-8 -right-8 -z-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
