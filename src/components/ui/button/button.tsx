import type { ButtonHTMLAttributes, ReactNode } from "react";
import { InfoCircle } from "@/components/ui/info-circle";
import styles from "./button.module.css";

export type ButtonSize = "xs" | "sm" | "md" | "lg";
export type ButtonTone = "primary" | "secondary" | "destructive" | "white";
export type ButtonVariant = "solid" | "outlined" | "text";
export type ButtonIconPosition = "left" | "right" | "center" | "none";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: ButtonSize;
  tone?: ButtonTone;
  variant?: ButtonVariant;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  light?: boolean;
  loading?: boolean;
};

export function Button({
  size = "xs",
  tone = "primary",
  variant = "solid",
  icon = <InfoCircle />,
  iconPosition = "left",
  light = false,
  loading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const iconOnly = iconPosition === "center" || !children;
  const hasIcon = iconPosition !== "none" && icon;

  return (
    <button
      type={type}
      className={`${styles.button} ${className}`.trim()}
      data-size={size}
      data-tone={tone}
      data-variant={variant}
      data-light={light || undefined}
      data-icon-only={iconOnly || undefined}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <span className={styles.loader} aria-hidden="true"><i /><i /><i /></span>
      ) : (
        <>
          {hasIcon && iconPosition === "right" ? <span className={styles.icon}>{icon}</span> : null}
          {children && iconPosition !== "center" ? <span className={styles.label}>{children}</span> : null}
          {hasIcon && (iconPosition === "left" || iconPosition === "center") ? <span className={styles.icon}>{icon}</span> : null}
        </>
      )}
    </button>
  );
}
