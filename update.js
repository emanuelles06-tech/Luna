app.put("/produtos/:id", (req, res) => {

    const { nome, preco, descricao, categoria, imagem } = req.body;

    const { id } = req.params;

    const sql =
        "UPDATE usuarios SET nome = ?, preco = ?, descricao = ?, categoria = ?, imagem = ? WHERE id = ?";

    db.query(sql, [nome, preco, descricao, categoria, imagem, id], (erro) => {

        if (erro)
            return res.status(500).json(erro);

        res.json({
            mensagem: "produtos atualizado!"
        });

    });

});