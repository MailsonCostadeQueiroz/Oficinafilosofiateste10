import { useState } from "react";

interface ToolbarProps {
  onAddNote: (color: string) => void;
  onAddText: (type: "manuscrito" | "título" | "parágrafo") => void;
  onAddArrow: (direction: "up" | "down" | "left" | "right") => void;
  elementCount?: number;
  teseImageUrl?: string;
}

interface Tool {
  id: string;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  description: string;
  category: "blocos" | "textos" | "setas";
  action?: () => void;
}

export default function MentalMapToolbar({
  onAddNote,
  onAddText,
  onAddArrow,
  elementCount = 0,
  teseImageUrl,
}: ToolbarProps) {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<number>(0);

  const colors = [
    { name: "Amarelo", hex: "#FFE135", bg: "from-yellow-100 to-yellow-200" },
    { name: "Rosa", hex: "#FF69B4", bg: "from-pink-100 to-pink-200" },
    { name: "Azul", hex: "#0098DA", bg: "from-blue-100 to-blue-200" },
    { name: "Verde", hex: "#90EE90", bg: "from-green-100 to-green-200" },
    { name: "Roxo", hex: "#DDA0DD", bg: "from-purple-100 to-purple-200" },
  ];

  const tools: Tool[] = [
    {
      id: "note",
      label: "Bloco de Notas",
      icon: "📝",
      color: "#FFE135",
      bgColor: "from-yellow-50 to-yellow-100",
      description: "Blocos coloridos",
      category: "blocos",
    },
    {
      id: "manuscrito",
      label: "Manuscrito",
      icon: "✏️",
      color: "#FF5555",
      bgColor: "from-red-50 to-red-100",
      description: "Estilo manuscrito",
      category: "textos",
      action: () => onAddText("manuscrito"),
    },
    {
      id: "titulo",
      label: "Título",
      icon: "📄",
      color: "#0098DA",
      bgColor: "from-blue-50 to-blue-100",
      description: "Títulos destacados",
      category: "textos",
      action: () => onAddText("título"),
    },
    {
      id: "paragrafo",
      label: "Parágrafo",
      icon: "📋",
      color: "#90EE90",
      bgColor: "from-green-50 to-green-100",
      description: "Formato parágrafo",
      category: "textos",
      action: () => onAddText("parágrafo"),
    },
    {
      id: "arrow-up",
      label: "↑",
      icon: "⬆️",
      color: "#9B59B6",
      bgColor: "from-purple-50 to-purple-100",
      description: "Seta para cima",
      category: "setas",
      action: () => onAddArrow("up"),
    },
    {
      id: "arrow-down",
      label: "↓",
      icon: "⬇️",
      color: "#9B59B6",
      bgColor: "from-purple-50 to-purple-100",
      description: "Seta para baixo",
      category: "setas",
      action: () => onAddArrow("down"),
    },
    {
      id: "arrow-left",
      label: "←",
      icon: "⬅️",
      color: "#9B59B6",
      bgColor: "from-purple-50 to-purple-100",
      description: "Seta para esquerda",
      category: "setas",
      action: () => onAddArrow("left"),
    },
    {
      id: "arrow-right",
      label: "→",
      icon: "➡️",
      color: "#9B59B6",
      bgColor: "from-purple-50 to-purple-100",
      description: "Seta para direita",
      category: "setas",
      action: () => onAddArrow("right"),
    },
  ];

  const blocos = tools.filter((t) => t.category === "blocos");
  const textos = tools.filter((t) => t.category === "textos");
  const setas = tools.filter((t) => t.category === "setas");

  return (
    <div className="mb-4 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-lg shadow-md p-4 border border-purple-200">
      {/* Imagem Tese */}
      {teseImageUrl && (
        <div className="mb-4 flex justify-center">
          <img
            src={teseImageUrl}
            alt="Dialética - Tese, Antítese, Síntese"
            className="max-w-xs h-auto rounded-lg shadow-md border border-purple-300"
          />
        </div>
      )}

      {/* Header com Título e Contador */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🎨 Ferramentas do Mapa Mental
          </h3>
          <p className="text-xs text-gray-600 mt-0.5">
            Clique nos ícones para adicionar elementos
          </p>
        </div>
        <div className="bg-white rounded-full px-3 py-1 shadow-sm border border-purple-300">
          <p className="text-sm font-bold text-purple-600">
            {elementCount} elementos
          </p>
        </div>
      </div>

      {/* Preview de Cores - Reduzido */}
      <div className="mb-3 p-3 bg-white rounded-lg border border-purple-200">
        <p className="text-xs font-semibold text-gray-700 mb-2">
          Cores:
        </p>
        <div className="flex gap-2 flex-wrap">
          {colors.map((color, index) => (
            <button
              key={index}
              onClick={() => setSelectedColor(index)}
              className={`
                w-8 h-8 rounded-full shadow-sm transition-all duration-200
                ${
                  selectedColor === index
                    ? "ring-3 ring-offset-1 ring-purple-500 scale-110"
                    : "hover:scale-105"
                }
              `}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Grid com todas as ferramentas */}
      <div className="space-y-2">
        {/* Seção de Blocos */}
        <div>
          <h4 className="text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
            <span>📦</span> Blocos
          </h4>
          <div className="grid grid-cols-1 gap-2">
            {blocos.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  if (tool.id === 'note') {
                    onAddNote(colors[selectedColor].hex);
                  } else {
                    tool.action?.();
                  }
                }}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                className={`
                  relative group p-2 rounded-md transition-all duration-200
                  bg-gradient-to-br ${tool.bgColor}
                  border border-yellow-300 hover:border-yellow-500
                  ${
                    hoveredTool === tool.id
                      ? "scale-102 shadow-lg shadow-yellow-300/30"
                      : "shadow-sm"
                  }
                `}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{tool.icon}</span>
                  <div className="text-left">
                    <p className="font-bold text-gray-800 text-sm">{tool.label}</p>
                    <p className="text-xs text-gray-600">{tool.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Seção de Textos */}
        <div>
          <h4 className="text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
            <span>✍️</span> Textos
          </h4>
          <div className="grid grid-cols-3 gap-2">
            {textos.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  tool.action?.();
                }}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                className={`
                  relative group p-2 rounded-md transition-all duration-200
                  bg-gradient-to-br ${tool.bgColor}
                  border border-blue-300 hover:border-blue-500
                  ${
                    hoveredTool === tool.id
                      ? "scale-102 shadow-lg shadow-blue-300/30"
                      : "shadow-sm"
                  }
                `}
              >
                <div className="text-center">
                  <p className="text-lg mb-0.5">{tool.icon}</p>
                  <p className="font-bold text-gray-800 text-xs">{tool.label}</p>
                  <p className="text-xs text-gray-600">{tool.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Seção de Setas */}
        <div>
          <h4 className="text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
            <span>🔗</span> Setas
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {setas.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  tool.action?.();
                }}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                className={`
                  relative group p-2 rounded-md transition-all duration-200
                  bg-gradient-to-br ${tool.bgColor}
                  border border-purple-300 hover:border-purple-500
                  ${
                    hoveredTool === tool.id
                      ? "scale-105 shadow-lg shadow-purple-300/30"
                      : "shadow-sm"
                  }
                `}
              >
                <div className="text-center">
                  <p className="text-lg">{tool.icon}</p>
                  <p className="font-bold text-gray-800 text-xs mt-0.5">
                    {tool.label}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CSS para animações */}
      <style>{`
        @keyframes popIn {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-pop {
          animation: popIn 0.3s ease-out;
        }

        .scale-102 {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}
