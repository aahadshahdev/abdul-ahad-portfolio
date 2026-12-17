import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-amber-accent text-[#090A0C] font-medium hover:bg-[#F0B84F] border border-amber-accent shadow-[0_0_24px_rgba(229,169,60,0.16)]",
  secondary:
    "bg-surface/90 text-ink border border-white/15 hover:border-amber-accent/60 hover:bg-surface-hover",
  ghost:
    "bg-transparent text-ink-secondary border border-transparent hover:text-ink hover:border-white/10",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs tracking-wide",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm md:text-base",
};

const baseStyles =
  "group inline-flex items-center justify-center gap-2.5 rounded-sm font-sans transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-accent disabled:pointer-events-none disabled:opacity-50";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonElementProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorElementProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ArchitecturalButtonProps = ButtonElementProps | AnchorElementProps;

export function ArchitecturalButton(props: ArchitecturalButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if ("href" in props && typeof props.href === "string") {
    const {
      href,
      external,
      variant: _variant,
      size: _size,
      className: _className,
      children: _children,
      ...rest
    } = props;
    void _variant;
    void _size;
    void _className;
    void _children;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    type = "button",
    ...rest
  } = props;
  void _variant;
  void _size;
  void _className;
  void _children;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
