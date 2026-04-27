const express = require("express")
const app = express()
const bodyparser = require("body-parser")
const banco = require("./banco.js")
const cors = require('cors')
app.use(cors())

app.use("/", bodyparser.json())

function isNumber(value) {
    return typeof value === 'number'
}
function isString(value) {
    return typeof value === 'string'
}

//rodada
app.get("/rodada", async (req, res) => {
    let rodadas = await banco.buscaRodadas()

    if (rodadas.length === 0) {
        return res.status(404).json({ msg: "Sem rodadas retornáveis" })
    }

    let precisaAtualizar = false
    for (let i = 0; i < rodadas.length; i++) {
        if (rodadas[i].dat === null) {
            precisaAtualizar = true
        }
    }

    if (precisaAtualizar == true) {
        await banco.atualizarDatasRodadas()
        rodadas = await banco.buscaRodadas()
    }

    return res.status(200).json(rodadas)
})

app.put("/rodada", async (req, res) => {
    const rodada = await banco.atualizarDatasRodadas()
    if (rodada != 0) {
        return res.status(200).json({ msg: "Rodadas atualizadas com sucesso" })
    } else {
        return res.status(404).json({ msg: "ERRO: Rodadas não encontradas" })
    }
})

app.get("/tabuleiro/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10)
    const rodada = await banco.buscaRodadasId(id)
    if (!rodada.rodada) {
        return res.status(404).json({ msg: "Rodada não encontrada" })
    }
    return res.status(200).json(rodada)
});

//historico 
app.post("/historico", async (req, res) => {
    if (isNumber(req.body.usuario_id) == true && isNumber(req.body.rodada_id) == true && Number.isInteger(req.body.vida) == true && Number.isInteger(req.body.tentativas) == true && isString(req.body.status) == true
        && Number.isInteger(req.body.tempo1) == true && isString(req.body.tempo1) != true && Number.isInteger(req.body.tempo2) == true && isString(req.body.tempo2) != true && Number.isInteger(req.body.tempo3) == true && isString(req.body.tempo3) != true) {
        const user = await banco.buscaUsuarioPorId(req.body.usuario_id)
        if (!user || user.length === 0) {
            return res.status(404).json({ msg: "Usuario não encontrado" })
        }

        const rodada = await banco.buscaRodadas(req.body.rodada_id)
        if (!rodada || rodada.length === 0) {
            return res.status(404).json({ msg: "Rodada não encontrada" })
        }

        let dados = {
            "vida": req.body.vida,
            "tent": req.body.tentativas,
            "stat": req.body.status,
            "temp1": req.body.tempo1,
            "temp2": req.body.tempo2,
            "temp3": req.body.tempo3,
            "usuario_id": req.body.usuario_id,
            "rodada_id": req.body.rodada_id
        }
        await banco.adicionaHistorico(dados)

        return res.status(200).json({ msg: `Historico adicionado com sucesso` })
    } else {
        return res.status(400).json({ msg: "Os IDs devem ser números válidos" })
    }
})

app.put("/historico", async (req, res) => {
    if (isNumber(req.body.usuario_id) == true && isNumber(req.body.rodada_id) == true && Number.isInteger(req.body.vida) == true && Number.isInteger(req.body.tentativas) == true && isString(req.body.status) == true
        && Number.isInteger(req.body.tempo1) != true && isString(req.body.tempo1) != true && Number.isInteger(req.body.tempo2) != true && isString(req.body.tempo2) != true && Number.isInteger(req.body.tempo3) != true && isString(req.body.tempo3) != true) {
        const user = await banco.buscaUsuarioPorId(req.body.usuario_id)
        if (!user || user.length === 0) {
            return res.status(404).json({ msg: "Usuario não encontrado" })
        }

        const rodada = await banco.buscaRodadas(req.body.rodada_id)
        if (!rodada || rodada.length === 0) {
            return res.status(404).json({ msg: "Rodada não encontrada" })
        }
        let dados = {
            "vida": req.body.vida,
            "tent": req.body.tentativas,
            "stat": req.body.status,
            "temp1": req.body.tempo1,
            "temp2": req.body.tempo2,
            "temp3": req.body.tempo3,
            "usuario_id": req.body.usuario_id,
            "rodada_id": req.body.rodada_id
        }
        await banco.editaHistorico(dados)

        return res.status(200).json({ msg: `Historico editado com sucesso` })
    } else {
        return res.status(400).json({ msg: "Os IDs devem ser números válidos" })
    }
});

app.get("/historico", async (req, res) => {
    if (isNumber(req.body.usuario_id) == true && isNumber(req.body.rodada_id) == true) {
        const user = await banco.buscaUsuarioPorId(req.body.usuario_id)
        if (!user || user.length === 0) {
            return res.status(404).json({ msg: "Usuario não encontrado" })
        }

        const rodada = await banco.buscaRodadas(req.body.rodada_id)
        if (!rodada || rodada.length === 0) {
            return res.status(404).json({ msg: "Rodada não encontrada" })
        }

        let dados = {
            "usuario_id": req.body.usuario_id,
            "rodada_id": req.body.rodada_id
        }

        const hist = await banco.buscaHistorico(dados)
        if (hist.length === 0) {
            return res.status(404).json({ msg: "Historico não encontrado" })
        }
        return res.status(200).json(hist)
    }
})

app.get('/historicos/:usuarioId', async (req, res) => {
    const usuarioId = Number(req.params.usuarioId)

    if (!isNumber(usuarioId)) {
        return res.status(400).json({ msg: "ID inválido" })
    }

    const historico = await banco.buscaHistoricoU(usuarioId)

    if (!historico || historico.length === 0) {
        return res.status(200).json([])
    }

    return res.status(200).json(historico)
})

app.delete('/historicos/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10)
        const resposta = await banco.excluiHistorico(id)
        return res.status(200).json(resposta)
    } catch (err) {
        return res.status(500).json({ erro: 'Erro ao excluir historico' })
    }
})


//usuário 
app.post('/usuarios', async (req, res) => {
    if (isString(req.body.email) && isString(req.body.nome) && isString(req.body.senha)) {
        if (req.body.senha.length < 6) {
            return res.status(400).json({ erro: "A senha deve ter no mínimo 6 caracteres" })
        }

        try {
            let dados = {
                "email": req.body.email,
                "nome": req.body.nome,
                "senha": req.body.senha
            };

            await banco.adicionaUsuario(dados)
            return res.status(201).json({ msg: "Usuário adicionado com sucesso!!" })

        } catch (err) {
            if (err.code === 'EMAIL_DUPLICADO') {
                return res.status(400).json({ erro: "Este email já está em uso" })
            }
            if (err.code === 'NOME_DUPLICADO') {
                return res.status(400).json({ erro: "Este nome já está em uso" })
            }
            if (err.code === 'SENHA_DUPLICADA') {
                return res.status(400).json({ erro: "Esta senha já está em uso" })
            }

            return res.status(500).json({ erro: "Erro ao adicionar usuário" })
        }
    } else {
        return res.status(400).json({ erro: "Todos os campos devem ser strings válidas" })
    }
})


app.get('/usuarios', async (req, res) => {
    try {
        const usuarios = await banco.buscaUsuarios()
        return res.status(200).json(usuarios)
    } catch (err) {
        return res.status(500).json({ erro: 'Erro ao buscar usuários' })
    }
})

app.get('/usuario/:nome', async (req, res) => {
    const nome = String(req.params.nome)
    try {
        const usuario = await banco.buscaUsuarioNo(nome)
        return res.status(200).json(usuario)
    } catch (err) {
        return res.status(500).json({ erro: 'Erro ao buscar usuários' })
    }
});

app.get('/usuarios/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10)
        const usuario = await banco.buscaUsuarioPorId(id)
        if (!usuario) {
            return res.status(404).json({ erro: 'Usuário não encontrado' })
        }
        return res.status(200).json(usuario)
    } catch (err) {
        return res.status(500).json({ erro: 'Erro ao buscar usuário' })
    }
})

app.put('/usuarios/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10)
    if (isString(req.body.senha)) {
        if (req.body.senha.length < 6) {
            return res.status(400).json({ erro: "A senha deve ter no mínimo 6 caracteres" })
        }

        if (isNumber(id)) {
            try {
                let dados = {
                    "id": id,
                    "senha": req.body.senha
                };

                await banco.editaUsuario(dados);
                return res.status(200).json({ msg: "Usuário editado com sucesso" })

            } catch (err) {
                console.error("Erro ao editar usuário:", err)
                if (err.code === 'SENHA_DUPLICADA') {
                    return res.status(400).json({ erro: "Esta senha já está em uso" })
                }

                return res.status(500).json({ erro: "Erro ao editar usuário" })
            }
        } else {
            return res.status(400).json({ msg: "Os IDs devem ser números válidos" })
        }
    }
});

app.delete('/usuarios/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10)
        const resposta = await banco.excluiUsuario(id)
        return res.status(200).json(resposta)
    } catch (err) {
        return res.status(500).json({ erro: 'Erro ao excluir usuário' })
    }
})

app.listen(8080)