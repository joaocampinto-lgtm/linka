const bd = require("mysql2/promise");

const pool = bd.createPool({
    host: "localhost",
    port: 3306,
    database: "linka",
    user: "root",
    password: "pinto1098",
    connectionLimit: 10,
    queueLimit: 0
})

//rodada
async function buscaRodadas() {
    const conexao = await pool.getConnection()
    try {
        const sql = 'SELECT * FROM Rodada'
        const [rows] = await conexao.query(sql)
        return rows
    } finally {
        conexao.release()
    }
}

async function buscaRodadasId(id_rodada) {
    const conexao = await pool.getConnection()
    try {
        const sql = 'SELECT * FROM Rodada WHERE id = ?'
        const [linha] = await conexao.query(sql, [id_rodada])
        const c = 'SELECT c.id, c.nome, c.dica, p.id AS palavra_id, p.texto FROM Conteudo c JOIN Palavras p on c.id = p.conteudo_id WHERE c.rodad_id = ?'
        const [conteudo] = await conexao.query(c, [id_rodada])
        return {
            rodada: linha[0],
            conteudo: conteudo
        };
    } finally {
        conexao.release()
    }
}

async function buscarIdsRodadas() {
    const conexao = await pool.getConnection()
    try {
        const [rows] = await conexao.query('SELECT id FROM Rodada')
        const rodadasIds = []
        for (let i = 0; i < rows.length; i++) {
            rodadasIds.push(rows[i].id)
        }
        return rodadasIds
    } finally {
        conexao.release()
    }
}

async function atualizarDatasRodadas() {
    const conexao = await pool.getConnection()
    try {
        let dataInicial = new Date('2025-05-01')
        const rodadasIds = await buscarIdsRodadas()
        for (let i = 0; i < rodadasIds.length; i++) {
            const data = dataInicial.toISOString().split('T')[0]
            const sql = 'UPDATE Rodada SET dat = ? WHERE id = ?'
            await conexao.query(sql, [data, rodadasIds[i]])
            dataInicial.setDate(dataInicial.getDate() + 1)
        }
        console.log('Datas das rodadas atualizadas com sucesso!')
    } finally {
        conexao.release()
    }
}

//historico
async function buscaHistorico(dados) {
    const conexao = await pool.getConnection()
    try {
        const sql = "SELECT * FROM Historico WHERE usuario_id = ? AND rodada_id = ?"
        const [rows] = await conexao.query(sql, [dados.usuario_id, dados.rodada_id])
        return rows || []
    } finally {
        conexao.release()
    }
}

async function buscaHistoricoU(dados) {
    const conexao = await pool.getConnection()
    try {
        const sql = "SELECT * FROM Historico WHERE usuario_id = ?"
        const [rows] = await conexao.query(sql, [dados])
        return rows || []
    } finally {
        conexao.release()
    }
}

async function adicionaHistorico(valores) {
    const conexao = await pool.getConnection()
    try {
        const sql = `INSERT INTO Historico(vida, tent, stat, temp1, temp2, temp3, usuario_id, rodada_id) VALUES (?,?,?,?,?,?,?,?);`
        return await conexao.query(sql, [valores.vida, valores.tent, valores.stat, valores.temp1, valores.temp2, valores.temp3, valores.usuario_id, valores.rodada_id])
    } finally {
        conexao.release()
    }
}

async function editaHistorico(valores) {
    const conexao = await pool.getConnection()
    try {
        const sql = `UPDATE Historico SET vida = ?, tent = ?, stat = ?, temp1 = ?, temp2 = ?, temp3 = ? WHERE usuario_id = ? AND rodada_id = ?;`
        return await conexao.query(sql, [valores.vida, valores.tent, valores.stat, valores.temp1, valores.temp2, valores.temp3, valores.usuario_id, valores.rodada_id]);
    } finally {
        conexao.release()
    }
}

async function excluiHistorico(id) {
    const conexao = await pool.getConnection()
    try {
        const sql = 'DELETE FROM Historico WHERE usuario_id = ?'
        await conexao.query(sql, [id])
        return { mensagem: 'Historicos excluídos com sucesso' }
    } finally {
        conexao.release()
    }
}


//usuario
async function adicionaUsuario(valores) {
    const conexao = await pool.getConnection();
    try {
        const [emailExistente] = await conexao.query('SELECT id FROM Usuario WHERE email = ?', [valores.email]);
        if (emailExistente.length > 0) {
            throw { code: 'EMAIL_DUPLICADO' }
        }

        const [nomeExistente] = await conexao.query('SELECT id FROM Usuario WHERE nome = ?', [valores.nome]);
        if (nomeExistente.length > 0) {
            throw { code: 'NOME_DUPLICADO' }
        }

        const [senhaExistente] = await conexao.query('SELECT id FROM Usuario WHERE senha = ?', [valores.senha]);
        if (senhaExistente.length > 0) {
            throw { code: 'SENHA_DUPLICADA' }
        }

        const sql = 'INSERT INTO Usuario (email, nome, senha) VALUES (?, ?, ?)';
        return await conexao.query(sql, [valores.email, valores.nome, valores.senha]);

    } finally {
        conexao.release()
    }
}


async function buscaUsuarios() {
    const conexao = await pool.getConnection()
    try {
        const sql = 'SELECT * FROM Usuario'
        const [rows] = await conexao.query(sql)
        return rows;
    } finally {
        conexao.release()
    }
}

async function buscaUsuarioNo(nome) {
    const conexao = await pool.getConnection()
    try {
        const sql = 'SELECT id FROM Usuario WHERE nome = ?'
        const [rows] = await conexao.query(sql, [nome])
        return rows
    } finally {
        conexao.release()
    }
}

async function buscaUsuarioPorId(id) {
    const conexao = await pool.getConnection();
    try {
        const sql = 'SELECT id, email, nome, senha FROM Usuario WHERE id = ?'
        const [rows] = await conexao.query(sql, [id])
        return rows[0] || null
    } finally {
        conexao.release()
    }
}

async function editaUsuario(valores) {
    const conexao = await pool.getConnection()
    try {
        const [senhaExistente] = await conexao.query('SELECT id FROM Usuario WHERE senha = ? AND id != ?', [valores.senha, valores.id]);
        if (senhaExistente.length > 0) {
            throw { code: 'SENHA_DUPLICADA' }
        }
        const sql = 'UPDATE Usuario SET senha = ? WHERE id = ?';
        return await conexao.query(sql, [valores.senha, valores.id]);

    } finally {
        conexao.release()
    }
}

async function excluiUsuario(id) {
    const conexao = await pool.getConnection();
    try {
        const sql = 'DELETE FROM Usuario WHERE id = ?';
        await conexao.query(sql, [id]);
        return { mensagem: 'Usuário excluído com sucesso' };
    } finally {
        conexao.release();
    }
}

module.exports = {
    //rodadas
    buscaRodadas, buscaRodadasId, atualizarDatasRodadas,
    //historico
    buscaHistorico, adicionaHistorico, editaHistorico, buscaHistoricoU, excluiHistorico,
    //usuario
    adicionaUsuario, buscaUsuarios, buscaUsuarioPorId, editaUsuario, excluiUsuario, buscaUsuarioNo
}
