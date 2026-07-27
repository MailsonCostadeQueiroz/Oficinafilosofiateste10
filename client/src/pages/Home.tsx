import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import "./Home.css";

// Placeholder SVG para imagens
const PlaceholderImage = ({ alt }: { alt: string }) => (
  <svg className="w-16 h-16 rounded-full bg-gray-300" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="50" fill="#e5e7eb" />
    <text x="50" y="55" textAnchor="middle" fontSize="12" fill="#9ca3af">{alt.substring(0, 2)}</text>
  </svg>
);

export default function Home() {
  const [, navigate] = useLocation();
  const [showAnimation, setShowAnimation] = useState(false);
  const createOrUpdateStudentMutation = trpc.oficina.createOrUpdateStudent.useMutation();

 const studentName = sessionStorage.getItem("studentName");

useEffect(() => {
  if (!studentName) {
    navigate("/"); // Volta para o login se não tiver nome
  }
}, [studentName, navigate]);

if (!studentName) {
  return null; // Evita erros de renderização
}

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Oficina Interativa de Filosofia
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Metodologia de Silvio Gallo
          </p>
          <Button
            onClick={() => window.location.href = getLoginUrl()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg"
          >
            Fazer Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{
      backgroundImage: 'url(https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/OrcgAZFfltGCfRLp.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      {/* Header com Logo Centralizado */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto text-center">
          <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/ycbbcdcADBNXhLZw.png" alt="Símbolo" className="w-32 h-32 mx-auto mb-6 object-cover rounded-full shadow-lg" />
          <h1 className="text-4xl font-bold mb-2">Oficina de Filosofia</h1>
          <p className="text-xl text-blue-100">Reflexões sobre o uso e impacto da tecnologia na vida cotidiana</p>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-6xl mx-auto py-12 px-4 bg-white/90 rounded-lg shadow-lg mb-12">
        {/* Boas-vindas */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Bem-vindo, {user?.name}!
          </h2>
          <p className="text-lg text-gray-600">
            Prepare-se para uma jornada de reflexão filosófica sobre tecnologia e sociedade
          </p>
        </div>



        {/* Botões de Informação */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              Apresentação
            </h4>
            <p className="text-gray-600 mb-6">
              Conheça mais sobre a oficina e seus objetivos pedagógicos.
            </p>
            <Button
              onClick={() => navigate("/apresentacao")}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Saiba Mais →
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              Objetivo
            </h4>
            <p className="text-gray-600 mb-6">
              Entenda os objetivos e competências que serão desenvolvidas.
            </p>
            <Button
              onClick={() => navigate("/objetivo")}
              className="w-full bg-indigo-600 hover:bg-indigo-700"
            >
              Conhecer →
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              Iniciar a Oficina
            </h4>
            <p className="text-gray-600 mb-6">
              Comece sua jornada de aprendizado filosófico agora.
            </p>
            <Button
              onClick={() => navigate("/momento1")}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Começar →
            </Button>
          </div>
        </div>

        {/* Botões dos Momentos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              1º Momento: Sensibilização
            </h4>
            <p className="text-gray-600 mb-6">
              Desperte sua curiosidade através de vídeos e reflexões iniciais sobre o tema.
            </p>
            <Button
              onClick={() => navigate("/momento1")}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Iniciar →
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              2º Momento: Problematização
            </h4>
            <p className="text-gray-600 mb-6">
              Transforme suas impressões em questões filosóficas profundas.
            </p>
            <Button
              onClick={() => navigate("/momento2")}
              className="w-full bg-indigo-600 hover:bg-indigo-700"
            >
              Continuar →
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              3º Momento: Investigação
            </h4>
            <p className="text-gray-600 mb-6">
              Explore conceitos filosóficos de grandes pensadores.
            </p>
            <Button
              onClick={() => navigate("/momento3")}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              Explorar →
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              4º Momento: Conceituação
            </h4>
            <p className="text-gray-600 mb-6">
              Crie seu próprio conceito e manifesto digital.
            </p>
            <Button
              onClick={() => navigate("/momento4")}
              className="w-full bg-pink-600 hover:bg-pink-700"
            >
              Criar →
            </Button>
          </div>
        </div>

        {/* Painel do Professor */}
        {(user?.role === "admin" || user?.role === "professor") && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Painel do Professor
            </h3>
            <p className="text-gray-600 mb-6">
              Acesse o painel para visualizar respostas dos alunos, avaliar e atribuir notas.
            </p>
            <Button
              onClick={() => navigate("/professor")}
              className="bg-green-600 hover:bg-green-700"
            >
              Acessar Painel →
            </Button>
          </div>
        )}
      </main>

      {/* Footer com Filosofia */}
      <footer className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-4 text-center">
        <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/rfOAzUpQlpbnrdYG.png" alt="Filosofia" className="w-64 h-40 mx-auto object-cover rounded-lg shadow-lg" />
      </footer>
    </div>
  );
}
