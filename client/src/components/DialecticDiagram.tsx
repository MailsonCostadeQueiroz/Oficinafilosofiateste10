import { useState } from "react";

interface DialecticElement {
  title: string;
  description: string;
  color: string;
  bgColor: string;
}

const dialecticData: DialecticElement[] = [
  {
    title: "TESE",
    description: "Ideia inicial ou ponto de vista",
    color: "#0098DA",
    bgColor: "from-blue-50 to-blue-100",
  },
  {
    title: "ANTÍTESE",
    description: "Oposição ou contradição à tese",
    color: "#1F2937",
    bgColor: "from-gray-50 to-gray-100",
  },
  {
    title: "SÍNTESE",
    description: "Junção das ideias em nova conclusão",
    color: "#059669",
    bgColor: "from-green-50 to-green-100",
  },
];

export default function DialecticDiagram() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="mb-8 w-full">
      {/* Título */}
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-2">
          A Dialética
        </h3>
        <p className="text-gray-600">
          Clique nos elementos para saber mais sobre cada etapa
        </p>
      </div>

      {/* Diagrama Principal */}
      <div className="flex justify-center items-stretch gap-8 mb-8 flex-wrap">
        {dialecticData.map((element, index) => (
          <div key={index} className="flex flex-col items-center justify-start">
            {/* Card Principal */}
            <div
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
              className={`
                relative w-56 h-48 rounded-xl shadow-lg cursor-pointer
                transition-all duration-300 transform
                ${hoveredIndex === index ? "scale-105 shadow-2xl" : "scale-100"}
                ${activeIndex === index ? "ring-4 ring-yellow-400" : ""}
                bg-gradient-to-br ${element.bgColor}
                border-2 border-gray-300 hover:border-gray-500
              `}
            >
              {/* Conteúdo */}
              <div className="h-full flex flex-col justify-between p-6">
                {/* Título */}
                <div>
                  <h4
                    className="text-2xl font-bold mb-2"
                    style={{ color: element.color }}
                  >
                    {element.title}
                  </h4>
                  <p className="text-sm text-gray-600 font-medium">
                    {element.description}
                  </p>
                </div>

                {/* Indicador de Clique */}
                <div className="text-xs text-gray-500 text-center">
                  {activeIndex === index ? "✓ Expandido" : "Clique para expandir"}
                </div>
              </div>

              {/* Efeito de Borda Animada */}
              {hoveredIndex === index && (
                <div
                  className="absolute inset-0 rounded-xl border-2 border-transparent animate-pulse"
                  style={{
                    borderColor: element.color,
                    animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                  }}
                />
              )}
            </div>

            {/* Seta para próximo elemento */}
            {index < dialecticData.length - 1 && (
              <div className="my-4 text-3xl text-gray-400 animate-bounce">
                ↓
              </div>
            )}
            {/* Seta após SÍNTESE */}
            {index === dialecticData.length - 1 && (
              <div className="my-4 text-3xl text-gray-400 animate-bounce">
                ↓
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Painel de Detalhes Expandido */}
      {activeIndex !== null && (
        <div
          className={`
            mt-8 p-6 rounded-xl shadow-lg border-l-4
            bg-gradient-to-r ${dialecticData[activeIndex].bgColor}
            animate-fadeIn max-w-2xl mx-auto
          `}
          style={{ borderLeftColor: dialecticData[activeIndex].color }}
        >
          <div className="flex-1">
            <h4
              className="text-2xl font-bold mb-3"
              style={{ color: dialecticData[activeIndex].color }}
            >
              {dialecticData[activeIndex].title}
            </h4>

            {/* Descrições Detalhadas */}
            {activeIndex === 0 && (
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>O que é:</strong> A tese é a ideia inicial, o ponto
                  de partida de um argumento ou pensamento.
                </p>
                <p>
                  <strong>Exemplo:</strong> "A tecnologia é benéfica para a
                  sociedade"
                </p>
                <p className="text-sm italic text-gray-600">
                  É o primeiro momento do pensamento dialético, onde
                  apresentamos uma proposição ou ideia.
                </p>
              </div>
            )}

            {activeIndex === 1 && (
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>O que é:</strong> A antítese é a contradição ou
                  oposição à tese, apresentando um ponto de vista contrário.
                </p>
                <p>
                  <strong>Exemplo:</strong> "A tecnologia pode ser prejudicial
                  para a sociedade"
                </p>
                <p className="text-sm italic text-gray-600">
                  Neste momento, questionamos e analisamos criticamente a tese
                  original.
                </p>
              </div>
            )}

            {activeIndex === 2 && (
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>O que é:</strong> A síntese é a conclusão que une
                  elementos da tese e antítese em uma nova perspectiva.
                </p>
                <p>
                  <strong>Exemplo:</strong> "A tecnologia é uma ferramenta
                  que pode ser benéfica ou prejudicial, dependendo de como é
                  usada"
                </p>
                <p className="text-sm italic text-gray-600">
                  Aqui chegamos a uma compreensão mais profunda e equilibrada
                  do tema.
                </p>
              </div>
            )}

            <button
              onClick={() => setActiveIndex(null)}
              className="mt-4 text-sm text-gray-600 hover:text-gray-800 underline"
            >
              Fechar detalhes
            </button>
          </div>
        </div>
      )}

      {/* CSS para animações */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}
