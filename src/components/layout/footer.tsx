import Link from "next/link";

import { FaGithub, FaXTwitter } from "react-icons/fa6";

const footerLinks = {
  Product: [
    {
      label: "Docs",
      href: "/docs",
    },
    {
      label: "Examples",
      href: "#",
    },
    {
      label: "Roadmap",
      href: "#",
    },
    {
      label: "Changelog",
      href: "#",
    },
  ],

  Resources: [
    {
      label: "GitHub",
      href: "https://github.com",
    },
    {
      label: "License",
      href: "#",
    },
    {
      label: "Status",
      href: "#",
    },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        {/* TOP */}
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div className="space-y-5">
            {/* LOGO */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                <span className="text-lg font-bold text-white">
                  B
                </span>
              </div>

              <span className="text-2xl font-semibold tracking-tight text-white">
                BPay
              </span>
            </div>

            {/* TEXT */}
            <p className="max-w-sm leading-7 text-zinc-400">
              Developer-first SDKs for Bangladeshi payment gateways.
            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-3 pt-2">
              <Link
                href="https://github.com"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-200 hover:bg-white/[0.06] hover:text-white"
              >
                <FaGithub className="h-4 w-4" />
              </Link>

              <Link
                href="https://x.com"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-200 hover:bg-white/[0.06] hover:text-white"
              >
                <FaXTwitter className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* LINKS */}
          {Object.entries(footerLinks).map(
            ([title, links]) => (
              <div
                key={title}
                className="space-y-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  {title}
                </h3>

                <div className="flex flex-col gap-4">
                  {links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-zinc-400 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )
          )}

          {/* STATUS */}
          <div className="space-y-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Status
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                <span className="text-zinc-400">
                  All systems operational
                </span>
              </div>

              <p className="text-sm leading-7 text-zinc-500">
                Built for modern backend systems and developer
                workflows.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-zinc-500 md:flex-row">
          <p>© 2026 BPay. All rights reserved.</p>

          <p>
            Built by{" "}
            <span className="text-zinc-300">
              ThatsAyon
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}