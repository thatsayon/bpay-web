import {
  FileWarning,
  KeyRound,
  Repeat,
  ShieldAlert,
} from "lucide-react";

const problems = [
  {
    icon: FileWarning,
    title: "Poor documentation",
    description:
      "Most gateway docs are fragmented, outdated, or difficult to follow.",
  },
  {
    icon: KeyRound,
    title: "Messy authentication",
    description:
      "Different token flows and credential handling for every provider.",
  },
  {
    icon: Repeat,
    title: "Repeated integration logic",
    description:
      "Developers constantly rewrite the same payment handling code.",
  },
  {
    icon: ShieldAlert,
    title: "Inconsistent APIs",
    description:
      "Every gateway behaves differently with different payload formats.",
  },
];

export function ProblemSection() {
  return (
    <section className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        {/* LEFT */}
        <div className="space-y-6">
          {/* LABEL */}
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-400">
            Why BPay Exists
          </div>

          {/* HEADING */}
          <div className="space-y-6">
            <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              Built because Bangladeshi payment APIs are painful.
            </h2>

            <p className="max-w-2xl text-lg leading-8 text-zinc-400">
              Most payment gateways in Bangladesh have inconsistent
              authentication flows, fragmented documentation, and
              repetitive integration logic.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-zinc-400">
              BPay standardizes the developer experience into one
              unified, clean, and production-ready SDK.
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="grid gap-5 sm:grid-cols-2">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <div
                key={problem.title}
                className="group rounded-3xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04]"
              >
                {/* ICON */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                  <Icon className="h-5 w-5 text-emerald-300" />
                </div>

                {/* CONTENT */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-white">
                    {problem.title}
                  </h3>

                  <p className="text-sm leading-7 text-zinc-400">
                    {problem.description}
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