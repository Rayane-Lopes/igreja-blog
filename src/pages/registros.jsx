
import React from "react";
import "./registros.css";

function Registros() {
  return (
    <main className="registros">
      <section className="registros-banner">
        <h1>Registro dos Cultos</h1>
        <p>Momentos especiais da nossa comunidade.</p>
      </section>

      <section className="registros-conteudo">
        <h2>Nossos momentos</h2>

        <div className="galeria">
          <div className="galeria-item">
            <div className="foto-placeholder">Foto 1</div>
            <h3>Culto de Celebração</h3>
            <p>Um momento de louvor e adoração.</p>
          </div>

          <div className="galeria-item">
            <div className="foto-placeholder">Foto 2</div>
            <h3>Comunhão</h3>
            <p>Momentos de união entre os irmãos.</p>
          </div>

          <div className="galeria-item">
            <div className="foto-placeholder">Foto 3</div>
            <h3>Encontro Especial</h3>
            <p>Registros das atividades da igreja.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Registros;
