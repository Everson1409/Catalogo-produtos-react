import { useState } from "react";


function ProdutoForm({adicionarProduto}){
    const [nome , setNome] = useState("");
    const [preco , setPreco] = useState("");
    const [descricao , setDescricao] = useState("");

    function handleSubmit(e){

        e.preventDefault();

           if(!nome || !preco || !descricao){
        alert("Por favor, preencha todos os campos!");
        return;
    }

        const  novoProduto = {
            id: Date.now(),
            nome,
            preco,
            descricao,
            imagem: "https://placehold.co/600x400"
        };
        adicionarProduto(novoProduto);

        setNome("");
        setPreco("");
        setDescricao("");
    }

    return(
    <form onSubmit={handleSubmit}>

        <input type="text" 
        placeholder="Nome do Produto" 
        value={nome} 
        onChange={(e) => setNome(e.target.value)}
         />

         <input type="text"
         placeholder="Preço"
         value={preco}
         onChange={(e) => setPreco(e.target.value)}
          />

       <textarea 
       placeholder="Descrição"
       value={descricao}
       onChange={(e) => setDescricao(e.target.value)}
       />

       <button type="submit">Adicionar Produto</button>

    </form>
    )
}

export default ProdutoForm;
    
