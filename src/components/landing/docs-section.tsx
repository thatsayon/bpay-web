import Link from "next/link";

import {
  ArrowRight,
  BookOpen,
  FileCode2,
  Terminal,
} from "lucide-react";

const docsItems = [
  {
    title: "Getting Started",
    description:
      "Install the SDK and create your first payment.",
    icon: Terminal,
  },
  {
    title: "Gateway APIs",
    description:
      "Detailed integration guides for each payment provider.",
    icon: FileCode2,
  },
  {
    title: "Examples",
    description:
      "Production-ready examples for modern Python frameworks.",
    icon: BookOpen,
  },
];

export function DocsSection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-6 md:py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.02]">
          <div className="grid gap-0 lg:grid-cols-2">
            {/* LEFT */}
            <div className="border-b border-white/5 p-8 md:p-12 lg:border-b-0 lg:border-r">
              {/* LABEL */}
              <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-400">
                Documentation
              </div>

              {/* CONTENT */}
              <div className="space-y-6">
                <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-white md:text-5xl">
                  Everything you need to integrate quickly.
                </h2>

                <p className="max-w-xl text-lg leading-8 text-zinc-400">
                  Explore detailed SDK documentation, API references,
                  integration examples, and gateway-specific guides.
                </p>

                {/* BUTTON */}
                <div className="pt-4">
                  <Link
                    href="/docs"
                    className="inline-flex items-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-emerald-300"
                  >
                    Read the docs

                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="grid divide-y divide-white/5">
              {docsItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-5 p-8 transition-all duration-200 hover:bg-white/[0.02]"
                  >
                    {/* ICON */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                      <Icon className="h-5 w-5 text-emerald-300" />
                    </div>

                    {/* CONTENT */}
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="max-w-md leading-7 text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}