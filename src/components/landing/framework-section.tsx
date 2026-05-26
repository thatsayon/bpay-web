import {
  Braces,
  Layers3,
  Rocket,
  Server,
} from "lucide-react";

const frameworks = [
  {
    name: "Django",
    description:
      "Integrate payments into Django apps with clean async-ready APIs.",
    icon: Layers3,
  },
  {
    name: "FastAPI",
    description:
      "Modern async integration flow designed for high-performance APIs.",
    icon: Rocket,
  },
  {
    name: "Flask",
    description:
      "Simple and lightweight payment integration for Flask projects.",
    icon: Server,
  },
  {
    name: "Custom Backends",
    description:
      "Use BPay with any Python framework or backend architecture.",
    icon: Braces,
  },
];

export function FrameworkSection() {
  return (
    <section className="relative px-4 py-24 md:px-6 md:py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* TOP */}
        <div className="mb-16 space-y-6">
          {/* LABEL */}
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-400">
            Framework Support
          </div>

          {/* HEADING */}
          <div className="space-y-5">
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              Works with your existing backend stack.
            </h2>

            <p className="max-w-2xl text-lg leading-8 text-zinc-400">
              BPay is designed to integrate cleanly into modern Python
              applications and backend architectures.
            </p>
          </div>
        </div>

        {/* GRID */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {frameworks.map((framework) => {
            const Icon = framework.icon;

            return (
              <div
                key={framework.name}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-7 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04]"
              >
                {/* ICON */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                  <Icon className="h-6 w-6 text-emerald-300" />
                </div>

                {/* CONTENT */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-white">
                    {framework.name}
                  </h3>

                  <p className="text-sm leading-7 text-zinc-400">
                    {framework.description}
                  </p>
                </div>

                {/* BOTTOM */}
                <div className="mt-8 border-t border-white/5 pt-5">
                  <div className="flex items-center justify-between text-sm text-zinc-500">
                    <span>Production-ready</span>

                    <span>Async compatible</span>
                  </div>
                </div>

                {/* HOVER EFFECT */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-500/0 to-emerald-500/[0.03] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}