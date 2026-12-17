
import React from "react";
import Card from "../components/cards";
import "./programacao.css";

function Programacao() {
  return (
    <main className="programacao">
      <section className="programacao-banner">
        <h1>Programação da Igreja</h1>
        <p>Participe dos nossos momentos de fé e comunhão.</p>
      </section>

      <section className="programacao-conteudo">
        <h2>Nossos encontros</h2>

        <div className="programacao-cards">
          <Card
            categoria="Culto"
            titulo="Culto de domingo"
            descricao="De manhã às 9h e às 18h."
          />

          <Card
            categoria="Oração"
            titulo="Reunião de oração"
            descricao="Terça-feira às 20h."
          />

          <Card
            categoria="Estudo bíblico"
            titulo="Estudo da Palavra"
            descricao="Quarta-feira às 19h."
          />
        </div>
      </section>

      <section className="avisos">
        <h2>Quadro de avisos</h2>
        <p>Em breve, confira aqui os próximos eventos e comunicados da igreja.</p>
      </section>
    </main>
  );
}

export default Programacao;
