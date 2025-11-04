import { useState } from "react";
import "./App.css";
import Form from "./components/Form";
import List from "./components/List";

export default function App() {
  const [produtos, setProdutos] = useState([]);

  const adicionarProduto = (novoProduto) => {
    setProdutos([...produtos, novoProduto]);
  };

  const removerProduto = (index) => {
    setProdutos(produtos.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <h1>Catálogo de Produtos</h1>
      <Form onAdicionar={adicionarProduto} />
      <List produtos={produtos} onRemover={removerProduto} />
    </div>
  );
}
