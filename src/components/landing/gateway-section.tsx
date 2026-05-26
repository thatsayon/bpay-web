import {
  BadgeCheck,
  Clock3,
  Wallet,
} from "lucide-react";

const gateways = [
  {
    name: "bKash",
    description:
      "Production-ready SDK integration for bKash payments.",
    status: "Stable",
    icon: Wallet,
  },
  {
    name: "Nagad",
    description:
      "Unified API handling with cleaner authentication flows.",
    status: "Stable",
    icon: Wallet,
  },
  {
    name: "Rocket",
    description:
      "Modernized developer experience for Rocket integration.",
    status: "Beta",
    icon: Wallet,
  },
  {
    name: "SSLCommerz",
    description:
      "Gateway abstraction layer currently in development.",
    status: "Coming Soon",
    icon: Clock3,
  },
];

export function GatewaySection() {
  return (
    <section className="relative px-4 py-24 md:px-6 md:py-32">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* TOP */}
        <div className="mb-16 space-y-6">
          {/* LABEL */}
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-400">
            Supported Gateways
          </div>

          {/* HEADING */}
          <div className="space-y-5">
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              One unified SDK for Bangladesh payment gateways.
            </h2>

            <p className="max-w-2xl text-lg leading-8 text-zinc-400">
              Integrate multiple Bangladeshi payment providers with
              one consistent developer experience.
            </p>
          </div>
        </div>

        {/* GRID */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {gateways.map((gateway) => {
            const Icon = gateway.icon;

            return (
              <div
                key={gateway.name}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-7 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04]"
              >
                {/* TOP */}
                <div className="mb-8 flex items-start justify-between">
                  {/* ICON */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                    <Icon className="h-5 w-5 text-emerald-300" />
                  </div>

                  {/* STATUS */}
                  <div
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                      gateway.status === "Stable"
                        ? "bg-emerald-500/10 text-emerald-300"
                        : gateway.status === "Beta"
                        ? "bg-yellow-500/10 text-yellow-300"
                        : "bg-zinc-800 text-zinc-300"
                    }`}
                  >
                    {gateway.status === "Stable" && (
                      <BadgeCheck className="mr-1 h-3 w-3" />
                    )}

                    {gateway.status}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-white">
                    {gateway.name}
                  </h3>

                  <p className="text-sm leading-7 text-zinc-400">
                    {gateway.description}
                  </p>
                </div>

                {/* BOTTOM */}
                <div className="mt-8 border-t border-white/5 pt-5">
                  <div className="flex items-center justify-between text-sm text-zinc-500">
                    <span>Async support</span>

                    <span>Webhook ready</span>
                  </div>
                </div>

                {/* HOVER GLOW */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-500/0 to-emerald-500/[0.03] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}