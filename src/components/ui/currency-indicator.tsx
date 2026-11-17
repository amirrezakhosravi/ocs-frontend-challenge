import type { CSSProperties, HTMLAttributes } from "react";
import { messages } from "@/i18n";
import styles from "./currency-indicator.module.css";

export type CurrencyIndicatorProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  width?: number;
};

export function CurrencyIndicator({ width = 33, className = "", style, ...props }: CurrencyIndicatorProps) {
  return (
    <span
      className={`${styles.indicator} ${className}`.trim()}
      style={{ ...style, "--currency-width": `${width}px` } as CSSProperties}
      aria-label={messages.common.currencyUnit}
      role="img"
      {...props}
    />
  );
}
