
function ProdutoCard ({nome , preco, descricao, imagem}) {
    return(
    <div className="card">
        <img src={imagem} alt= {nome} width= "100%" />

        <h3>{nome}</h3>

        <p>{descricao}</p>

        <strong>R${preco}</strong>

    </div>
    )
}

export default ProdutoCard