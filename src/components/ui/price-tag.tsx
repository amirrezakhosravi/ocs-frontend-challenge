import type { HTMLAttributes, ReactNode } from "react";
import { CurrencyIndicator } from "@/components/ui/currency-indicator";
import styles from "./price-tag.module.css";

export type PriceTagProps = HTMLAttributes<HTMLSpanElement> & {
  size?: "sm" | "md";
  children: ReactNode;
};

export function PriceTag({ size = "sm", className = "", children, ...props }: PriceTagProps) {
  return (
    <span className={`${styles.priceTag} ${className}`.trim()} data-size={size} dir="ltr" {...props}>
      <CurrencyIndicator width={size === "sm" ? 22 : 26} />
      <span dir="ltr">{children}</span>
    </span>
  );
}
