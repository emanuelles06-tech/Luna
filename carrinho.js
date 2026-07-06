// Recupera os produtos salvos
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const listaCarrinho = document.getElementById("listaCarrinho");
const total = document.getElementById("total");

let valorTotal = 0;

// Verifica se o carrinho está vazio
if (carrinho.length === 0) {

    listaCarrinho.innerHTML = `
        <p>Seu carrinho está vazio.</p>
    `;

    total.innerHTML = "Total: R$ 0,00";

} else {

    carrinho.forEach(produto => {

        valorTotal += produto.preco * produto.quantidade;

        listaCarrinho.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${produto.nome}</h3>
                    <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
                    <p>Quantidade: ${produto.quantidade}</p>
                </div>
            </div>
        `;
    });

    total.innerHTML = `
        <strong>Total: R$ ${valorTotal.toFixed(2)}</strong>
    `;
}

// Limpar carrinho
function limparCarrinho() {
    localStorage.removeItem("carrinho");
    location.reload();
}