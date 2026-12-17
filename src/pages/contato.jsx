
import React, { useState } from "react";
import "./contato.css";

function Contato() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [aviso, setAviso] = useState("");
  const [sucesso, setSucesso] = useState(false);

  function enviarFormulario(event) {
    event.preventDefault();

    if (!nome.trim() || !email.trim() || !mensagem.trim()) {
      setAviso("Preencha todos os campos!");
      setSucesso(false);
      return;
    }

    setAviso("Mensagem enviada com sucesso!");
    setSucesso(true);

    setNome("");
    setEmail("");
    setMensagem("");
  }

  return (
    <main className="contato">
      <section className="contato-banner">
        <h1>Entre em Contato</h1>
        <p>Será um prazer receber sua mensagem!</p>
      </section>

      <section className="contato-conteudo">
        <h2>Envie sua mensagem</h2>

        <form onSubmit={enviarFormulario}>
          <label>Nome</label>
          <input
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            placeholder="Digite seu nome"
          />

          <label>E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Digite seu e-mail"
          />

          <label>Mensagem</label>
          <textarea
            value={mensagem}
            onChange={(event) => setMensagem(event.target.value)}
            placeholder="Escreva sua mensagem"
            rows="5"
          />

          <button type="submit">Enviar mensagem</button>

          {aviso && (
            <p className={sucesso ? "mensagem-sucesso" : "mensagem-erro"}>
              {aviso}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Contato;
