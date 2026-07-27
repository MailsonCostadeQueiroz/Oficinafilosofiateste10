import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import DialecticDiagram from "@/components/DialecticDiagram";
import MentalMapToolbar from "@/components/MentalMapToolbar";

interface MapElement {
  id: string;
  type: "note" | "text" | "arrow";
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  fontSize?: string;
  direction?: "up" | "down" | "left" | "right";
}

export default function Momento4() {
  const [, navigate] = useLocation();
  const [elements, setElements] = useState<MapElement[]>([]);
  const [loading, setLoading] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const saveResponseMutation = trpc.oficina.saveResponse.useMutation();
  const saveMentalMapMutation = trpc.oficina.saveMentalMap.useMutation();
  const updateProgressMutation = trpc.oficina.updateProgress.useMutation();

  const colors = ["#FFE135", "#FF69B4", "#0098DA", "#90EE90", "#DDA0DD"];
  const fontSizes = ["manuscrito", "título", "parágrafo"];
  const textColors = ["#FF0000", "#0000FF", "#00AA00", "#FFAA00", "#FF6600"];

  const addNote = (selectedColor: string) => {
    const newNote: MapElement = {
      id: `note-${Date.now()}`,
      type: "note",
      content: "Nova nota",
      x: Math.random() * 300,
      y: Math.random() * 300,
      width: 120,
      height: 100,
      color: selectedColor,
    };
    setElements([...elements, newNote]);
  };

  const addText = (fontSize: string) => {
    const newText: MapElement = {
      id: `text-${Date.now()}`,
      type: "text",
      content: "Novo texto",
      x: Math.random() * 300,
      y: Math.random() * 300,
      width: 150,
      height: 60,
      fontSize: fontSize,
      color: textColors[Math.floor(Math.random() * textColors.length)],
    };
    setElements([...elements, newText]);
  };

  const addArrow = (direction: "up" | "down" | "left" | "right") => {
    const newArrow: MapElement = {
      id: `arrow-${Date.now()}`,
      type: "arrow",
      content: direction === "up" ? "↑" : direction === "down" ? "↓" : direction === "left" ? "←" : "→",
      x: Math.random() * 300,
      y: Math.random() * 300,
      width: 40,
      height: 40,
      direction: direction,
    };
    setElements([...elements, newArrow]);
  };

  const updateElement = (id: string, updates: Partial<MapElement>) => {
    setElements(
      elements.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const deleteElement = (id: string) => {
    setElements(elements.filter((el) => el.id !== id));
  };

  const handleMouseDown = (e: React.MouseEvent, elementId: string) => {
    const target = e.target as HTMLElement;
    
    // Verificar se clicou no botão de deletar
    if (target.closest('button')) {
      return;
    }

    // Permitir movimento mesmo quando contentEditable está ativo
    // Usar Ctrl/Cmd + Click para mover enquanto edita
    const isContentEditable = target.contentEditable === 'true' || target.closest('[contenteditable]');
    if (isContentEditable && !e.ctrlKey && !e.metaKey) {
      return;
    }

    e.preventDefault();
    const element = elements.find((el) => el.id === elementId);
    if (!element) return;

    const rect = mapContainerRef.current?.getBoundingClientRect();
    if (!rect) return;

    setDraggingId(elementId);
    setDragOffset({
      x: e.clientX - rect.left - element.x,
      y: e.clientY - rect.top - element.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingId || !mapContainerRef.current) return;

    const rect = mapContainerRef.current.getBoundingClientRect();
    const newX = Math.max(0, e.clientX - rect.left - dragOffset.x);
    const newY = Math.max(0, e.clientY - rect.top - dragOffset.y);

    updateElement(draggingId, { x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  const handleProsseguir = async () => {
    if (elements.length === 0) {
      toast.error("Por favor, adicione elementos ao mapa mental!");
      return;
    }

    setLoading(true);
    try {
      // Salvar mapa mental
      await saveMentalMapMutation.mutateAsync({
        mapData: JSON.stringify(elements),
studentName: studentName,
      });

      // Salvar resposta do 4º momento
      await saveResponseMutation.mutateAsync({
        moment: "4",
        responseText: JSON.stringify({
          mapElements: elements,
          timestamp: new Date().toISOString(),
        }),
studentName: studentName,
      });

      // Atualizar progresso
      await updateProgressMutation.mutateAsync({
        moment4Completed: 1,
studentName: studentName,
      });

      toast.success("Mapa mental salvo!");
      navigate("/momento4-padlet");
    } catch (error) {
      toast.error("Erro ao salvar mapa mental. Tente novamente.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              4º Momento: Conceituação e Produção Coletiva
            </h2>
            <span className="text-sm font-semibold text-gray-600">87.5%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-cyan-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "87.5%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-lg text-gray-700 mb-8">
            Você já não é mais o mesmo de quando entrou aqui! Agora vamos
            sintetizar e organizar todo o nosso aprendizado dessa oficina.
            Convidamos você a produzir um manifesto digital, onde será
            necessário expressar suas ideias sobre como a tecnologia deveria
            ser utilizada na escola e no meio social.
          </p>

          {/* Diagrama Interativo da Dialética */}
          <DialecticDiagram />

          {/* Link sobre Dialética */}
          <div className="mb-8 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="text-gray-700">
              Para maior detalhamento sobre a dialética acesse:{" "}
              <a
                href="https://flaylosofia.blogspot.com/2017/06/o-que-e-dialetica-dialetica-e.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-semibold underline"
              >
                clique aqui
              </a>
              .
            </p>
          </div>

          {/* Toolbar Interativa do Mapa Mental */}
          <MentalMapToolbar
            onAddNote={addNote}
            onAddText={addText}
            onAddArrow={addArrow}
            elementCount={elements.length}
            teseImageUrl="/tese_.png"
          />

          {/* Instruções */}
          <div className="mb-6 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
            <p className="text-gray-700 text-sm">
              <strong>💡 Dica:</strong> Clique e arraste os blocos para movimentá-los. Para editar o texto, clique dentro do bloco. Se precisar mover enquanto edita, mantenha Ctrl (ou Cmd no Mac) pressionado.
            </p>
          </div>

          {/* Área do Mapa Mental */}
          <div
            ref={mapContainerRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="relative w-full border-2 border-purple-300 rounded-lg p-4 min-h-96 select-none overflow-hidden"
            style={{
              minHeight: "600px",
              userSelect: "none",
              background: `
                linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(168, 85, 247, 0.05) 50%, rgba(236, 72, 153, 0.05) 100%),
                repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 39px,
                  rgba(200, 200, 200, 0.1) 39px,
                  rgba(200, 200, 200, 0.1) 40px
                ),
                repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 39px,
                  rgba(200, 200, 200, 0.1) 39px,
                  rgba(200, 200, 200, 0.1) 40px
                )
              `,
            }}
          >
            {/* Divisões das Seções */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Linha vertical esquerda */}
              <div className="absolute left-1/3 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-purple-300 to-transparent opacity-30" />
              {/* Linha vertical direita */}
              <div className="absolute left-2/3 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-purple-300 to-transparent opacity-30" />
            </div>

            {/* Labels das Colunas com Design Melhorado */}
            <div className="absolute top-4 left-4 pointer-events-none">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💡</span>
                <div>
                  <p className="text-lg font-bold text-blue-600">TESE</p>
                  <p className="text-xs text-blue-500">Ideia inicial</p>
                </div>
              </div>
            </div>
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 pointer-events-none">
              <div className="flex flex-col items-center gap-1">
                <span className="text-2xl">🔍</span>
                <div className="text-center">
                  <p className="text-lg font-bold text-orange-600">ANTÍTESE</p>
                  <p className="text-xs text-orange-500">Oposição</p>
                </div>
              </div>
            </div>
            <div className="absolute top-4 right-4 pointer-events-none">
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">SÍNTESE</p>
                  <p className="text-xs text-green-500">Conclusão</p>
                </div>
                <span className="text-2xl">🎯</span>
              </div>
            </div>

            {/* Elementos do Mapa */}
            {elements.map((element) => (
              <div
                key={element.id}
                onMouseDown={(e) => handleMouseDown(e, element.id)}
                className="absolute cursor-grab active:cursor-grabbing group hover:shadow-2xl hover:scale-105 transition-all duration-200 animate-pop"
                style={{
                  left: `${element.x}px`,
                  top: `${element.y}px`,
                  width: `${element.width}px`,
                  height: `${element.height}px`,
                  userSelect: "none",
                }}
              >
                {element.type === "note" && (
                  <div
                    className="w-full h-full rounded-lg shadow-lg p-2 text-sm text-gray-900 border-2 border-gray-400 overflow-auto hover:border-purple-500 hover:shadow-purple-300/50 transition-all duration-200"
                    style={{
                      backgroundColor: element.color,
                      resize: "both",
                      boxShadow: `0 0 15px ${element.color}80`,
                    }}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateElement(element.id, {
                        content: e.currentTarget.textContent || "",
                      })
                    }
                  >
                    {element.content}
                  </div>
                )}
                {element.type === "text" && (
                  <div
                    className="w-full h-full rounded-lg shadow-lg p-2 text-sm border-2 border-gray-400 hover:border-purple-500 hover:shadow-purple-300/50 transition-all duration-200"
                    style={{
                      color: element.color,
                      fontSize:
                        element.fontSize === "manuscrito"
                          ? "14px"
                          : element.fontSize === "título"
                          ? "20px"
                          : "16px",
                      fontWeight: element.fontSize === "título" ? "bold" : "normal",
                      fontStyle: element.fontSize === "manuscrito" ? "italic" : "normal",
                      boxShadow: `0 0 10px ${element.color}60`,
                    }}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateElement(element.id, {
                        content: e.currentTarget.textContent || "",
                      })
                    }
                  >
                    {element.content}
                  </div>
                )}
                {element.type === "arrow" && (
                  <div
                    className="w-full h-full flex items-center justify-center text-2xl font-bold"
                    style={{ color: "#666" }}
                  >
                    {element.content}
                  </div>
                )}

                {/* Botão de Deletar */}
                <button
                  onClick={() => deleteElement(element.id)}
                  className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Botões de Ação */}
          <div className="mt-8 flex gap-4">
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="flex-1"
            >
              ← Voltar
            </Button>
            <Button
              onClick={handleProsseguir}
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? "Salvando..." : "Prosseguir →"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
