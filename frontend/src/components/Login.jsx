import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [redirect, setRedirect] = useState(false);

  const realizarLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Preencha usuário e senha.");
      return;
    }

    try {
      await axios.post("/users/login", {
        email,
        password,
      });

      alert("Login realizado!");
      setRedirect(true);
    } catch (error) {
      alert(`Erro no login: ${error.response.data}`);
    }
  };

  if (redirect) return <Navigate to="/solicitacao" />;

  return (
    <div className="min-h-screen bg-red-50 flex items-center">
      {/* LADO ESQUERDO – TEXTO + IMAGEM */}
      <div className="hidden md:flex w-1/2 flex-col items-center justify-center p-10">
        <div className="flex items-center justify-center">
          <img src="initial.png" alt="" className="w-10/12" />
        </div>
      </div>

      {/* LADO DIREITO – LOGIN */}
      <div className="w-full md:w-1/2 flex justify-center p-6">
        <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8 border-t-8 border-red-600">
          <div className="flex justify-center mb-6">
            <img
              src="cw_motors_logo.png"
              alt="Logo"
              className="w-32 rounded-2xl"
            />
          </div>

          <h2 className="text-2xl font-bold text-red-700 text-center mb-8">
            Solicitações de Crachá
          </h2>

          <form onSubmit={realizarLogin} className="space-y-5">
            <div>
              <label className="block text-red-700 font-medium mb-1">
                Login
              </label>
              <input
                type="email"
                className="w-full border rounded-md p-2 outline-none"
                placeholder="Digite seu e-mail"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-red-700 font-medium mb-1">
                Senha
              </label>
              <input
                type="password"
                className="w-full border rounded-md p-2 outline-none"
                placeholder="Digite sua senha"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded-md font-semibold hover:bg-red-700 transition"
              onSubmit={realizarLogin}
            >
              Entrar
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-600">
            Esqueceu a senha?{" "}
            <span className="text-red-600 cursor-pointer hover:underline">
              <Link to={"/recover"} className="font-semibold underline">
                Clique para recuperar
              </Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
