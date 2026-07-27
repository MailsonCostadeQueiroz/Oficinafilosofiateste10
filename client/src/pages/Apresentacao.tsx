import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Apresentacao() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-6 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Apresentação</h1>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">
            O que é a oficina de filosofia?
          </h2>
          
          <p className="text-lg text-gray-700 leading-relaxed text-justify mb-6">
            As oficinas pedagógicas são estratégias importantes que combinam teoria e prática para promover o desenvolvimento de ações educativas de forma organizada. Nesse sentido, essa oficina de filosofia se traduz na inter-relação entre a educação, filosofia e tecnologia, produzindo conhecimento a partir de uma realidade concreta que é discutida.
          </p>

          {/* Imagem */}
          <div className="my-8 flex justify-center">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/xOIjRYwnHQkQIbhq.png"
              alt="Objetivo da Oficina"
              className="max-w-md rounded-lg shadow-md"
            />
          </div>

          <p className="text-base text-gray-600 italic text-center">
            Objetivos das oficinas pedagógicas visados nessa oficina de filosofia. Fonte: Polidorio, (2026).
          </p>
        </div>

        {/* Botão de Voltar */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg"
          >
            ← Voltar
          </Button>
        </div>
      </main>
    </div>
  );
}
