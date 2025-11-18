import { useState } from "react";

export default function RhSolicitacoes() {
  const [solicitacoes, setSolicitacoes] = useState([
    {
      id: 1,
      nome: "João Silva",
      matricula: "12345",
      tipo: "2ª Via - Extravio",
      permissao: "Carro",
      status: "Pendente",
    },
    {
      id: 2,
      nome: "Ana Souza",
      matricula: "88221",
      tipo: "1ª Via",
      permissao: "Empilhadeira",
      status: "Pendente",
    },
    {
      id: 3,
      nome: "Carlos Lima",
      matricula: "55128",
      tipo: "Troca",
      permissao: "Moto",
      status: "Aprovado",
    },
  ]);

  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("Todos");

  const [modalAberto, setModalAberto] = useState(false);
  const [acao, setAcao] = useState(null);
  const [idSelecionado, setIdSelecionado] = useState(null);
  const [justificativa, setJustificativa] = useState("");

  const abrirModal = (tipoAcao, id) => {
    setAcao(tipoAcao);
    setIdSelecionado(id);
    setJustificativa("");
    setModalAberto(true);
  };

  const confirmarAcao = () => {
    setSolicitacoes((prev) =>
      prev.map((s) =>
        s.id === idSelecionado
          ? {
              ...s,
              status: acao === "aprovar" ? "Aprovado" : "Reprovado",
              justificativa: acao === "reprovar" ? justificativa : undefined,
            }
          : s
      )
    );
    setModalAberto(false);
  };

  const filtradas = solicitacoes.filter((s) => {
    const atendeBusca =
      s.nome.toLowerCase().includes(busca.toLowerCase()) ||
      s.matricula.includes(busca);

    const atendeFiltro = filtro === "Todos" || s.status === filtro;

    return atendeBusca && atendeFiltro;
  });

  const totalPendentes = solicitacoes.filter(
    (s) => s.status === "Pendente"
  ).length;
  const totalAprovados = solicitacoes.filter(
    (s) => s.status === "Aprovado"
  ).length;
  const totalReprovados = solicitacoes.filter(
    (s) => s.status === "Reprovado"
  ).length;

  return (
    <div className="min-h-screen bg-red-50">
      {/* HEADER */}
      <header className="bg-white shadow-md p-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-red-700">
          RH | Solicitações de Crachá
        </h1>

        {/* <-- ESPAÇO PARA ÍCONE / LOGO --> */}
        <div style={{ width: "60px", height: "30px", background: "#eee" }}>
          <img src="cw_motors_logo.png" alt="logo" className="" />
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-8">
        {/* MÉTRICAS */}
        <div className="grid grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-5 rounded-xl shadow text-center border-t-4 border-yellow-500">
            <p className="text-xl font-bold text-yellow-600">
              {totalPendentes}
            </p>
            <p className="text-gray-600">Pendentes</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow text-center border-t-4 border-green-600">
            <p className="text-xl font-bold text-green-600">{totalAprovados}</p>
            <p className="text-gray-600">Aprovados</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow text-center border-t-4 border-red-600">
            <p className="text-xl font-bold text-red-600">{totalReprovados}</p>
            <p className="text-gray-600">Reprovados</p>
          </div>
        </div>

        {/* BUSCA E FILTRO */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center bg-white shadow p-2 rounded-md w-1/3">
            {/* <-- ESPAÇO PARA ÍCONE DE BUSCA --> */}
            <div
              style={{
                width: "18px",
                height: "18px",
                background: "#ddd",
                marginRight: "8px",
                borderRadius: "3px",
              }}
            ></div>

            <input
              type="text"
              placeholder="Buscar por nome ou matrícula"
              className="w-full outline-none"
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          <select
            className="bg-white shadow p-2 rounded-md border-red-300"
            onChange={(e) => setFiltro(e.target.value)}
          >
            <option value="Todos">Todos</option>
            <option value="Pendente">Pendentes</option>
            <option value="Aprovado">Aprovados</option>
            <option value="Reprovado">Reprovados</option>
          </select>
        </div>

        {/* TABELA */}
        <table className="w-full text-left bg-white shadow rounded-xl overflow-hidden">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-3">Colaborador</th>
              <th className="p-3">Matrícula</th>
              <th className="p-3">Tipo</th>
              <th className="p-3">Permissão</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Ações</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {filtradas.map((s) => (
              <tr key={s.id} className="hover:bg-red-50 transition">
                <td className="p-3">{s.nome}</td>
                <td className="p-3">{s.matricula}</td>
                <td className="p-3">{s.tipo}</td>
                <td className="p-3">{s.permissao}</td>
                <td className="p-3">{s.status}</td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => abrirModal("aprovar", s.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded-md mx-1 hover:bg-green-700 flex items-center gap-1 justify-center"
                  >
                    {/* <-- ESPAÇO PARA ÍCONE FUTURO --> */}
                    <span
                      style={{
                        width: "12px",
                        height: "12px",
                        background: "#ffffff33",
                        display: "inline-block",
                      }}
                    ></span>
                    Aprovar
                  </button>

                  <button
                    onClick={() => abrirModal("reprovar", s.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-md mx-1 hover:bg-red-700 flex items-center gap-1 justify-center"
                  >
                    {/* <-- ESPAÇO PARA ÍCONE FUTURO --> */}
                    <span
                      style={{
                        width: "12px",
                        height: "12px",
                        background: "#ffffff33",
                        display: "inline-block",
                      }}
                    ></span>
                    Reprovar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* MODAL */}
        {modalAberto && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-xl p-6 w-96">
              <h2 className="text-xl font-semibold text-red-700">
                {acao === "aprovar"
                  ? "Aprovar Solicitação"
                  : "Reprovar Solicitação"}
              </h2>

              {acao === "reprovar" && (
                <textarea
                  placeholder="Motivo da reprovação..."
                  className="w-full border p-2 rounded-md mt-3 focus:ring-2 focus:ring-red-600"
                  onChange={(e) => setJustificativa(e.target.value)}
                />
              )}

              <div className="flex justify-end gap-3 mt-5">
                <button
                  onClick={() => setModalAberto(false)}
                  className="bg-gray-300 px-3 py-1 rounded-md"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarAcao}
                  className="bg-red-600 text-white px-4 py-1 rounded-md hover:bg-red-700"
                >
                  Confirmar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="text-center text-gray-600 py-5 text-sm">
        Sistema de Solicitação de Crachá © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
