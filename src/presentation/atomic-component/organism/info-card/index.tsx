import type { SvgIconProps } from "@mui/material/SvgIcon";
import type { FC } from "react";
import { BaseCard } from "../../molecules";
import styles from "./styles.module.css";

type InfoCardProps = {
  title: string;
  Icon: React.ComponentType<SvgIconProps>;
  children: React.ReactNode;
};

export const InfoCard: FC<InfoCardProps> = ({ children, title, Icon }) => {
  return (
    <BaseCard>
      <Icon sx={{ fontSize: 50 }} className={styles.icon} />
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.line}></div>
      <div className={styles.content}>{children}</div>
    </BaseCard>
  );
};
