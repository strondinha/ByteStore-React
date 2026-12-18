function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape-conteudo">
        <div>
          <a className="marca marca-rodape" href="#">
            <span className="marca-icone">B</span>
            <span>byte<span className="marca-destaque">store</span></span>
          </a>
          <p>Projeto acadêmico de Programação para Internet II.</p>
        </div>

        <div className="integrantes">
          <span className="detalhe-legenda">DESENVOLVIDO POR</span>
          <p>Caio Vieira Vila Nova</p>
          <p>Rafaell Henrique Nogueira Vogado</p>
        </div>
      </div>

      <div className="rodape-final">
        <span>© 2026 ByteStore. Projeto demonstrativo.</span>
        <span>React + Vite</span>
      </div>
    </footer>
  );
}

export default Rodape;
