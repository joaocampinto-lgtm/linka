import { useState, useEffect } from 'react'
import Tabuleiro from './Tabuleiro'
import Login from './Login.jsx'
import User from './User'
import Historico from './Historico.jsx'
import './appcss.css'

function App(props) {
  const [id, setId] = useState(null)
  const [rodadas, setRodadas] = useState([])
  const [idU, setIdU] = useState(null)
  const [historico, setHistorico] = useState([])
  const [conteudoAtual, setConteudoAtual] = useState('tabuleiro') // tabuleiro | historico | ranking
  const [ranking, setRanking] = useState([])
  const [mostrarConteudo, setMostrarConteudo] = useState(props.exibir)
  const [mostrarHistorico, setMostrarHistorico] = useState(false)
  const [mostrarRanking, setMostrarRanking] = useState(false)

  const [nomeUser, setNomeUser] = useState(props.nome)

  useEffect(() => {
    fetch(`http://localhost:8080/rodada`)
      .then(res => {
        if (!res.ok) throw new Error(`Erro ao buscar rodadas: ${res.status}`)
        return res.json()
      })
      .then(dados => setRodadas(dados))
      .catch(err => console.error(err))
  }, [])

  useEffect(() => {
    if (nomeUser) {
      fetch(`http://localhost:8080/usuario/${nomeUser}`)
        .then(res => {
          if (!res.ok) throw new Error(`Erro ao buscar usuário: ${res.status}`)
          return res.json()
        })
        .then(json => {
          if (json.length > 0) setIdU(json[0].id)
        })
        .catch(err => console.error(err))
    }
  }, [nomeUser])

  useEffect(() => {
    if (idU) {
      fetch(`http://localhost:8080/historicos/${idU}`)
        .then(res => {
          if (res.status === 404) return []
          if (!res.ok) throw new Error(`Erro ao buscar histórico: ${res.status}`)
          return res.json()
        })
        .then(dados => {
          const jogadas = dados.map(h => h.rodada_id)
          setHistorico(jogadas)
        })
        .catch(err => console.error(err))
    }
  }, [idU])

  const handleChange = (novoId) => setId(novoId)
  const handleLogout = () => {
    setMostrarConteudo(false)    
    setMostrarHistorico(false)   
    setMostrarRanking(false)     
    setId(null)                  
    setNomeUser(null)            
  }

  const toggleHistorico = () => {
    if (conteudoAtual === 'historico') setConteudoAtual('tabuleiro')
    else setConteudoAtual('historico')
  }

  const toggleRanking = async () => {
    if (conteudoAtual === 'ranking') {
      setConteudoAtual('tabuleiro')
      return
    }

    try {
      const resUsuarios = await fetch("http://localhost:8080/usuarios")
      const usuarios = await resUsuarios.json()

      let rankingTemp = []

      for (const usuario of usuarios) {
        const resHist = await fetch("http://localhost:8080/historicos/" + usuario.id)
        const historicoUsu = resHist.ok ? await resHist.json() : []
        const wins = historicoUsu.filter(h => h.stat === "win").length
        rankingTemp.push({
          id: usuario.id,
          nome: usuario.nome,
          vitorias: wins
        })
      }

      rankingTemp.sort((a, b) => b.vitorias - a.vitorias)

      let posicaoAtual = 1
      let ultimaVitoria = rankingTemp[0]?.vitorias
      let contadorEmpate = 1

      const rankingFinal = rankingTemp.map((jogador, index) => {

        if (index === 0) {
          return {
            ...jogador,
            pos: jogador.vitorias === 0 ? "*" : 1
          }
        }

        if (jogador.vitorias === ultimaVitoria) {
          contadorEmpate++
          return {
            ...jogador,
            pos: jogador.vitorias === 0 ? "*" : posicaoAtual
          }
        }
        
        posicaoAtual = index + 1
        ultimaVitoria = jogador.vitorias
        contadorEmpate = 1

        return {
          ...jogador,
          pos: jogador.vitorias === 0 ? "*" : posicaoAtual
        }
      })


      setRanking(rankingFinal)
      setConteudoAtual('ranking')
    } catch (err) {
      console.error("Erro ao carregar ranking:", err)
    }
  }

  return (
    <>
      {nomeUser && <User
        nome={nomeUser}
        onLogout={handleLogout}
        onToggleHistorico={toggleHistorico}
        onToggleRanking={toggleRanking}
      />}

      {conteudoAtual === 'tabuleiro' && nomeUser && (
        <div className="calendario">
          <div className="calendario-header">
            {(() => {
              const hoje = new Date()
              const meses = [
                'Janeiro', 'Fevereiro', 'Março', 'Abril',
                'Maio', 'Junho', 'Julho', 'Agosto',
                'Setembro', 'Outubro', 'Novembro', 'Dezembro'
              ]
              return `${meses[hoje.getMonth()]} ${hoje.getFullYear()}`
            })()}
          </div>

          <table>
            <thead>
              <tr>
                <th>Dom</th>
                <th>Seg</th>
                <th>Ter</th>
                <th>Qua</th>
                <th>Qui</th>
                <th>Sex</th>
                <th>Sáb</th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                const hoje = new Date()
                const mesAtual = hoje.getMonth()
                const anoAtual = hoje.getFullYear()
                const primeiroDiaDoMes = new Date(anoAtual, mesAtual, 1).getDay()
                const ultimoDiaDoMes = new Date(anoAtual, mesAtual + 1, 0).getDate()

                const linhas = []
                let linha = []
                let diaContador = 1
                for (let i = 0; i < primeiroDiaDoMes; i++) linha.push(<td key={`vazio-${i}`}></td>)
                while (diaContador <= ultimoDiaDoMes) {
                  const dataCompleta = new Date(anoAtual, mesAtual, diaContador)
                  const rodadaDoDia = rodadas.find(r => new Date(r.dat).getDate() === diaContador)
                  const classeDiaAtual = diaContador === hoje.getDate() ? 'dia-atual' : ''
                  const fimDeSemana = dataCompleta.getDay() === 0 || dataCompleta.getDay() === 6 ? 'fim-de-semana' : ''
                  const jaJogou = rodadaDoDia && historico.includes(rodadaDoDia.id) ? 'ja-jogado' : ''

                  linha.push(
                    <td key={diaContador}>
                      {rodadaDoDia ? (
                        <button
                          onClick={() => handleChange(rodadaDoDia.id)}
                          className={`${classeDiaAtual} ${fimDeSemana} ${jaJogou}`}
                          disabled={jaJogou !== ''}
                        >
                          {diaContador}
                        </button>
                      ) : null}
                    </td>
                  )

                  if (linha.length === 7) {
                    linhas.push(<tr key={`linha-${diaContador}`}>{linha}</tr>)
                    linha = []
                  }

                  diaContador++
                }

                if (linha.length > 0) linhas.push(<tr key="ultima-linha">{linha}</tr>)
                return linhas
              })()}
            </tbody>
          </table>

          {rodadas && idU && (
            <Tabuleiro
              idR={id}
              idU={idU}
              setTempoRodando={() => { }}
              setApareceApp={() => { }}
              historicoAcertosExternos={historico.includes(id)}
              onRodadaFinalizada={(idRodadaFinalizada) => {
                setHistorico(prev => [...prev, idRodadaFinalizada])
              }}
            />
          )}
        </div>
      )}

      {conteudoAtual === 'historico' && nomeUser && <Historico usuarioId={idU} onLogout={props.onLogout} />}

      {conteudoAtual === 'ranking' && nomeUser && (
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
                <tr key={i}>
                  <td>{jogador.pos}</td>
                  <td>{jogador.nome}</td>
                  <td>{jogador.vitorias}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!nomeUser && <Login key="login-reload" exibir={true} />}
    </>
  )
}

export default App
