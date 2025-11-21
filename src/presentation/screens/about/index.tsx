import TrackChanges from "@mui/icons-material/TrackChanges";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import VisibilityIcon from "@mui/icons-material/Visibility";
import type { FC } from "react";
import first from "../../../assets/image 1.png";
import second from "../../../assets/image 2.png";
import { Button } from "../../atomic-component/atom";
import { BaseCard } from "../../atomic-component/molecules";
import { InfoCard } from "../../atomic-component/organism";
import { PublicTemplate } from "../../atomic-component/template";
export const About: FC = () => {
  return (
    <PublicTemplate>
      <div
        style={{
          margin: "50px 0",
          gap: "60px",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            justifyContent: "center",
          }}
        >
          <h2>Sobre o TaskStream</h2>
          <span>
            Transforme suas tarefas em conquistas, organize, priorize e realize
            com fluxo.
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: "80%",
              gap: "50px",
            }}
          >
            <div>
              <BaseCard>
                <div
                  style={{
                    display: "flex",
                    textAlign: "justify",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >
                  <p style={{ maxWidth: "60%" }}>
                    Somos uma plataforma de organização e gestão de tarefas que
                    une simplicidade, acessibilidade e inovação para tornar a
                    produtividade descomplicada. Nosso foco é oferecer uma
                    experiência intuitiva, permitindo que pessoas e equipes
                    planejem, acompanhem e concluam suas atividades de forma
                    prática, eficiente e colaborativa, sempre valorizando o que
                    realmente importa: alcançar objetivos com clareza e
                    confiança.
                  </p>
                  <div style={{ display: "flex", gap: "40px" }}>
                    <img src={first} alt="" />
                    <img src={second} alt="" />
                  </div>
                </div>
              </BaseCard>
            </div>
            <div
              style={{
                display: "flex",
                gap: "30px",

                justifyContent: "space-between",
              }}
            >
              <InfoCard title="Missão" Icon={TrackChanges}>
                <div>
                  <p>
                    Oferecer uma ferramenta simples e acessível para organização
                    e gestão de tarefas, permitindo a produtividade sem
                    complicações​
                  </p>
                </div>
              </InfoCard>
              <InfoCard title="Visão" Icon={VisibilityIcon}>
                <div>
                  <p>
                    Oferecer uma ferramenta simples e acessível para organização
                    e gestão de tarefas, permitindo a produtividade sem
                    complicações​
                  </p>
                </div>
              </InfoCard>
              <InfoCard title="Valores" Icon={TrendingUpIcon}>
                <ul style={{ textAlign: "left" }}>
                  <li>Acessibilidade – Para todos.</li>
                  <li>Simplicidade – Sem complicações.</li>
                  <li>Facilidade – Rápido e prático.</li>
                </ul>
              </InfoCard>
            </div>
            <div style={{ display: "flex", gap: "30px" }}>
              <BaseCard>
                <h3>Facilite a organização da sua equipe</h3>
                <p>
                  Crie uma conta agora para gerênciar equipes, tarefas e
                  quadros!
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <div style={{ width: "40%" }}>
                    <Button
                      variant="outlined"
                      text="Criar Conta"
                      onClick={() => {}}
                    />
                  </div>
                  <div style={{ width: "40%" }}>
                    <Button text="Fazer Login" onClick={() => {}} />
                  </div>
                </div>
              </BaseCard>
              <BaseCard>
                <h3>Sem cadastro, sem problemas!</h3>
                <p>
                  Crie seu quadro agora com um link único e começe a organizar
                  seu projeto!
                </p>
                <div style={{ width: "100%" }}>
                  <Button text="Ir para o Aplicativo" onClick={() => {}} />
                </div>
              </BaseCard>
            </div>
          </div>
        </div>
      </div>
    </PublicTemplate>
  );
};
