import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Momento2() {
  const [, navigate] = useLocation();
  
  // Carregar respostas do localStorage se existirem
  const [respostas, setRespostas] = useState<{
    problematizacao1: string;
    problematizacao2: string;
    problematizacao3: string;
  }>(() => {
    try {
      const saved = localStorage.getItem('momento2Respostas');
      return saved ? JSON.parse(saved) : {
        problematizacao1: "",
        problematizacao2: "",
        problematizacao3: "",
      };
    } catch (e) {
      return {
        problematizacao1: "",
        problematizacao2: "",
        problematizacao3: "",
      };
    }
  });
  const [loading, setLoading] = useState(false);

  const saveResponseMutation = trpc.oficina.saveResponse.useMutation();
  const updateProgressMutation = trpc.oficina.updateProgress.useMutation();
 const studentName = sessionStorage.getItem("studentName") || "Aluno Desconhecido";
      

  const countWords = (text: string) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const handleInputChange = (field: string, value: string) => {
    // Limitar a 200 palavras
    const wordCount = countWords(value);
    if (wordCount <= 200) {
      setRespostas((prev: typeof respostas) => {
        const updated = {
          ...prev,
          [field]: value,
        };
        // Salvar no localStorage
        localStorage.setItem('momento2Respostas', JSON.stringify(updated));
        return updated;
      });
    } else {
      toast.error("Limite de 200 palavras atingido!");
    }
  };

  const handleProsseguir = async () => {
    // Validar respostas
    if (
      !respostas.problematizacao1.trim() ||
      !respostas.problematizacao2.trim() ||
      !respostas.problematizacao3.trim()
    ) {
      toast.error("Por favor, responda todas as perguntas!");
      return;
    }

    // Validar limite de palavras (mínimo 50)
    const words1 = countWords(respostas.problematizacao1);
    const words2 = countWords(respostas.problematizacao2);
    const words3 = countWords(respostas.problematizacao3);

    if (words1 < 50 || words2 < 50 || words3 < 50) {
      toast.error("Cada resposta deve ter no mínimo 50 palavras!");
      return;
    }

    // Salvar respostas
    setLoading(true);
    try {
      // Salvar resposta do 2º momento
      await saveResponseMutation.mutateAsync({
        moment: "2",
        responseText: JSON.stringify({
          problematizacao1: respostas.problematizacao1,
          problematizacao2: respostas.problematizacao2,
          problematizacao3: respostas.problematizacao3,
        }),
studentName: studentName,
      });

      // Atualizar progresso
      await updateProgressMutation.mutateAsync({
        moment2Completed: 1,
	studentName: studentName,
      });

      toast.success("Momento 2 concluído com sucesso!");
      // Limpar localStorage após sucesso
      localStorage.removeItem('momento2Respostas');
      navigate("/momento2-conclusao");
    } catch (error) {
      toast.error("Erro ao salvar resposta. Tente novamente.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleVoltar = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              2º Momento: Problematização
            </h2>
            <span className="text-sm font-semibold text-gray-600">100%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-amber-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Agora, a problematização será nossa guia nessa caminhada de aprendizado, e nessa etapa, iremos fazer o caminho inverso, de forma que agora você irá realizar as problematizações. Você, com a sua visão crítica, irá levantar alguns questionamentos acerca de cada vídeo assistido na etapa anterior. Se preciso, volte e assista os vídeos novamente. Para cada questionamento, escreva também algumas complementações de modo a desenvolver e fundamentar suas indagações.
          </p>

          {/* Formulário */}
          <form className="space-y-8">
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                1. Sobre o primeiro vídeo, referente a comissão de frente Mocidade Independente de Padre Miguel, quais são os principais questionamentos que podem ser levantados? *
              </label>
              <div className="relative">
                <textarea
                  value={respostas.problematizacao1}
                  onChange={(e) => handleInputChange("problematizacao1", e.target.value)}
                  placeholder="Digite sua resposta (50-200 palavras)..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-600"
                  rows={4}
                />
                <div className="text-sm text-gray-500 mt-1">
                  {countWords(respostas.problematizacao1)}/200 palavras
                </div>
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                2. Sobre o segundo vídeo, referente ao termo "Homo Videns" criado por Giovanni Sartori, quais são os principais questionamentos que podem ser levantados? *
              </label>
              <div className="relative">
                <textarea
                  value={respostas.problematizacao2}
                  onChange={(e) => handleInputChange("problematizacao2", e.target.value)}
                  placeholder="Digite sua resposta (50-200 palavras)..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-600"
                  rows={4}
                />
                <div className="text-sm text-gray-500 mt-1">
                  {countWords(respostas.problematizacao2)}/200 palavras
                </div>
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                3. Sobre o terceiro vídeo, referente a temática "Você está perdido no mundo como eu?", quais são os principais questionamentos que podem ser levantados? *
              </label>
              <div className="relative">
                <textarea
                  value={respostas.problematizacao3}
                  onChange={(e) => handleInputChange("problematizacao3", e.target.value)}
                  placeholder="Digite sua resposta (50-200 palavras)..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-600"
                  rows={4}
                />
                <div className="text-sm text-gray-500 mt-1">
                  {countWords(respostas.problematizacao3)}/200 palavras
                </div>
              </div>
            </div>
          </form>

          {/* Navegação */}
          <div className="flex justify-between items-center mt-8">
            <Button
              onClick={handleVoltar}
              variant="outline"
              className="text-gray-700"
            >
              ← Voltar
            </Button>
            <Button
              onClick={handleProsseguir}
              disabled={loading}
              className="bg-amber-600 hover:bg-amber-700"
            >
              {loading ? "Salvando..." : "Prosseguir →"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
