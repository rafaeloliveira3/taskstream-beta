import Logo from "@/assets/logo.png";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import type { FC } from "react";
import { IconButton, LinkTextIcon } from "../../atom";
import styles from "./styles.module.css";

export const Header: FC = () => {
  return (
    <header className={styles.header}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src={Logo} alt="" />
        <LinkTextIcon text="Voltar" Icon={ExitToAppIcon} redirect="/" />
      </div>
      <div className={styles.buttonsContainer}>
        <IconButton Icon={WbSunnyOutlinedIcon} />
        <IconButton Icon={SettingsOutlinedIcon} />
      </div>
    </header>
  );
};
