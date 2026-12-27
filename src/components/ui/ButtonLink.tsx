import type { ComponentPropsWithoutRef } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "solid" | "outline" | "ghost";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2";

const variants: Record<string, string> = {
  solid: "bg-navy-900 text-white hover:bg-navy-800",
  outline:
    "border border-navy-900 text-navy-900 hover:bg-navy-50",
  ghost: "text-navy-900 hover:bg-navy-50",
};

export function ButtonLink({
  variant = "solid",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}
