import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Momento4Conclusao() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl mx-auto text-center bg-white rounded-lg shadow-lg p-12">
        <div className="mb-8">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Parabéns! Você concluiu a oficina!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Você completou todos os 4 momentos da oficina de filosofia
          </p>
        </div>

        <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Resumo da sua jornada:
          </h2>
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                <strong>1º Momento:</strong> Sensibilização - Você refletiu
                sobre os vídeos
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                <strong>2º Momento:</strong> Problematização - Você respondeu
                questões críticas
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                <strong>3º Momento:</strong> Investigação - Você explorou
                conceitos filosóficos
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                <strong>4º Momento:</strong> Conceituação - Você criou seu
                manifesto digital
              </span>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-600">
          <p className="text-gray-700 text-lg">
            Obrigado por participar desta oficina! Suas respostas e reflexões
            foram registradas e serão avaliadas pelo professor.
          </p>
        </div>

        <p className="text-gray-600 text-sm mb-8">
          Progresso: 100% completo
        </p>

        <div className="flex flex-col gap-4">
          <Button
            onClick={() => navigate("/conclusao")}
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-3 rounded-lg text-lg font-semibold"
          >
            Obter Certificado
          </Button>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg text-lg"
          >
            Voltar para Início
          </Button>
        </div>
      </div>
    </div>
  );
}
