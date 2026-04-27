import { useEffect, useState, useRef } from 'react'

function ExcluirUser(props) {
    const [mensagem, setMensagem] = useState("")
    const idusuario = props.usuarioId
    const executou = useRef(false)

    useEffect(() => {
        if (executou.current) return
        executou.current = true

        if (!idusuario) {
            console.error('usuarioId não foi passado ou é inválido.')
            return
        }

        const confirmar = window.confirm("Você tem certeza de que quer excluir este usuário e todo o histórico dele?")
        if (!confirmar) return

        fetch(`http://localhost:8080/historicos/${idusuario}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
            .then(res => {
                if (!res.ok) throw new Error(`Erro ao excluir históricos: ${res.status}`)
                return res.json()
            })
            .then(() => {
                return fetch(`http://localhost:8080/usuarios/${idusuario}`, {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' }
                })
            })
            .then(res => {
                if (!res.ok) throw new Error(`Erro ao excluir usuário: ${res.status}`)
                setMensagem("Usuário e histórico excluídos com sucesso!")
                if (props.onLogout) props.onLogout()
            })
            .catch(err => {
                console.error('Erro ao excluir usuário ou histórico:', err)
                setMensagem("Erro ao excluir usuário ou histórico.")
            })
    }, [idusuario])

    return (
        <div>
            {mensagem && <p className="has-text-danger">{mensagem}</p>}
        </div>
    )
}

export default ExcluirUser
