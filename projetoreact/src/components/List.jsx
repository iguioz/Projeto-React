import "./List.css";

export default function List({ produtos, onRemover }) {
  return (
    <div className="list">
      {produtos.length === 0 ? (
        <p>Nenhum produto adicionado ainda.</p>
      ) : (
        produtos.map((produto, index) => (
          <div key={index} className="item">
            <div>
              <strong>{produto.nome}</strong> <br />
              Preço: R$ {produto.preco.toFixed(2)} <br />
              Categoria: {produto.categoria}
            </div>
            <button onClick={() => onRemover(index)}>Remover</button>
          </div>
        ))
      )}
    </div>
  );
}
