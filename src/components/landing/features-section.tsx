import {
  Activity,
  RefreshCcw,
  ShieldCheck,
  Webhook,
} from "lucide-react";

const features = [
  {
    title: "Async-first architecture",
    description:
      "Designed for modern Python applications with native async support.",
    icon: Activity,
  },
  {
    title: "Automatic retry handling",
    description:
      "Built-in retry logic for more reliable payment communication.",
    icon: RefreshCcw,
  },
  {
    title: "Webhook utilities",
    description:
      "Simplified webhook verification and event handling workflows.",
    icon: Webhook,
  },
  {
    title: "Production-ready security",
    description:
      "Credential management and token handling built into the SDK.",
    icon: ShieldCheck,
  },
];

export function FeaturesSection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-6 md:py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* TOP */}
        <div className="mb-16 space-y-6">
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-400">
            Technical Features
          </div>

          <div className="space-y-5">
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              Built for real production systems.
            </h2>

            <p className="max-w-2xl text-lg leading-8 text-zinc-400">
              BPay focuses on reliability, developer experience, and
              modern backend integration patterns.
            </p>
          </div>
        </div>

        {/* GRID */}
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04]"
              >
                {/* ICON */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                  <Icon className="h-6 w-6 text-emerald-300" />
                </div>

                {/* CONTENT */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="max-w-xl text-base leading-8 text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}