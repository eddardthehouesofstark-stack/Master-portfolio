import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  tone?: "dark" | "light";
};

export function Card({ children, tone = "dark", className = "", ...props }: CardProps) {
  return <div className={`surface-card surface-card--${tone} ${className}`} {...props}>{children}</div>;
}
