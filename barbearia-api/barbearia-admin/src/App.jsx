
import { useEffect, useState } from "react";

import {
  CalendarDays,
  Scissors,
  Trophy,
  Users,
  RefreshCw,
  Trash2,
  Search,
  LockKeyhole,
  LogOut,
  Eye,
  EyeOff,
} from "lucide-react";

import api from "./services/api";
import "./index.css";

function App() {
  // LOGIN
  const [autenticado, setAutenticado] = useState(
    () => Boolean(sessionStorage.getItem("adminToken"))
  );

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erroLogin, setErroLogin] = useState("");
  const [entrando, setEntrando] = useState(false);

  // AGENDAMENTOS
  const [agendamentos, setAgendamentos] = useState([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  // REALIZAR LOGIN
  async function fazerLogin(e) {
    e.preventDefault();

    try {
      setEntrando(true);
      setErroLogin("");

      const resposta = await api.post("/admin/login", {
        email,
        senha,
      });

      if (resposta.data.success) {
        sessionStorage.setItem(
          "adminToken",
          resposta.data.token
        );

        sessionStorage.setItem(
          "adminNome",
          resposta.data.administrador.nome
        );

        setAutenticado(true);
        setSenha("");
      } else {
        setErroLogin("E-mail ou senha incorretos.");
      }
    } catch (error) {
      console.error(error);

      setErroLogin(
        error.response?.data?.mensagem ||
        "Não foi possível realizar o login. Verifique a API."
      );
    } finally {
      setEntrando(false);
    }
  }

  // SAIR DO SISTEMA
  function sair() {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminNome");

    setAutenticado(false);
    setAgendamentos([]);
    setEmail("");
    setSenha("");
    setErroLogin("");
  }

  // CARREGAR AGENDAMENTOS
  async function carregarAgendamentos() {
    try {
      setCarregando(true);
      setErro("");

      const resposta = await api.get("/agendamentos");

      setAgendamentos(resposta.data);
    } catch (error) {
      console.error(error);
      setErro("Não foi possível carregar os agendamentos.");
    } finally {
      setCarregando(false);
    }
  }

  // CANCELAR AGENDAMENTO
  async function cancelarAgendamento(id) {
    const confirmar = window.confirm(
      "Deseja realmente cancelar este agendamento?"
    );

    if (!confirmar) return;

    try {
      await api.delete(`/agendamentos/${id}`);
      await carregarAgendamentos();
    } catch (error) {
      console.error(error);
      alert("Erro ao cancelar agendamento.");
    }
  }

  // CARREGAR DADOS QUANDO ENTRAR NO DASHBOARD
  useEffect(() => {
    if (autenticado) {
      carregarAgendamentos();
    }
  }, [autenticado]);

  // CALCULAR ESTATÍSTICAS
  const servicos = {};
  const profissionais = {};

  agendamentos.forEach((item) => {
    const servico = item.servico || "Não informado";
    const barbeiro = item.barbeiro || "Não informado";

    servicos[servico] = (servicos[servico] || 0) + 1;

    profissionais[barbeiro] =
      (profissionais[barbeiro] || 0) + 1;
  });

  const servicoMaisMarcado = Object.entries(servicos)
    .sort((a, b) => b[1] - a[1])[0];

  const profissionalDestaque = Object.entries(profissionais)
    .sort((a, b) => b[1] - a[1])[0];

  // PESQUISAR CLIENTE
  const listaFiltrada = agendamentos.filter((item) =>
    (item.cliente || "")
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  // FORMATAR DATA
  function formatarData(data) {
    if (!data) return "-";

    if (
      typeof data === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(data)
    ) {
      const [ano, mes, dia] = data.split("-");
      return `${dia}/${mes}/${ano}`;
    }

    const dataFormatada = new Date(data);

    if (isNaN(dataFormatada.getTime())) return data;

    return dataFormatada.toLocaleDateString("pt-BR", {
      timeZone: "UTC",
    });
  }

  // =====================================
  // TELA DE LOGIN
  // =====================================

  if (!autenticado) {
    return (
      <div className="login-screen">
        <div className="login-card">

          <div className="login-logo">
            <Scissors size={38} />
          </div>

          <h1>
            BARBER<span>TECH</span>
          </h1>

          <p className="login-subtitle">
            PAINEL ADMINISTRATIVO
          </p>

          <div className="login-divider"></div>

          <h2>Bem-vindo de volta!</h2>

          <p className="login-description">
            Entre com suas credenciais para acessar o sistema.
          </p>

          <form onSubmit={fazerLogin}>

            <label htmlFor="email">E-mail</label>

            <div className="login-input">
              <Users size={18} />

              <input
                id="email"
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label htmlFor="senha">Senha</label>

            <div className="login-input">
              <LockKeyhole size={18} />

              <input
                id="senha"
                type={mostrarSenha ? "text" : "password"}
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                title={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
              >
                {mostrarSenha ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {erroLogin && (
              <p className="login-error">{erroLogin}</p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={entrando}
            >
              {entrando ? "ENTRANDO..." : "ENTRAR NO SISTEMA"}
            </button>

          </form>

          <p className="login-footer">
            <LockKeyhole size={14} />
            Acesso exclusivo para administradores
          </p>

        </div>
      </div>
    );
  }

  // =====================================
  // DASHBOARD ADMINISTRATIVO
  // =====================================

  return (
    <div className="app">

      {/* MENU LATERAL */}
      <aside className="sidebar">

        <div className="logo">
          <Scissors size={30} />

          <h2>
            BARBER<span>TECH</span>
          </h2>
        </div>

        <div className="menu">

          <p className="menu-title">MENU PRINCIPAL</p>

          <div className="menu-item active">
            <CalendarDays size={19} />
            Dashboard
          </div>

          <button
  type="button"
  className="menu-item"
  onClick={() =>
    document.getElementById("agendamentos")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
>
  <Users size={19} />
  Agendamentos
</button>

        </div>

        <div className="sidebar-footer">
          <span className="status-dot"></span>
          Sistema administrativo
        </div>

      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="main">

        {/* CABEÇALHO */}
        <header className="header">

          <div>
            <h1>Dashboard</h1>

            <p>
              Visão geral dos agendamentos da barbearia
            </p>
          </div>

          <div className="header-actions">

            <button
              className="refresh-button"
              onClick={carregarAgendamentos}
            >
              <RefreshCw size={17} />
              Atualizar
            </button>

            <button
              className="logout-button"
              onClick={sair}
            >
              <LogOut size={17} />
              Sair
            </button>

          </div>

        </header>

        {/* CARDS DE ESTATÍSTICAS */}
        <section className="cards">

          <div className="card">

            <div className="card-icon">
              <CalendarDays />
            </div>

            <p>Total de agendamentos</p>

            <h2>{agendamentos.length}</h2>

          </div>

          <div className="card">

            <div className="card-icon">
              <Scissors />
            </div>

            <p>Serviço mais marcado</p>

            <h2>
              {servicoMaisMarcado?.[0] || "-"}
            </h2>

            <small>
              {servicoMaisMarcado
                ? `${servicoMaisMarcado[1]} agendamentos`
                : "Sem registros"}
            </small>

          </div>

          <div className="card">

            <div className="card-icon">
              <Trophy />
            </div>

            <p>Profissional destaque</p>

            <h2>
              {profissionalDestaque?.[0] || "-"}
            </h2>

            <small>
              {profissionalDestaque
                ? `${profissionalDestaque[1]} agendamentos`
                : "Sem registros"}
            </small>

          </div>

        </section>

        {/* TABELA DE AGENDAMENTOS */}
        <section className="content-card" id="agendamentos">

          <div className="section-header">

            <div>
              <h2>Agendamentos dos clientes</h2>

              <p>
                Todos os horários registrados no aplicativo
              </p>
            </div>

            <div className="search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Pesquisar cliente..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>

          </div>

          {carregando ? (

            <p className="message">
              Carregando agendamentos...
            </p>

          ) : erro ? (

            <p className="error">{erro}</p>

          ) : listaFiltrada.length === 0 ? (

            <p className="message">
              Nenhum agendamento encontrado.
            </p>

          ) : (

            <div className="table-container">

              <table>

                <thead>
                  <tr>
                    <th>CLIENTE</th>
                    <th>SERVIÇO</th>
                    <th>PROFISSIONAL</th>
                    <th>DATA</th>
                    <th>HORÁRIO</th>
                    <th>AÇÃO</th>
                  </tr>
                </thead>

                <tbody>

                  {listaFiltrada.map((item, index) => (

                    <tr key={item.id ?? index}>

                      <td className="client-name">
                        {item.cliente || "-"}
                      </td>

                      <td>{item.servico || "-"}</td>

                      <td>{item.barbeiro || "-"}</td>

                      <td>{formatarData(item.data)}</td>

                      <td>{item.horario || "-"}</td>

                      <td>
                        <button
                          className="delete-button"
                          title="Cancelar agendamento"
                          onClick={() =>
                            cancelarAgendamento(item.id)
                          }
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>

        {/* ESTATÍSTICAS INFERIORES */}
        <section className="statistics">

          {/* SERVIÇOS MAIS MARCADOS */}
          <div className="content-card">

            <h2>Serviços mais marcados</h2>

            {Object.entries(servicos)
              .sort((a, b) => b[1] - a[1])
              .map(([nome, quantidade]) => {

                const maior = Math.max(
                  ...Object.values(servicos),
                  1
                );

                return (
                  <div className="stat-item" key={nome}>

                    <div className="stat-label">
                      <span>{nome}</span>
                      <strong>{quantidade}</strong>
                    </div>

                    <div className="progress">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${(quantidade / maior) * 100}%`,
                        }}
                      />
                    </div>

                  </div>
                );
              })}

            {Object.keys(servicos).length === 0 && (
              <p className="message">
                Sem dados disponíveis.
              </p>
            )}

          </div>

          {/* PROFISSIONAIS */}
          <div className="content-card">

            <h2>Profissionais com mais cortes</h2>

            {Object.entries(profissionais)
              .sort((a, b) => b[1] - a[1])
              .map(([nome, quantidade]) => {

                const maior = Math.max(
                  ...Object.values(profissionais),
                  1
                );

                return (
                  <div className="stat-item" key={nome}>

                    <div className="stat-label">
                      <span>{nome}</span>
                      <strong>{quantidade}</strong>
                    </div>

                    <div className="progress">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${(quantidade / maior) * 100}%`,
                        }}
                      />
                    </div>

                  </div>
                );
              })}

            {Object.keys(profissionais).length === 0 && (
              <p className="message">
                Sem dados disponíveis.
              </p>
            )}

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;
