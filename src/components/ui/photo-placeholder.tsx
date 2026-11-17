import type { HTMLAttributes, ReactNode } from "react";
import { Tag } from "@/components/ui/tag";
import { messages } from "@/i18n";
import styles from "./photo-placeholder.module.css";

export type PhotoPlaceholderProps = HTMLAttributes<HTMLDivElement> & {
  media?: ReactNode;
  tags?: "both" | "left" | "right" | "none";
  leftTagAdjustment?: "vertical" | "horizontal";
  leftTag?: ReactNode;
  rightTag?: ReactNode;
};

export function PhotoPlaceholder({
  media,
  tags = "both",
  leftTagAdjustment = "vertical",
  leftTag = messages.common.componentPlaceholder,
  rightTag = messages.common.componentPlaceholder,
  className = "",
  ...props
}: PhotoPlaceholderProps) {
  const showLeft = tags === "both" || tags === "left";
  const showRight = tags === "both" || tags === "right";

  return (
    <div className={`${styles.placeholder} ${className}`.trim()} data-left-adjustment={leftTagAdjustment} {...props}>
      {media ? <div className={styles.media}>{media}</div> : null}
      {showLeft ? <Tag className={styles.leftTag} color="neutral" variant="onImage" iconPosition="none">{leftTag}</Tag> : null}
      {showRight ? <Tag className={styles.rightTag} color="neutral" variant="onImage" iconPosition="none">{rightTag}</Tag> : null}
    </div>
  );
}
