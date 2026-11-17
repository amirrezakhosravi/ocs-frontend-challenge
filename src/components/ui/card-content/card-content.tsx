import Image from "next/image";
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./card-content.module.css";

export type CardContentAngle = "none" | "leftVertical" | "rightVertical" | "bothVertical" | "topHorizontal" | "bottomHorizontal" | "bothHorizontal";

export type CardContentProps = HTMLAttributes<HTMLDivElement> & {
  angle?: CardContentAngle;
  children?: ReactNode;
};

const verticalWedge = "/assets/icons/basic-components/4-7824.svg";
const horizontalWedge = "/assets/icons/basic-components/4-7835.svg";

export function CardContent({ angle = "none", className = "", children, ...props }: CardContentProps) {
  const left = angle === "leftVertical" || angle === "bothVertical";
  const right = angle === "rightVertical" || angle === "bothVertical";
  const top = angle === "topHorizontal" || angle === "bothHorizontal";
  const bottom = angle === "bottomHorizontal" || angle === "bothHorizontal";

  return (
    <div className={`${styles.cardContent} ${className}`.trim()} data-angle={angle} {...props}>
      {top ? <Image className={`${styles.wedge} ${styles.top}`} src={horizontalWedge} width={358} height={20} alt="" aria-hidden="true" unoptimized /> : null}
      <div className={styles.row}>
        {left ? <Image className={`${styles.wedge} ${styles.left}`} src={verticalWedge} width={20} height={167} alt="" aria-hidden="true" unoptimized /> : null}
        <div className={styles.surface}><div className={styles.content}>{children}</div></div>
        {right ? <Image className={`${styles.wedge} ${styles.right}`} src={verticalWedge} width={20} height={167} alt="" aria-hidden="true" unoptimized /> : null}
      </div>
      {bottom ? <Image className={`${styles.wedge} ${styles.bottom}`} src={horizontalWedge} width={358} height={20} alt="" aria-hidden="true" unoptimized /> : null}
    </div>
  );
}
