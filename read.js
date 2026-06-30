app.get("/produtos", (req, res) => {

    db.query("SELECT * FROM produtos", (erro, resultado) => {

        if (erro)
            return res.status(500).json(erro);

        res.json(resultado);

    });

});