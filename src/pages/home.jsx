
import React from "react";
import Card from "../components/cards";
import "./home.css";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span>PRIMEIRA IGREJA BATISTA</span>

          <h2>
            Um lugar de fé,<br />
            amor e comunhão.
          </h2>

          <p>
            Seja bem-vindo à Primeira Igreja Batista
            em Jardim Gláucia.
          </p>

          <a href="#sobre" className="hero-button">
            Conheça nossa igreja
          </a>
        </div>
      </section>

      <section className="versiculo">
        <h2>Palavra de Deus</h2>

        <p>
          "O Senhor é o meu pastor; nada me faltará."
        </p>

        <span>Salmos 23:1</span>
      </section>

      <section id="sobre" className="sobre">
        <h2>Bem-vindo à nossa igreja!</h2>

        <p>
          Somos a Primeira Igreja Batista em Jardim
          Gláucia. Este espaço foi criado para compartilhar
          nossa programação, avisos, registros dos cultos
          e informações sobre nossa comunidade.
        </p>
      </section>

      <section id="programacao" className="destaques">
        <h2>Fique por dentro</h2>

        <div className="cards-container">
          <Card
            categoria="Programação"
            titulo="Nossos cultos"
            descricao="Confira os dias e horários de nossas reuniões."
          />

          <Card
            categoria="Avisos"
            titulo="Quadro de avisos"
            descricao="Acompanhe os comunicados e eventos da igreja."
          />

          <Card
            categoria="Comunidade"
            titulo="Registros dos cultos"
            descricao="Veja os registros de nossos encontros e celebrações."
          />
        </div>
      </section>
    </main>
  );
}

export default Home;
