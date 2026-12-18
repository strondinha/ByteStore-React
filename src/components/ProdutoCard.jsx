function ProdutoCard({
  nome,
  descricao,
  categoria,
  preco,
  quantidade,
  simbolo,
  destaque
}) {
  const possuiEstoque = quantidade > 0;

  return (
    <article className="produto-card">
      <div className={`produto-visual ${destaque}`}>
        <span className="produto-simbolo" aria-hidden="true">{simbolo}</span>
        <span className="produto-categoria">{categoria}</span>
      </div>

      <div className="produto-informacoes">
        <h3>{nome}</h3>
        <p className="produto-descricao">{descricao}</p>

        <div className="produto-detalhes">
          <div>
            <span className="detalhe-legenda">PREÇO</span>
            <strong className="produto-preco">{preco}</strong>
          </div>
          <div className="estoque">
            <span className="detalhe-legenda">ESTOQUE</span>
            <span className={possuiEstoque ? "estoque-disponivel" : "estoque-esgotado"}>
              <span className="estoque-ponto" />
              {possuiEstoque ? `${quantidade} unidades` : "Indisponível"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProdutoCard;
