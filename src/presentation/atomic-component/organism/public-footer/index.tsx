import Logo from "@/assets/logo.png";
import type { FC } from "react";
import styles from "./styles.module.css";
export const PublicFooter: FC = () => {
  return (
    <footer className={styles.footer}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "25%",
        }}
      >
        <div>
          <img src={Logo} alt="" />
        </div>
        <p>
          Transforme suas tarefas em conquistas, organize, priorize e realize
          com fluxo.
        </p>
        <p>Copyright © TaskStream 2025</p>
      </div>
      <div style={{ display: "flex", gap: "60px" }}>
        <div>
          <h3>Links Rápidos</h3>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            <li>Home</li>
            <li>Criar Novo Quadro</li>
            <li>Sobre Nós</li>
          </ul>
        </div>
        <div>
          <h3>Privacidade</h3>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            <li>Políticas de Privacidade</li>
            <li>Políticas de Cookies</li>
          </ul>
        </div>
        <div>
          <h3>Suporte</h3>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            <li>Ajuda</li>
            <li>Contato</li>
            <li>Fórum</li>
          </ul>
        </div>
        <div>
          <h3>Contato</h3>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            <li>contato@taskstream.com.br</li>
            <li>(11) 99999-9999</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
