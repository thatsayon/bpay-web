export function InstallSection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-6 md:py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {/* GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-[0.04]" />

        {/* GLOW */}
        <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* LEFT */}
        <div className="space-y-8">
          {/* LABEL */}
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-400">
            Quick Start
          </div>

          {/* HEADING */}
          <div className="space-y-6">
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              Integrate payments in minutes.
            </h2>

            <p className="max-w-2xl text-lg leading-8 text-zinc-400">
              Install the SDK, initialize your gateway, and create
              payments with a clean developer-first API designed for
              modern Python applications.
            </p>
          </div>

          {/* STEPS */}
          <div className="space-y-6">
            {/* STEP */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sm font-semibold text-white">
                1
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-white">
                  Install the package
                </h3>

                <p className="text-zinc-400">
                  Add BPay to your Python project using pip.
                </p>
              </div>
            </div>

            {/* STEP */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sm font-semibold text-white">
                2
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-white">
                  Configure your gateway
                </h3>

                <p className="text-zinc-400">
                  Initialize authentication with your credentials.
                </p>
              </div>
            </div>

            {/* STEP */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sm font-semibold text-white">
                3
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-white">
                  Create your first payment
                </h3>

                <p className="text-zinc-400">
                  Start accepting payments with a unified API.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          {/* TERMINAL */}
          <div className="overflow-hidden rounded-3xl border border-white/5 bg-[#0b1114]/90 shadow-2xl shadow-black/30 backdrop-blur-xl">
            {/* TOP BAR */}
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>

              <div className="text-sm text-zinc-500">
                quickstart.py
              </div>
            </div>

            {/* CODE */}
            <div className="space-y-6 p-6">
              {/* INSTALL */}
              <div className="space-y-3">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Installation
                </div>

                <div className="overflow-x-auto rounded-2xl border border-white/5 bg-black/30 p-4">
                  <pre className="text-sm text-zinc-300">
                    <code>
                      <span className="text-zinc-500">$</span>{" "}
                      <span className="text-emerald-300">
                        pip install bpay
                      </span>
                    </code>
                  </pre>
                </div>
              </div>

              {/* CODE EXAMPLE */}
              <div className="space-y-3">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Example
                </div>

                <div className="overflow-x-auto rounded-2xl border border-white/5 bg-black/30 p-4">
                  <pre className="text-sm leading-8">
                    <code>
                      <span className="text-purple-400">
                        from
                      </span>{" "}
                      <span className="text-white">
                        bpay
                      </span>{" "}
                      <span className="text-purple-400">
                        import
                      </span>{" "}
                      <span className="text-emerald-300">
                        BkashGateway
                      </span>

                      {"\n\n"}

                      <span className="text-white">
                        gateway
                      </span>{" "}
                      <span className="text-zinc-500">
                        =
                      </span>{" "}
                      <span className="text-emerald-300">
                        BkashGateway
                      </span>
                      <span className="text-zinc-500">
                        (
                      </span>

                      {"\n    "}

                      <span className="text-orange-300">
                        username
                      </span>
                      <span className="text-zinc-500">
                        =
                      </span>
                      <span className="text-green-400">
                        "sandbox_user"
                      </span>

                      {",\n    "}

                      <span className="text-orange-300">
                        password
                      </span>
                      <span className="text-zinc-500">
                        =
                      </span>
                      <span className="text-green-400">
                        "sandbox_pass"
                      </span>

                      {",\n"}

                      <span className="text-zinc-500">
                        )
                      </span>

                      {"\n\n"}

                      <span className="text-white">
                        payment
                      </span>{" "}
                      <span className="text-zinc-500">
                        =
                      </span>{" "}
                      <span className="text-purple-400">
                        await
                      </span>{" "}
                      <span className="text-white">
                        gateway
                      </span>
                      <span className="text-zinc-500">
                        .
                      </span>
                      <span className="text-blue-300">
                        create_payment
                      </span>
                      <span className="text-zinc-500">
                        (
                      </span>

                      {"\n    "}

                      <span className="text-orange-300">
                        amount
                      </span>
                      <span className="text-zinc-500">
                        =
                      </span>
                      <span className="text-cyan-300">
                        100
                      </span>

                      {",\n"}

                      <span className="text-zinc-500">
                        )
                      </span>
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* GLOW */}
          <div className="absolute -bottom-8 -right-8 -z-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}