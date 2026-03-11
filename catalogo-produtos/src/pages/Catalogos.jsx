import { useEffect, useState } from "react";
import ProdutoCard from "../componentes/ProdutoCard";
import ProdutoForm from "../componentes/ProdutoForm";
import notebook from "../assets/Notebook.jpg"
import mouse from "../assets/Mause.png"
import teclado from "../assets/Teclado gamer.jpg"




function Catalogo(){

    const [produtos , setProdutos] = useState([])
    const [carregando, setCarregando] = useState(true);

    
function adicionarProduto(produto) {
  setProdutos([...produtos, produto]);
} 

    useEffect(() => {
        setTimeout(() => {

            setProdutos([{
                id:1,
                nome:"Notebook Asus Vivobook",
                preco: "2500",
                descricao: "Seja para trabalho ou lazer, o asus vivobook 15 é, um notebook que oferece desempenho, praticidade e ótimos visuais.",
                imagem: notebook
            },
            {
                id:2,
                nome:"Mouse Gamer",
                preco: "50",
                descricao: "Mouse gamer com sensor de alta precisão, iluminação RGB e design ergonômico para longas sessões de jogo.",
                imagem: mouse
            },
            {
                id:3,
                nome:"Teclado Gamer RGB",
                preco: "150",
                descricao: "Teclado gamer com iluminação RGB, teclas rápidas e design resistente.Ideal para jogadores que buscam desempenho, conforto e estilo no setup.",
                imagem: teclado
            }
            ]);

            setCarregando(false);

            console.log("Produtos carregados!")

        },2000);
    },[]);
    if(carregando){
        return <h2>Carregando produtos...</h2>
    }
    return(
        <div className="produtos-container">
            <h1>Catálogo de Produtos</h1>

            <div>
            {produtos.map((produto) =>(
             <ProdutoCard 
             key={produto.id}
             nome={produto.nome}
             preco={produto.preco}
             descricao={produto.descricao}
             imagem={produto.imagem}
             />
            ))}

            <ProdutoForm adicionarProduto={adicionarProduto}/>
            </div>
        </div>
    )  
}

export default Catalogo;