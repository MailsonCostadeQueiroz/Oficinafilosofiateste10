import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Momento3Conclusao() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl mx-auto text-center bg-white rounded-lg shadow-lg p-12">
        <div className="mb-8">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Você concluiu esse momento da oficina!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Parabéns por completar o 3º Momento: Investigação
          </p>
        </div>

        <div className="bg-green-50 rounded-lg p-6 mb-8">
          <p className="text-gray-700 mb-4">
            Você investigou conceitos filosóficos de grandes pensadores e
            desenvolveu suas próprias considerações. Excelente trabalho!
          </p>
          <p className="text-gray-600 text-sm">
            Progresso: 75% completo
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            onClick={() => navigate("/momento4")}
            className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-lg text-lg"
          >
            Continuar para o 4º Momento →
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
