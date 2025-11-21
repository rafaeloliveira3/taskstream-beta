import homeImg from "@/assets/home.png";
import BoltIcon from "@mui/icons-material/Bolt";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import StarIcon from "@mui/icons-material/Star";
import type { FC } from "react";
import { Button } from "../../atomic-component/atom";
import { BaseCard } from "../../atomic-component/molecules";
import { InfoCard } from "../../atomic-component/organism";
import { PublicTemplate } from "../../atomic-component/template";

export const Home: FC = () => {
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
          <h2>Seja bem vindo ao TaskStream!</h2>
          <span>
            Transforme suas tarefas em conquistas, organize, priorize e realize
            com fluxo.
          </span>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "50%",
            }}
          >
            <div style={{ width: "40%" }}>
              <Button
                variant="outlined"
                text="Criar novo Quadro"
                onClick={() => {}}
              />
            </div>
            <div style={{ width: "40%" }}>
              <Button text="Criar Conta" onClick={() => {}} />
            </div>
          </div>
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
            <div
              style={{
                display: "flex",
                gap: "30px",

                justifyContent: "space-between",
              }}
            >
              <InfoCard title="Simples e Intuitivo" Icon={StarIcon}>
                <div>
                  <p>
                    Organize suas atividades de maneira rápida e prática com uma
                    interface pensada para facilitar o seu dia a dia. Nada de
                    complexidade — apenas o essencial para você produzir mais.
                  </p>
                </div>
              </InfoCard>
              <InfoCard title="Colaboração Fácil" Icon={PeopleAltIcon}>
                <div>
                  <p>
                    Trabalhe em equipe de forma fluida: compartilhe quadros,
                    acompanhe tarefas e mantenha todos alinhados em um só lugar.
                    Comunicação simples, resultados melhores.
                  </p>
                </div>
              </InfoCard>
              <InfoCard title="Rápido e Acessível" Icon={BoltIcon}>
                <div>
                  <p>
                    Acesse seus quadros de qualquer dispositivo, sem burocracia
                    e sem precisar criar conta. Tudo sempre disponível, leve e
                    pronto para ser usado no momento que você precisar.
                  </p>
                </div>
              </InfoCard>
            </div>
            <div
              style={{
                display: "flex",
                gap: "30px",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <img src={homeImg} alt="" />
              <div>
                <BaseCard>
                  <h3>Quadros prontos em Instantes!</h3>
                  <p>Está esperando o que para aumentar a sua produtividade?</p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <Button
                      variant="outlined"
                      text="Experimente Agora"
                      onClick={() => {}}
                    />
                  </div>
                </BaseCard>
              </div>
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
