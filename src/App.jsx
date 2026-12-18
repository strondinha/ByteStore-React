import Cabecalho from "./components/Cabecalho";
import ProdutoCard from "./components/ProdutoCard";
import Rodape from "./components/Rodape";
import produtos from "./dados/produtos";
import "./App.css";

function App() {
  return (
    <div className="pagina">
      <Cabecalho />

      <main className="conteudo">
        <section className="apresentacao" aria-labelledby="titulo-catalogo">
          <div>
            <span className="sobretitulo">CATÁLOGO DE TECNOLOGIA</span>
            <h2 id="titulo-catalogo">Tecnologia que acompanha você.</h2>
            <p>
              Confira nossa seleção de equipamentos e acessórios para estudar,
              trabalhar e aproveitar o melhor da tecnologia.
            </p>
          </div>

          <div className="resumo-catalogo" aria-label="Resumo do catálogo">
            <span className="resumo-numero">{produtos.length}</span>
            <span className="resumo-legenda">produtos<br />em destaque</span>
          </div>
        </section>

        <section className="secao-produtos" aria-labelledby="titulo-produtos">
          <div className="secao-cabecalho">
            <div>
              <span className="sobretitulo">SELEÇÃO BYTE STORE</span>
              <h2 id="titulo-produtos">Produtos em destaque</h2>
            </div>
            <span className="contador-produtos">{produtos.length} itens</span>
          </div>

          <div className="grade-produtos">
            {produtos.map((produto) => (
              <ProdutoCard
                key={produto.id}
                nome={produto.nome}
                descricao={produto.descricao}
                categoria={produto.categoria}
                preco={produto.preco}
                quantidade={produto.quantidade}
                simbolo={produto.simbolo}
                destaque={produto.destaque}
              />
            ))}
          </div>
        </section>
      </main>

      <Rodape />
    </div>
  );
}

export default App;
