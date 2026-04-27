import { useState, useEffect } from 'react'

function Tabuleiro(props) {
  const [tabuleiro, setTabuleiro] = useState(null)
  const [dica, setDica] = useState('')
  const [dicaUsada, setDicaUsada] = useState(false)
  const [mostrar, setMostrar] = useState(null)
  const [listaConteudo, setListaConteudo] = useState([])
  const [escolhaAtual, setEscolhaAtual] = useState("")
  const [qtdEscolhaAtual, setQtdEscolhaAtual] = useState(0)
  const [temasCorretos, setTemasCorretos] = useState(0)
  const [palavraT, setPalavraT] = useState("")
  const [listaPalavra, setListaPalavra] = useState([])
  const [vida, setVida] = useState(3)
  const [botoesClicados, setBotoesClicados] = useState([])
  const [tempoRestante, setTempoRestante] = useState(180)
  const [tempoTotal, setTempoTotal] = useState(0)
  const [rodadaIniciada, setRodadaIniciada] = useState(false)
  const [rodadaJogada, setRodadaJogada] = useState(false)
  const [historicoAcertos, setHistoricoAcertos] = useState([])
  const [acertosParciais, setAcertosParciais] = useState([])
  const [rodadaFinalizada, setRodadaFinalizada] = useState(false)
  const [estadoBotoes, setEstadoBotoes] = useState([])

  useEffect(() => {
    if (!rodadaIniciada) return props.setTempoRodando(true)
    const interval = setInterval(() => {
      setTempoRestante(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          gerarFeedbackFinal(false, "tempo")
          return 0
        }
        return prev - 1
      })
      setTempoTotal(prev => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [rodadaIniciada])

  useEffect(() => {
    if (vida <= 0 && rodadaIniciada) {
      gerarFeedbackFinal(false, "vida")
    }
  }, [vida, rodadaIniciada])

  useEffect(() => {
    setDica('')
    setDicaUsada(false)
    setTabuleiro(null)
    setMostrar(null)
    setRodadaIniciada(false)
    setTempoRestante(180)
    setTempoTotal(0)
    setVida(3)
    setHistoricoAcertos([])
    setRodadaJogada(false)
    setRodadaFinalizada(false)
    setAcertosParciais([])
    setTemasCorretos(0)
    setEstadoBotoes([])

    if (props.idU) {
      fetch(`http://localhost:8080/historicos/${props.idU}`)
        .then(res => {
          if (res.status === 404) {
            return []
          }
          if (!res.ok) throw new Error("Erro ao buscar histórico")
          return res.json()
        })
        .then(dados => {
          if (!Array.isArray(dados)) dados = [dados]
          const rodadasDaJogada = dados.filter(h => h.rodada_id === Number(props.idR))
          if (rodadasDaJogada.length > 0) {
            setRodadaJogada(true)
            const resumo = (
              <>
                <h3>Resumo da Rodada</h3>
                {mostrar}
                <ul>
                  {rodadasDaJogada.map((h, idx) => (
                    <li key={idx}>
                      {h.nome} ({h.palavras}) — <strong>{Math.floor(h.tempo / 60)}:{(h.tempo % 60).toString().padStart(2, '0')}</strong>
                    </li>
                  ))}
                </ul>
                <p><strong>Tempo total:</strong> {rodadasDaJogada.reduce((acc, h) => acc + h.tempo, 0)}</p>
              </>
            )
            setMostrar(resumo)
          }
        })
        .catch(err => console.error("Erro real ao carregar histórico:", err))
    }

    if (props.idR) {
      fetch(`http://localhost:8080/tabuleiro/${props.idR}`)
        .then(res => {
          if (!res.ok) throw new Error(`Erro ao buscar tabuleiro: ${res.status}`)
          return res.json()
        })
        .then(dados => {
          if (!dados || !dados.conteudo) return
          setTabuleiro(dados)
          const conteudo = [...dados.conteudo].sort(() => Math.random() - 0.5)
          setEstadoBotoes(conteudo.map((item, i) => ({
            id: i,
            texto: item.texto,
            nome: item.nome,
            clicado: false,
            desabilitado: false,
            acertado: false
          })))
        })
        .catch(err => console.error("Erro ao carregar tabuleiro:", err))
    }
  }, [props.idR, props.idU])

  useEffect(() => {
    if (escolhaAtual !== "") {
      setQtdEscolhaAtual(qtdEscolhaAtual + 1)
      if (qtdEscolhaAtual < 3) {
        setListaConteudo(prev => [...prev, escolhaAtual])
        setListaPalavra(ant => [...ant, palavraT])
      }
    }
  }, [escolhaAtual, palavraT])

  useEffect(() => {
    if (listaConteudo.length === 3) {
      const [a, b, c] = listaConteudo
      if (a === b && b === c) {
        setAcertosParciais(prev => [...prev, a])
        const novoHistorico = listaPalavra.map((palavra, index) => ({
          ordem: historicoAcertos.length + index + 1,
          palavra,
          tempo: tempoTotal,
          nome: listaConteudo[0]
        }))
        setHistoricoAcertos(prev => [...prev, ...novoHistorico])
        setTemasCorretos(prev => prev + 1)

        setEstadoBotoes(prev =>
          prev.map(b =>
            botoesClicados.some(sel => sel.texto === b.texto)
              ? { ...b, acertado: true }
              : b
          )
        )
      } else {
        setVida(prev => Math.max(prev - 1, 0))
        setEstadoBotoes(prev =>
          prev.map(b =>
            botoesClicados.some(sel => sel.texto === b.texto)
              ? { ...b, clicado: false, desabilitado: false }
              : b
          )
        )
      }
      setListaPalavra([])
      setEscolhaAtual("")
      setListaConteudo([])
      setQtdEscolhaAtual(0)
      setPalavraT("")
      setBotoesClicados([])
    }
  }, [listaConteudo])

  useEffect(() => {
    const selecionados = estadoBotoes.filter(b => b.clicado && !b.acertado)
    if (selecionados.length === 3) {
      const nomes = selecionados.map(b => b.nome)
      const todosIguais = nomes.every(n => n === nomes[0])

      if (todosIguais) {
        setAcertosParciais(prev => [...prev, nomes[0]])
        setTemasCorretos(prev => prev + 1)
        setHistoricoAcertos(prev => [
          ...prev,
          ...selecionados.map((b, i) => ({
            ordem: prev.length + i + 1,
            palavra: b.texto,
            tempo: tempoTotal,
            nome: b.nome
          }))
        ])
        setEstadoBotoes(prev =>
          prev.map(b =>
            selecionados.some(s => s.id === b.id)
              ? { ...b, clicado: false, acertado: true, desabilitado: true }
              : b
          )
        )
      } else {
        setVida(prev => Math.max(prev - 1, 0))
        setEstadoBotoes(prev =>
          prev.map(b =>
            selecionados.some(s => s.id === b.id)
              ? { ...b, clicado: false, desabilitado: false }
              : b
          )
        )
      }

      setListaConteudo([])
      setListaPalavra([])
      setBotoesClicados([])
    }
  }, [estadoBotoes])

  const categoria = (botaoId) => {
    setEstadoBotoes(prev =>
      prev.map(b => {
        if (b.id === botaoId && !b.acertado) {
          return { ...b, clicado: !b.clicado }
        }
        return b
      })
    )
  }

  const mostrarDica = () => {
    if (tabuleiro && tabuleiro.conteudo) {
      const dicas = [...new Set(tabuleiro.conteudo.map(item => item.dica))]
      if (dicas.length > 0) {
        const indexAleatorio = Math.floor(Math.random() * dicas.length)
        setDica(dicas[indexAleatorio])
        setDicaUsada(true)
      }
    }
  }

  const iniciarRodada = () => {
    if (!props.idR) {
      alert("Escolha uma rodada antes e depois clique em Iniciar rodada")
      return
    }
    setTempoRestante(180)
    setTempoTotal(0)
    setRodadaIniciada(true)
  }

  useEffect(() => {
    if (temasCorretos === 3) gerarFeedbackFinal(true)
  }, [temasCorretos])

  function gerarFeedbackFinal(venceu = true, status = "derrota") {
    let dic, vid, titulo, feedback
    dic = <p>{dicaUsada ? "A dica foi usada" : "A dica não foi usada"}</p>
    vid = <p>{vida === 0 ? "Suas vidas acabaram!" : `Vidas restantes: ${vida}`}</p>
    let grupos = []
    let tempoAcumuladoAnterior = 0
    for (let i = 0; i < historicoAcertos.length; i += 3) {
      if (i + 2 < historicoAcertos.length) {
        const trio = [
          historicoAcertos[i],
          historicoAcertos[i + 1],
          historicoAcertos[i + 2]
        ]
        const tempoTrio = trio[2].tempo - tempoAcumuladoAnterior
        tempoAcumuladoAnterior = trio[2].tempo
        grupos.push({
          nome: trio[0].nome,
          palavras: trio.map(t => t.palavra),
          tempoTrio,
          fimTrioTempo: trio[2].tempo
        })
      }
    }
    const tempoAposUltimoAcerto = Math.max(0, tempoTotal - tempoAcumuladoAnterior)
    const tempo1 = grupos[0]?.tempoTrio || 0
    const tempo2 = grupos[1]?.tempoTrio || 0
    const tempo3 = grupos[2]?.tempoTrio ?? tempoAposUltimoAcerto
    const ordemAcertos = grupos
      .filter(g => g.palavras && g.palavras.length > 0)
      .map((g, i) => {
        const palavras = g.palavras.join(", ")
        const min = Math.floor(g.tempoTrio / 60)
        const seg = (g.tempoTrio % 60).toString().padStart(2, "0")
        return (
          <li key={i} className="linha-resumo">
            <strong className="resumo-nome">{g.nome}</strong>
            <span className="resumo-palavras">({palavras})</span>
            <span className="resumo-tempo"> — <strong>{min}:{seg}</strong></span>
          </li>
        )
      })

    const totalMin = Math.floor(tempoTotal / 60)
    const totalSeg = tempoTotal % 60

    const resumoRodada = (
      <div className="resumo-rodada">
        <h3>Resumo da Rodada</h3>
        {ordemAcertos.length > 0 ? <ul className="lista-resumo">{ordemAcertos}</ul> : <p className="nenhum-acerto">Nenhum conteúdo acertado.</p>}
        <p className="tempo-total"><strong>Tempo total:</strong> {totalMin}:{totalSeg.toString().padStart(2, '0')}</p>
      </div>
    )

    titulo = status === 'tempo' ? 'Você perdeu a rodada por tempo!' : venceu ? 'Rodada Concluída com Sucesso!' : 'Você perdeu a rodada'
    feedback = (
      <div className="feedback-box">
        <h2 className="feedback-titulo">{titulo}</h2>
        {dic}
        {vid}
        {resumoRodada}
      </div>
    )

    setRodadaIniciada(false)
    setRodadaJogada(true)
    props.setTempoRodando(false)
    if (props.onRodadaFinalizada) {
      props.onRodadaFinalizada(props.idR)
    }
    setTimeout(() => {
      setMostrar(feedback)
      setRodadaFinalizada(true)
      if (props.onRodadaFinalizada) {
        props.onRodadaFinalizada(props.idR)
      }
    }, 1000)

    const statusFinal = venceu ? 'win' : status
    fetch('http://localhost:8080/historico', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vida,
        tentativas: temasCorretos,
        status: statusFinal,
        tempo1,
        tempo2,
        tempo3,
        usuario_id: Number(props.idU),
        rodada_id: Number(props.idR)
      })
    }).catch(err => console.error("Erro ao salvar histórico:", err))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%' }}>
        {!rodadaIniciada && !rodadaJogada && (
          <button className='botao-iniciar' onClick={iniciarRodada}>
            {props.idR ? `Iniciar Rodada ${props.idR}` : "Iniciar Rodada (Escolha uma data)"}
          </button>
        )}
        {rodadaIniciada && (
          <>
            <p>Tempo restante: {Math.floor(tempoRestante / 60)}:{(tempoRestante % 60).toString().padStart(2, '0')}</p>
            <p>Vidas restantes: {vida}</p>
            <div className='Dica'>
              <button className='botao-dica' onClick={mostrarDica} disabled={dicaUsada}>
                Dica 💡
              </button>
              {dica && <p><em>{dica}</em></p>}
            </div>
            <div className="tabuleiro">
              {estadoBotoes.slice(0, 9).map(b => (
                <button
                  key={b.id}
                  disabled={b.desabilitado || b.acertado}
                  onClick={() => categoria(b.id)}
                  className={`botao ${b.clicado ? "clicado" : ""} ${b.acertado ? "acertado" : ""}`}
                >
                  {b.texto}
                </button>
              ))}
            </div>
          </>
        )}
        {acertosParciais.length > 0 && (
          <div>
            <ul>
              {acertosParciais.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}
        {rodadaFinalizada && mostrar}
      </div>
    </div>
  )

}

export default Tabuleiro
