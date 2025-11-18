import { useState } from "react";

export default function Solicitacao() {
  const [tipoSolicitacao, setTipoSolicitacao] = useState("");
  const [motivo2via, setMotivo2via] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Solicitação enviada!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-6">
      <div className="bg-white shadow-xl p-8 rounded-2xl w-full max-w-xl border-t-8 border-red-600">
        <div className="flex justify-center mb-4">
          <div className="text-red-600 font-extrabold text-2xl tracking-wide">
            CW MOTORS
          </div>
        </div>

        <h1 className="text-2xl font-semibold text-red-700 text-center mb-6">
          Solicitação de Crachá
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-red-700 mb-1">
              Nome do colaborador
            </label>
            <input
              type="text"
              required
              className="w-full border border-red-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-red-700 mb-1">
              Matrícula
            </label>
            <input
              type="text"
              required
              className="w-full border border-red-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-red-700 mb-1">
              Permissão
            </label>
            <select
              className="w-full border border-red-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            >
              <option value="">Selecione</option>
              <option value="carro">Carro</option>
              <option value="moto">Moto</option>
              <option value="empilhadeira">Empilhadeira</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-red-700 mb-1">
              Tipo de solicitação
            </label>
            <select
              required
              className="w-full border border-red-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
              onChange={(e) => setTipoSolicitacao(e.target.value)}
            >
              <option value="">Selecione</option>
              <option value="1via">1ª Via</option>
              <option value="2via">2ª Via (perda/extravio)</option>
              <option value="troca">Troca</option>
            </select>
          </div>

          {tipoSolicitacao === "2via" && (
            <div>
              <label className="block text-sm font-medium text-red-700 mb-1">
                Justificativa da 2ª via
              </label>
              <textarea
                required
                className="w-full border border-red-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="Informe o motivo da solicitação..."
              />
            </div>
          )}

          {tipoSolicitacao === "2via" && (
            <div>
              <label className="block text-sm font-medium text-red-700 mb-1">
                Motivo da 2ª via
              </label>
              <select
                className="w-full border border-red-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
                onChange={(e) => setMotivo2via(e.target.value)}
              >
                <option value="">Selecione</option>
                <option value="perda">Perda</option>
                <option value="extravio">Extravio</option>
              </select>
            </div>
          )}

          {/* Upload de documento caso motivo seja extravio */}
          {tipoSolicitacao === "2via" && motivo2via === "extravio" && (
            <div>
              <label className="block text-sm font-medium text-red-700 mb-1">
                Documento que comprove extravio
              </label>
              <input
                type="file"
                required
                className="w-full border border-red-300 rounded-md p-2"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-red-700 mb-1">
              Foto do colaborador
            </label>
            <input
              type="file"
              required
              className="w-full border border-red-300 rounded-md p-2"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg transition-all"
          >
            Enviar Solicitação
          </button>
        </form>
      </div>
    </div>
  );
}
