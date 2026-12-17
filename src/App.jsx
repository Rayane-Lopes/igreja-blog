
import React from "react";
import Header from "./components/Header";
import Home from "./pages/home";
import QuemSomos from "./pages/quemsomos";
import Programacao from "./pages/programacao";
import Registros from "./pages/registros";
import Contato from "./pages/contato";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <div id="inicio">
        <Home />
      </div>

      <div id="sobre">
        <QuemSomos />
      </div>

      <div id="programacao">
        <Programacao />
      </div>

      <div id="cultos">
        <Registros />
      </div>

      <div id="contato">
        <Contato />
      </div>

      <Footer />
    </>
  );
}

export default App;


