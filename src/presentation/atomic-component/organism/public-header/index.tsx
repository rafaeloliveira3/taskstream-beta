import Logo from "@/assets/logo.png";
import type { FC } from "react";
import { useLocation } from "react-router-dom";
import { Button, LinkText } from "../../atom";
import styles from "./styles.module.css";

export const PublicHeader: FC = () => {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div>
        <img src={Logo} alt="" />
      </div>
      <div>
        <ul className={styles.buttonsContainer}>
          <li>
            <LinkText
              text="Home"
              isActive={location.pathname === "/"}
              redirect="/"
            />
          </li>
          <li>
            <LinkText
              text="Criar novo Quadro"
              isActive={location.pathname === "/new"}
              redirect="/new"
            />
          </li>
          <li>
            <LinkText
              text="Sobre Nós"
              isActive={location.pathname === "/about"}
              redirect="/about"
            />
          </li>
        </ul>
      </div>
      <div className={styles.buttonsContainer}>
        <Button text="Fazer Login" onClick={() => {}} />
      </div>
    </header>
  );
};
