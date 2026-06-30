app.delete("/produtos/:id", (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM produtos WHERE id = ?",
        [id],
        (erro) => {

            if (erro)
                return res.status(500).json(erro);

            res.json({
                mensagem: "Produto removido!"
            });

        }
    );

});