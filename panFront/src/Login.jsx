import { useState } from 'react'
import App from './App.jsx'

function Login() {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [mostrarApp, setMostrarApp] = useState(false)
  const [erro, setErro] = useState(null)
  const [jaTemConta, setJaTemConta] = useState(false)

  function logout() {
    setMostrarApp(false)
    setNome("")
    setEmail("")
    setSenha("")
  }

  const handleSubmit = (evento) => {
    evento.preventDefault()

    if (!jaTemConta) {
      const url = "http://localhost:8080/usuarios"
      const dados = { nome, email, senha }
      fetch(url, { method: "POST", body: JSON.stringify(dados), headers: { "Content-type": "application/json" } })
        .then(res => res.ok ? setMostrarApp(true) : Promise.reject("Erro ao cadastrar"))
        .catch(err => setErro("Erro: " + err))
    } else {
      fetch(`http://localhost:8080/usuario/${nome}`)
        .then(res => res.ok ? res.json() : Promise.reject("Usuário não encontrado"))
        .then(usuario => {
          if (!usuario || usuario.length === 0) throw new Error("Usuário não encontrado")
          return fetch("http://localhost:8080/usuarios").then(r => r.json())
        })
        .then(usuarios => {
          const usuario = usuarios.find(u => u.nome === nome)
          if (usuario && usuario.senha === senha) setMostrarApp(true)
          else throw new Error("Senha incorreta")
        })
        .catch(err => setErro(err.message))
    }
  }

  if (mostrarApp) {
    return <App nome={nome} exibir={true} onLogout={logout} />
  }

  return (
    <div className="container">
      <div className="Header">
        <div className='Escrito'>
          <h1><img src="/imagens/txt.png" alt="Texto do jogo" /></h1>
        </div>
        <div className='Logo'>
          <h1><img src="/imagens/logo.png" alt="Logo do jogo" /></h1>
        </div>
      </div>
      <div className="coluna-direita">
        <form onSubmit={handleSubmit}>
          <legend>{jaTemConta ? "Login" : "Cadastro"}</legend>

          <label>Nome:</label>
          <input type="text" value={nome} onChange={e => setNome(e.target.value)} required />

          {!jaTemConta && <>
            <label>Email:</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </>}

          <label>Senha:</label>
          <input type="password" value={senha} onChange={e => setSenha(e.target.value)} required minLength={6} maxLength={10} />

          <button type="submit">{jaTemConta ? "Entrar" : "Cadastrar"}</button>

          {erro && <p>{erro}</p>}
        </form>

        <p style={{ marginTop: "1rem", cursor: "pointer" }}
          onClick={() => setJaTemConta(!jaTemConta)}>
          {jaTemConta ? "Ainda não possui conta? Clique aqui para se cadastrar!"
            : "Já possui uma conta? Clique aqui para entrar nela!"}
        </p>

      </div>
    </div>
  )
}

export default Login
