import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Momento1Conclusao() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl mx-auto text-center bg-white rounded-lg shadow-lg p-12">
        <div className="mb-8">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Você concluiu esse momento da oficina!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Parabéns por completar o 1º Momento: Sensibilização
          </p>
        </div>

        <div className="bg-pink-50 rounded-lg p-6 mb-8">
          <p className="text-gray-700 mb-4">
            Você refletiu sobre os vídeos, expressou seus sentimentos através de
            palavras e participou da discussão no Menti.com. Excelente trabalho!
          </p>
          <p className="text-gray-600 text-sm">
            Progresso: 25% completo
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            onClick={() => navigate("/momento2")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg"
          >
            Continuar para o 2º Momento →
          </Button>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="text-gray-700"
          >
            Voltar para Início
          </Button>
        </div>
      </div>
    </div>
  );
}
