import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  className,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-emerald-400 text-black hover:bg-emerald-300",

    secondary:
      "border border-zinc-800 bg-zinc-900 text-white hover:bg-zinc-800",
  };

  const classes = cn(
    "inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-medium transition-colors",
    styles[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes}>
      {children}
    </button>
  );
}