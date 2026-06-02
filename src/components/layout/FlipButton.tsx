import React from "react";
import styles from "./FlipButton.module.css";

interface FlipButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  "data-front": string;
  "data-back": string;
  className?: string;
}

export function FlipButton({
  href,
  "data-front": dataFront,
  "data-back": dataBack,
  className = "",
  ...props
}: FlipButtonProps) {
  return (
    <a
      href={href}
      className={`${styles.btnFlip} ${className}`}
      data-front={dataFront}
      data-back={dataBack}
      {...props}
    />
  );
}
