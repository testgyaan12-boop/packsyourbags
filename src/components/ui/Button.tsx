import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export type ButtonVariant =
  | "primary"
  | "dark"
  | "ink"
  | "outline"
  | "light"
  | "outlineLight"
  | "soft";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

type ButtonClassOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-coral-500 text-ocean-950 shadow-[4px_4px_0_0_#07252c] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-coral-400 hover:shadow-[6px_6px_0_0_#07252c] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_#07252c]",
  dark: "bg-ocean-950 text-cream-50 shadow-[4px_4px_0_0_#ff6b4a] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-ocean-900 hover:shadow-[6px_6px_0_0_#ff6b4a] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_#ff6b4a]",
  ink: "bg-ocean-950 text-cream-50 shadow-[4px_4px_0_0_#fffaf2] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-ocean-900 hover:shadow-[6px_6px_0_0_#fffaf2] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_#fffaf2]",
  outline:
    "border-2 border-ocean-950 bg-transparent text-ocean-950 hover:bg-ocean-950 hover:text-cream-50",
  light:
    "bg-cream-50 text-ocean-950 shadow-[4px_4px_0_0_#ff6b4a] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0_0_#ff6b4a] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_#ff6b4a]",
  outlineLight:
    "border-2 border-cream-50/35 bg-transparent text-cream-50 hover:border-cream-50 hover:bg-cream-50 hover:text-ocean-950",
  soft: "border-2 border-ocean-950/12 bg-ocean-950/5 text-ocean-950 hover:border-ocean-950/25 hover:bg-ocean-950/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[0.8rem]",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-6 text-[0.95rem] sm:px-7",
  icon: "h-11 w-11 p-0",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: ButtonClassOptions = {}): string {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-extrabold leading-none tracking-[-0.01em] transition-[transform,box-shadow,background-color,color,border-color] duration-200 ease-out disabled:pointer-events-none disabled:opacity-55",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, className })}
      {...props}
    />
  );
}
