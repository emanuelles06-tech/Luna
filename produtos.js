// Adiciona um produto ao carrinho
function adicionarCarrinho(nome, preco) {

    // Recupera o carrinho do navegador
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Procura se o produto já existe
    let produto = carrinho.find(item => item.nome === nome);

    if (produto) {
        produto.quantidade += 1;
    } else {
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }

    // Salva o carrinho
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    // Vai para a página do carrinho
    window.location.href = "carrinho.html";
}