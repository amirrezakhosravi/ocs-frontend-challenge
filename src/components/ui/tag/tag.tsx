import type { HTMLAttributes, ReactNode } from "react";
import { InfoCircle } from "@/components/ui/info-circle";
import styles from "./tag.module.css";

export type TagColor = "neutral" | "brand" | "success" | "warning" | "error" | "info" | "white";
export type TagVariant = "soft" | "solid" | "onImage";
export type TagSize = "sm" | "md";
export type TagIconPosition = "left" | "right" | "none";

export type TagProps = HTMLAttributes<HTMLSpanElement> & {
  color?: TagColor;
  variant?: TagVariant;
  size?: TagSize;
  icon?: ReactNode;
  iconPosition?: TagIconPosition;
};

export function Tag({
  color = "white",
  variant = "solid",
  size = "md",
  icon = <InfoCircle />,
  iconPosition = "left",
  className = "",
  children,
  ...props
}: TagProps) {
  const hasIcon = iconPosition !== "none" && icon;

  return (
    <span
      className={`${styles.tag} ${className}`.trim()}
      data-color={color}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {hasIcon && iconPosition === "right" ? <span className={styles.icon}>{icon}</span> : null}
      <span className={styles.label}>{children}</span>
      {hasIcon && iconPosition === "left" ? <span className={styles.icon}>{icon}</span> : null}
    </span>
  );
}
