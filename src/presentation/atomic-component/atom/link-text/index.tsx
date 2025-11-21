import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

type LinkTextProps = {
  redirect: string;
  text: string;
  isActive?: boolean;
};

export const LinkText: FC<LinkTextProps> = ({
  redirect,
  text,
  isActive = false,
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
      {text}
    </button>
  );
};
