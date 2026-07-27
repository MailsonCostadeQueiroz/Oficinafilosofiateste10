import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Objetivo() {
  const [, navigate] = useLocation();

  const objetivos = [
    "Colaborar com o processo de ensino-aprendizagem no componente curricular de filosofia;",
    "Utilizar ferramentas tecnológicas didáticas, afim de tornar o ensino mais dinâmico e interativo;",
    "Estimular o desenvolvimento do pensamento crítico do aluno sobre o uso da tecnologia e suas implicações;",
    "Contemplar a habilidade da ABNNCC: (EM13CHS101) Analisar o mundo social, cultural e digital, incluindo o meio técnico-científico-informacional, utilizando conhecimentos de Filosofia para problematizar a ética, a liberdade e a técnica, promovendo uma reflexão crítica sobre os impactos da tecnologia na sociedade contemporânea."
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-6 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Objetivo</h1>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">
            Objetivos da Oficina
          </h2>
          
          <div className="space-y-4">
            {objetivos.map((objetivo, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-bold">
                    {index + 1}
                  </div>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed text-justify pt-1">
                  {objetivo}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <p className="text-sm text-gray-600 italic">
              Esses objetivos estão alinhados com as diretrizes pedagógicas contemporâneas e buscam desenvolver competências essenciais para o século XXI, integrando tecnologia, pensamento crítico e reflexão filosófica.
            </p>
          </div>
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
