import type { FC } from "react";
import styles from "./styles.module.css";

type BaseCardProps = {
  children?: React.ReactNode;
};

export const BaseCard: FC<BaseCardProps> = ({ children }) => {
  return <div className={styles.card}>{children}</div>;
};
