import type { SvgIconProps } from "@mui/material/SvgIcon";
import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

type LinkTextProps = {
  redirect: string;
  text: string;
  isActive?: boolean;
  Icon: React.ComponentType<SvgIconProps>;
};

export const LinkTextIcon: FC<LinkTextProps> = ({
  redirect,
  text,
  isActive = false,
  Icon,
}) => {
  const navigate = useNavigate();
  const handleRedirect = () => {
    navigate(redirect);
  };

  return (
    <button
      className={`${styles.button} ${isActive ? styles.active : ""}`}
      onClick={handleRedirect}
    >
      <Icon sx={{ fontSize: 20 }} className={styles.icon} />
      {text}
    </button>
  );
};
