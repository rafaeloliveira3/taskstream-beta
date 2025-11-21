import type { FC, JSX } from "react";
import styles from "./styles.module.css";

type ButtonProps = JSX.IntrinsicElements["button"] & {
  text: string;
  variant?: "default" | "outlined";
};

export const Button: FC<ButtonProps> = ({
  onClick,
  text,
  type,
  variant = "default",
}) => {
  const buttonClass = () => {
    switch (variant) {
      case "outlined":
        return styles.outlined;
      default:
        return styles.button;
    }
  };

  return (
    <button type={type} className={buttonClass()} onClick={onClick}>
      {text}
    </button>
  );
};
