import { useEffect, useState } from 'react'
import ExcluirUser from './ExcluirUser'
import EditUser from './EditUser'

function Historico(props) {
    const [dados, setDados] = useState([])
    const [user, setUser] = useState([])
    const [componente, setComponente] = useState(null)
    let idusuario = props.usuarioId

    useEffect(() => {
        function atualizarUsuario() {
            fetch(`http://localhost:8080/usuarios/${idusuario}`)
                .then(res => res.json())
                .then(json => setUser(json))
                .catch(err => console.error("Erro ao recarregar usuário:", err));
        }

        window.addEventListener('usuario-atualizado', atualizarUsuario);

        return () => {
            window.removeEventListener('usuario-atualizado', atualizarUsuario);
        };
    }, [idusuario]);

    useEffect(() => {
        if (!idusuario) {
            console.error('usuarioId não foi passado ou é inválido.');
            return;
        }

        fetch(`http://localhost:8080/historicos/${idusuario}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Erro na resposta: ${res.status}`);
                }
                return res.json();
            })
            .then(json => {
                console.log('Dados recebidos:', json)
                setDados(json)
            })
            .catch(err => {
                console.error('Erro ao buscar histórico:', err);
            })
    }, [idusuario])

    useEffect(() => {
        if (!idusuario) {
            console.error('usuarioId não foi passado ou é inválido.');
            return;
        }

        fetch(`http://localhost:8080/usuarios/${idusuario}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Erro na resposta: ${res.status}`);
                }
                return res.json();
            })
            .then(json => {
                console.log('Dados recebidos:', json)
                setUser(json);
            })
            .catch(err => {
                console.error('Erro ao buscar usuario:', err);
            })
    }, [idusuario])

    function forma(seconds) {
        const minutes = Math.floor(seconds / 60)
        const remainingSeconds = seconds % 60
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
    }
    function finalizouEdicao() {
        setComponente(null)
        if (props.onMensagemNavbar) {
            props.onMensagemNavbar("Usuário atualizado com sucesso!")
        }
    }

    function edicao(e) {
        setComponente(
            <EditUser
                usuarioId={e.target.value}
                onSucesso={finalizouEdicao}
            />
        )
    }

    function excluir(e) {
        setComponente(<ExcluirUser usuarioId={e.target.value} onLogout={props.onLogout} />)
    }

    return (
        <div className="main-content">
            <div className="user-container">
                <h2>Dados do usuário:</h2>
                <h5>Email: {user.email}</h5>
                <h5>Nome: {user.nome}</h5>
                <h5>Senha: {user.senha}</h5>
                <button value={idusuario} onClick={edicao}>Editar</button>
                <button value={idusuario} onClick={excluir}>Excluir</button>
                {componente}
            </div>

            <div className='historico-container'>
                <h2>Rodadas já Jogadas:</h2>

                {dados.length === 0 && <p>Nenhum histórico encontrado</p>}

                {dados.length > 0 && (
                    <table style={{ borderCollapse: "collapse", width: "100%", marginTop: "10px" }}>
                        <thead>
                            <tr style={{ backgroundColor: "#f2f2f2" }}>
                                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Rodada</th>
                                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
                                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Vidas</th>
                                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Temas corretos</th>
                                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Tempos</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[...dados]
                                .sort((a, b) => a.rodada_id - b.rodada_id)
                                .map((item, i) => {
                                    let t1 = Number(item.temp1);
                                    let t2 = Number(item.temp2);
                                    let t3 = Number(item.temp3);
                                    let tempoTexto;
                                    let stat;

                                    if (item.stat === "win") {
                                        stat = "Vitória!";
                                        tempoTexto = `Tempos: ${t1}s, ${t2}s, ${t3}s — Total: ${forma(t1 + t2 + t3)}s`;
                                    } else if (item.temp1 === 0 && (item.vida === 3 || item.vida === 2 || item.vida === 1)) {
                                        tempoTexto = "—";
                                        stat = "Derrota! Cuidado com o tempo!";
                                    } else if (item.temp1 === 0 && item.vida === 0) {
                                        tempoTexto = "—";
                                        stat = "Derrota! Perdeu todas as vidas!";
                                    } else {
                                        tempoTexto = `Primeiro acerto: ${item.temp1}s — Total: ${forma(t1 + t2 + t3)}s`;
                                        stat = "Derrota, mas quase!!";
                                    }

                                    return (
                                        <tr key={i}>
                                            <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>{item.rodada_id}</td>
                                            <td style={{ border: "1px solid #ccc", padding: "8px" }}>{stat}</td>
                                            <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>{item.vida}</td>
                                            <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>{item.tent}</td>
                                            <td style={{ border: "1px solid #ccc", padding: "8px" }}>{tempoTexto}</td>
                                        </tr>
                                    );
                                })}
                        </tbody>
                    </table>
                )}
            </div>

        </div>

    )
}

export default Historico;
