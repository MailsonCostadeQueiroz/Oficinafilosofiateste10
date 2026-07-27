import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function Momento1Reflexao() {
  const [, navigate] = useLocation();
  const [palavras, setPalavras] = useState("");
  const [wordCloud, setWordCloud] = useState<string[]>([]);
  const [mentiChecked, setMentiChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  const saveResponseMutation = trpc.oficina.saveResponse.useMutation();
  const updateProgressMutation = trpc.oficina.updateProgress.useMutation();
	const studentName = sessionStorage.getItem("studentName") || "Aluno Desconhecido";
      

  const handleAddPalavras = () => {
    if (!palavras.trim()) {
      toast.error("Por favor, escreva as 3 palavras!");
      return;
    }

    const palavrasArray = palavras
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p);

    if (palavrasArray.length === 0) {
      toast.error("Por favor, escreva as palavras separadas por vírgula!");
      return;
    }

    setWordCloud(palavrasArray);
    toast.success("Palavras adicionadas à nuvem!");
  };

  const handleProsseguir = async () => {
    if (!mentiChecked) {
      toast.error("Por favor, confirme que respondeu no Menti.com!");
      return;
    }

    if (wordCloud.length === 0) {
      toast.error("Por favor, adicione as palavras primeiro!");
      return;
    }

    setLoading(true);
    try {
      await saveResponseMutation.mutateAsync({
        moment: "1",
        responseText: JSON.stringify({
          palavras: wordCloud,
          mentiRealizado: true,
        }),
studentName: studentName,
      });

      await updateProgressMutation.mutateAsync({
        moment1Completed: 1,
studentName: studentName,
      });

      toast.success("Momento 1 concluído!");
      navigate("/momento1-conclusao");
    } catch (error) {
      toast.error("Erro ao salvar resposta. Tente novamente.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              1º Momento: Sensibilização
            </h2>
            <span className="text-sm font-semibold text-gray-600">25%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-pink-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "25%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          {/* Reflexão */}
          <div className="bg-pink-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Reflexão e Sensibilização
            </h3>
            <p className="text-gray-700 mb-6">
              Cada vídeo desperta em nós sentimentos, pensamentos e questionamentos que nos ajudam a construir um posicionamento do assunto. Nesse sentido, retire alguns minutos para refletir sobre os vídeos anteriores e escreva 3 palavras que descrevem os sentimentos frente aos vídeos.
            </p>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Suas 3 palavras (separadas por vírgula) *
              </label>
              <textarea
                value={palavras}
                onChange={(e) => setPalavras(e.target.value)}
                placeholder="Ex: esperança, tecnologia, futuro"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-600"
                rows={4}
              />
              <Button
                onClick={handleAddPalavras}
                className="mt-4 bg-pink-600 hover:bg-pink-700"
              >
                Adicionar Palavras
              </Button>
            </div>

            {/* Nuvem de Palavras */}
            {wordCloud.length > 0 && (
              <div className="bg-white rounded-lg p-4 mb-6 border-2 border-pink-200">
                <p className="text-sm font-semibold text-gray-800 mb-3">
                  Sua Nuvem de Palavras:
                </p>
                <div className="flex flex-wrap gap-2">
                  {wordCloud.map((palavra, idx) => (
                    <span
                      key={idx}
                      className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md"
                      style={{
                        fontSize: `${0.8 + Math.random() * 0.4}em`,
                      }}
                    >
                      {palavra}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Menti */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6 border-2 border-blue-200">
              <p className="font-semibold text-gray-800 mb-3">
                Agora responda a pergunta abaixo no Menti.com:
              </p>
              <p className="text-gray-600 text-sm mb-4">
                Clique{" "}
                <a
                  href="https://www.menti.com/alqokhm3r7xp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline font-semibold"
                >
                  aqui para acessar o Menti.com
                </a>
                {" "}e responda a pergunta proposta.
              </p>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mentiChecked}
                  onChange={(e) => setMentiChecked(e.target.checked)}
                  className="w-5 h-5 text-pink-600 rounded"
                />
                <span className="text-gray-800">
                  ✓ Já respondi a pergunta no Menti.com
                </span>
              </label>
            </div>
          </div>

          {/* Navegação */}
          <div className="flex justify-between items-center">
            <Button
              onClick={() => navigate("/momento1-video3")}
              variant="outline"
              className="text-gray-700"
            >
              ← Voltar
            </Button>
            <Button
              onClick={handleProsseguir}
              disabled={loading || !mentiChecked || wordCloud.length === 0}
              className="bg-pink-600 hover:bg-pink-700"
            >
              {loading ? "Salvando..." : "Prosseguir →"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
