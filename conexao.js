const form = document.getElementById("cadastroForm");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const numero = document.getElementById("numero").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value.trim();

        if (!nome || !numero || !email || !senha) {
            alert("Preencha todos os campos antes de cadastrar.");
            return;
        }

        try {
            const baseUrl = window.location.protocol === "file:" ? "http://localhost:3000" : window.location.origin;
            const response = await fetch(`${baseUrl}/cadastrar`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ nome, numero, email, senha })
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.mensagem || "Erro ao cadastrar");
            }

            alert(data.mensagem || "Cadastro realizado com sucesso.");
            window.location.href = "login.html";
        } catch (error) {
            console.error("Erro ao cadastrar:", error);
            alert("Não foi possível cadastrar. Verifique o console e tente novamente.");
        }
    });
}
