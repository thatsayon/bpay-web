"use client";

import Link from "next/link";

import {
  ChevronDown,
  GitBranch,
  Menu,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const navItems = [
  {
    label: "Products",
    href: "#",
    dropdown: true,
  },
  {
    label: "Pricing",
    href: "#",
  },
  {
    label: "Resources",
    href: "#",
    dropdown: true,
  },
  {
    label: "Docs",
    href: "/docs",
  },
  {
    label: "Blog",
    href: "#",
  },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex h-[72px] items-center justify-between rounded-2xl border border-white/5 bg-[#071316]/90 px-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
          {/* LEFT */}
          <div className="flex items-center gap-12">
            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-3"
            >
              {/* LOGO ICON */}
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                <GitBranch className="h-4 w-4 text-white" />
              </div>

              {/* LOGO TEXT */}
              <span className="text-xl font-semibold tracking-tight text-white">
                BPay
              </span>
            </Link>

            {/* NAVIGATION */}
            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-1 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
                >
                  {item.label}

                  {item.dropdown && (
                    <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-[1px]" />
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* RIGHT */}
          <div className="hidden items-center gap-4 lg:flex">
            {/* GITHUB */}
            <Link
              href="https://github.com"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 transition-all duration-200 hover:bg-white/[0.03] hover:text-white"
            >
              <FaGithub className="h-4 w-4" />

              <span>46.0K</span>
            </Link>

            {/* LOGIN */}
            <button className="inline-flex h-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-white transition-all duration-200 hover:bg-white/[0.06]">
              Login
            </button>

            {/* CTA */}
            <button className="inline-flex h-10 items-center justify-center rounded-xl bg-emerald-400 px-5 text-sm font-semibold text-black transition-all duration-200 hover:bg-emerald-300">
              Get started
            </button>
          </div>

          {/* MOBILE */}
          <button className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] p-2 text-white transition-all duration-200 hover:bg-white/[0.06] lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}