const express = require("express");
const cors = require("cors");
const path = require("path");
const conexao = require("./db");
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post("/cadastrar", (req, res) => {
    const { nome, numero, email, senha } = req.body;
    const sql = "INSERT INTO cadastro (nome, numero, email, senha) VALUES (?, ?, ?, ?)";
    conexao.query(sql, [nome, numero, email, senha], (erro) => {
        if (erro) {
            console.log(erro);
            return res.status(500).json({
                mensagem: "Erro ao salvar"
            });
        }
        res.json({
            mensagem: "Usuário salvo com sucesso"
        });
    });
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "cadastro.html"));
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});