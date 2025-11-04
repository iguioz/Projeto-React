import { useState } from "react";
import "./Form.css";

export default function Form({ onAdicionar }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome || !preco || !categoria) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoProduto = {
      nome,
      preco: parseFloat(preco),
      categoria,
    };

    onAdicionar(novoProduto);
    setNome("");
    setPreco("");
    setCategoria("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome do produto"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />
      <input
        type="text"
        placeholder="Categoria"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
