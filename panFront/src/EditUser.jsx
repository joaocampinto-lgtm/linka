import { useEffect, useState } from 'react'
import './usercss.css'

function EditUser(props) {
    const [user, setUser] = useState({
        senha: ''
    })
    const [mensagem, setMensagem] = useState("")
    const idusuario = props.usuarioId

    useEffect(() => {
        if (!idusuario) {
            console.error('usuarioId não foi passado ou é inválido.')
            return
        }

        fetch(`http://localhost:8080/usuarios/${idusuario}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Erro na resposta: ${res.status}`)
                }
                return res.json()
            })
            .then(json => {
                console.log('Dados recebidos para edição:', json)
                setUser({
                    senha: json.senha || ''
                })
            })
            .catch(err => {
                console.error('Erro ao buscar usuário:', err)
                setMensagem("Erro ao buscar usuário.")
            })
    }, [idusuario])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!window.confirm("Você tem certeza de que quer salvar as alterações?")) {
            return
        }

        const dadosAtualizados = {
            senha: user.senha
        }

        fetch(`http://localhost:8080/usuarios/${idusuario}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosAtualizados)
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Erro ao atualizar: ${res.status}`)
                }
                return res.json()
            })
            .then(data => {
                console.log('Usuário atualizado:', data)
                setMensagem("Usuário atualizado com sucesso!")
                if (props.onSucesso) props.onSucesso()
                window.dispatchEvent(new CustomEvent('usuario-atualizado', {
                    detail: "Usuário atualizado com sucesso!"
                }))
            })
            .catch(err => {
                console.error('Erro ao atualizar:', err)
                setMensagem("Erro ao atualizar usuário.")
            })
    }

    return (
        <div className="box">
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label className="label">Senha</label>
                    <div className="control">
                        <input
                            className="input"
                            type="password"
                            value={user.senha}
                            onChange={(e) => setUser({ ...user, senha: e.target.value })}
                            placeholder="Senha"
                        />
                    </div>
                </div>

                {mensagem && (
                    <p className="has-text-info" style={{ display: "inline-block", marginLeft: "10px" }}>
                        {mensagem}
                    </p>
                )}

                <div className="field">
                    <button className="button is-primary" type="submit">Salvar Alterações</button>
                </div>
            </form>
        </div>
    )
}

export default EditUser
