app.post("/produtos", (req, res) => {

    const { nome, preco, descricao, imagem } = req.body;

    const sql =
        "INSERT INTO usuarios(nome, preco, descricao, categoria, imagem) VALUES (?, ?)";

    db.query(sql, [nome, preco, descricao, imagem], (erro, resultado) => {

        if (erro)
            return res.status(500).json(erro);

        res.json({
            mensagem: "Produto cadastrado!",
            id: resultado.insertId
        });

    });

});