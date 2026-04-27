import { useState, useEffect } from 'react'
import './usercss.css'

function User({ nome, onLogout, onToggleHistorico, onToggleRanking, mostrarRankingInterno }) {
  const [idU, setIdU] = useState(null)
  const [ranking, setRanking] = useState([])
  const [msgNavbar, setMsgNavbar] = useState("")

  const [mostrarInstrucoes, setMostrarInstrucoes] = useState(false)
  function abrirInstrucoes() {
    setMostrarInstrucoes(true)
  }
  function fecharInstrucoes() {
    setMostrarInstrucoes(false)
  }

  useEffect(() => {
    const fecharAoClickFora = () => {
      if (mostrarInstrucoes) {
        setMostrarInstrucoes(false);
      }
    };

    document.addEventListener("click", fecharAoClickFora);

    return () => {
      document.removeEventListener("click", fecharAoClickFora);
    };
  }, [mostrarInstrucoes]);

  useEffect(() => {
    if (nome) {
      fetch("http://localhost:8080/usuario/" + nome)
        .then(res => res.ok ? res.json() : Promise.reject("Erro"))
        .then(json => { if (Array.isArray(json) && json.length > 0) setIdU(json[0].id) })
        .catch(err => console.error(err))
    }
  }, [nome])

  useEffect(() => {
    const handler = (e) => {
      const texto = (e && e.detail) ? e.detail : "Usuário atualizado!"
      setMsgNavbar(texto)
      setTimeout(() => setMsgNavbar(""), 5000)
    }
    window.addEventListener('usuario-atualizado', handler)
    return () => window.removeEventListener('usuario-atualizado', handler)
  }, [])

  const carregarRanking = async () => {
    try {
      const resUsuarios = await fetch("http://localhost:8080/usuarios")
      if (!resUsuarios.ok) throw new Error("Erro ao buscar usuários")
      const usuarios = await resUsuarios.json()

      const rankingTemp = []

      for (const usuario of usuarios) {
        try {
          const resHist = await fetch("http://localhost:8080/historicos/" + usuario.id)
          let historico = []
          if (resHist.ok) {
            historico = await resHist.json()
            if (!Array.isArray(historico)) historico = [historico]
          }
          const wins = Array.isArray(historico) ? historico.filter(h => h.stat === "win").length : 0
          rankingTemp.push({
            id: usuario.id,
            nome: usuario.nome,
            vitorias: Number(wins)
          })
        } catch (err) {
          rankingTemp.push({
            id: usuario.id,
            nome: usuario.nome,
            vitorias: 0
          })
        }
      }

      rankingTemp.sort((a, b) => {
        if (b.vitorias !== a.vitorias) return b.vitorias - a.vitorias
        return a.nome.localeCompare(b.nome)
      })

      const comVitoria = rankingTemp.filter(j => j.vitorias > 0)
      const semVitoria = rankingTemp.filter(j => j.vitorias === 0)

      let pos = 0
      let ultimaVitoria = null
      let contador = 0
      const rankingVencedores = comVitoria.map(jogador => {
        contador++
        if (jogador.vitorias !== ultimaVitoria) {
          pos = contador
          ultimaVitoria = jogador.vitorias
        }
        return { ...jogador, pos }
      })

      const rankingDerrotados = semVitoria.map(j => ({ ...j, pos: null }))
      const rankingFinal = [...rankingVencedores, ...rankingDerrotados]

      setRanking(rankingFinal)
      if (onToggleRanking) onToggleRanking()
    } catch (err) {
      console.error("Erro ao carregar ranking:", err)
    }
  }

  useEffect(() => {
    if (mostrarRankingInterno) {
      carregarRanking()
    }
  }, [mostrarRankingInterno])

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand">
          <div className='Img'>
            <img src="/imagens/logo.png" alt="img do jogo" />
          </div>

          {msgNavbar && (
            <div className="msg-navbar animacao-msg" aria-live="polite">
              {msgNavbar}
            </div>
          )}

          <a role="button" className="navbar-burger" aria-label="menu" aria-expanded="false" data-target="navbarMenu"
            onClick={() => document.getElementById("navbarMenu").classList.toggle("is-active")}>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </a>
        </div>

        <div id="navbarMenu" className="navbar-menu">
          <div className="navbar-end">
            <div className="navbar-item">
              <div className="buttons">
                <button
                  className="button botao-instrucoes"
                  onClick={(e) => {
                    e.stopPropagation();  
                    setMostrarInstrucoes(!mostrarInstrucoes);
                  }}
                >
                  <span className="material-symbols-rounded">help</span>
                </button>
                <div>
                  <a className="button is-primary" onClick={onToggleHistorico}>
                    <strong>Conta do(a) {nome}</strong>
                  </a>
                </div>
                <div>
                  <a className="button is-danger" onClick={onLogout}>
                    Sair da conta
                  </a>
                </div>
                <div>
                  <a className="button is-info" onClick={carregarRanking}>
                    Ranking dos Jogadores
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {mostrarInstrucoes && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            textAlign: "left",
            transform: "translate(-50%, -50%)",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 0 20px rgba(0,0,0,0.3)",
            width: "700px",
            zIndex: 999
          }}
        >
          <button
            onClick={fecharInstrucoes}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "transparent",
              border: "none",
              fontSize: "20px",
              cursor: "pointer"
            }}
          >
            ✖
          </button>

          <h3>Como Jogar</h3>
          <p>Forme grupos de 3 palavras que tenham algo em comum.</p>
          <p>Clique em uma palavra para selecioná-la. Se precisar, você pode clicar novamente para desselecionar.</p>
          <p>Assim que você selecionar 3 palavras o jogo irá automaticamente conferir se o grupo está correto.</p>
          <p>Se estiver correto, a categoria será revelada. Senão, tente novamente. Cuidado você só tem 3 vidas e o tempo corre!</p>
        </div>
      )}

      {mostrarRankingInterno && ranking.length > 0 && (
        <div className="ranking-container">
          <h2 className="title">Ranking dos Jogadores</h2>
          <table className="table is-fullwidth is-striped">
            <thead>
              <tr>
                <th>Posição</th>
                <th>Nome</th>
                <th>Vitórias</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((jogador, i) => (
                <tr key={jogador.id ?? i}>
                  <td>{jogador.pos == null ? "" : jogador.pos}</td>
                  <td>{jogador.nome}</td>
                  <td>{jogador.vitorias}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default User
