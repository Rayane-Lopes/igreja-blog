
import React from "react";
import "./quemsomos.css";

function QuemSomos() {
  return (
    <main className="quem-somos">
      <section className="quem-somos-banner">
        <h1>Quem Somos</h1>
        <p>Conheça um pouco da nossa igreja</p>
      </section>

      <section className="quem-somos-conteudo">
        <h2>Nossa História</h2>
        <p>
          A Primeira Igreja Batista em Jardim Gláucia é uma comunidade
          cristã dedicada à fé em Jesus Cristo, à comunhão e ao
          ensinamento da Palavra de Deus.
        </p>

        <h2>Nossa Missão</h2>
        <p>
          Compartilhar o amor de Deus, anunciar o Evangelho e acolher
          pessoas por meio da fé, do cuidado e da comunhão.
        </p>

        <h2>Nossos Valores</h2>
        <p>
          Fé, amor ao próximo, união, respeito, oração e compromisso
          com a Palavra de Deus.
        </p>
      </section>
    </main>
  );
}

export default QuemSomos;
