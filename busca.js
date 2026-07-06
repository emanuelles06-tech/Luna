// busca.js
// Filtra os produtos visíveis com base no texto digitado (ou vindo da home.html via ?busca=)

function removerAcentos(texto) {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function filtrarProdutos(termo) {
    const termoNormalizado = removerAcentos(termo.trim().toLowerCase());
    const categorias = document.querySelectorAll('.categoria-produtos');
    const mensagemSemResultado = document.getElementById('mensagem-sem-resultado');
    let algumProdutoEncontrado = false;

    categorias.forEach((categoria) => {
        const produtos = categoria.querySelectorAll('.product');
        let categoriaTemProdutoVisivel = false;

        produtos.forEach((produto) => {
            const nomeProduto = produto.querySelector('h3').textContent;
            const nomeNormalizado = removerAcentos(nomeProduto.toLowerCase());

            const corresponde = termoNormalizado === '' || nomeNormalizado.includes(termoNormalizado);

            produto.style.display = corresponde ? '' : 'none';

            if (corresponde) {
                categoriaTemProdutoVisivel = true;
                algumProdutoEncontrado = true;
            }
        });

        // Esconde a categoria inteira se nenhum produto dela corresponder à busca
        categoria.style.display = categoriaTemProdutoVisivel ? '' : 'none';
    });

    mensagemSemResultado.style.display = algumProdutoEncontrado ? 'none' : 'block';
}

document.addEventListener('DOMContentLoaded', () => {
    const campoBusca = document.getElementById('campo-busca-produtos');

    // Se veio da home.html com ?busca=termo, já aplica o filtro e preenche o campo
    const parametros = new URLSearchParams(window.location.search);
    const termoDaUrl = parametros.get('busca');

    if (termoDaUrl) {
        campoBusca.value = termoDaUrl;
        filtrarProdutos(termoDaUrl);
    }

    // Filtro em tempo real enquanto o usuário digita
    campoBusca.addEventListener('input', () => {
        filtrarProdutos(campoBusca.value);
    });
});