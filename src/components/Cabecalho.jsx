function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-conteudo">
        <a className="marca" href="#" aria-label="ByteStore - início">
          <span className="marca-icone">B</span>
          <span>byte<span className="marca-destaque">store</span></span>
        </a>

        <div className="cabecalho-descricao">
          <span className="status-loja">
            <span className="status-ponto" />
            CATÁLOGO DEMONSTRATIVO
          </span>
          <h1>ByteStore</h1>
          <p>Sua loja de tecnologia e informática.</p>
        </div>

        <div className="cabecalho-selo">
          <span className="selo-icone">✦</span>
          <span>TECNOLOGIA<br />PARA O SEU DIA</span>
        </div>
      </div>
    </header>
  );
}

export default Cabecalho;
