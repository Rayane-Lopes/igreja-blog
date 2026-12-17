
import React from "react";
import "./Header.css";
import logo from "../assets/logo-igreja.png";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <div className="logo-area">
          <img
            src={logo}
            alt="Logo da Primeira Igreja Batista em Jardim Gláucia"
            className="logo"
          />

          <div className="church-name">
            <h1>Primeira Igreja Batista</h1>
            <p>em Jardim Gláucia</p>
          </div>
        </div>

        <nav className="navigation">
          <a href="#inicio">Início</a>
          <a href="#sobre">Quem somos</a>
          <a href="#programacao">Programação</a>
          <a href="#cultos">Registro dos cultos</a>
          <a href="#contato">Contato</a>
        </nav>

      </div>
    </header>
  );
}

export default Header;
 