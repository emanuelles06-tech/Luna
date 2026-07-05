const express = require("express");
const db = require("./db");
const cors = require("cors");





const app = express();

app.use(express.json());

app.use(cors());

// Cadastro de produtos
app.post("/produtos", (req, res) => {

    const { nome, preco, descricao, categoria, imagem } = req.body;

    const sql = `
        INSERT INTO produtos (nome, preco, descricao, categoria, imagem)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [nome, preco, descricao, categoria, imagem],
        (erro, resultado) => {

            if (erro) {
                console.log(erro);
                return res.status(500).json({
                    mensagem: "Erro ao cadastrar produto."
                });
            }

            res.json({
                mensagem: "Produto cadastrado com sucesso!"
            });
        }
    );
});

// Inicia o servidor
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});