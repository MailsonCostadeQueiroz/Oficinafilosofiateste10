import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function Momento4Padlet() {
  const [, navigate] = useLocation();
  const [padletInteracted, setPadletInteracted] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateProgressMutation = trpc.oficina.updateProgress.useMutation();

  const handlePadletClick = () => {
    setPadletInteracted(true);
    toast.success("Obrigado por participar do Padlet!");
  };

  const handleProsseguir = async () => {
    if (!padletInteracted) {
      toast.error("Por favor, interaja com o Padlet antes de continuar!");
      return;
    }

    setLoading(true);
    try {
      await updateProgressMutation.mutateAsync({
        padletInteracted: 1,
studentName: studentName,
      });

      toast.success("Padlet registrado!");
      navigate("/momento4-video");
    } catch (error) {
      toast.error("Erro ao registrar Padlet. Tente novamente.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              4º Momento: Padlet - Manifesto Digital
            </h2>
            <span className="text-sm font-semibold text-gray-600">90%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "90%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-lg text-gray-700 mb-8">
            Agora é hora de compartilhar seu manifesto digital! Acesse o Padlet
            abaixo e expresse suas ideias sobre como a tecnologia deveria ser
            utilizada na escola e na sociedade.
          </p>

          {/* Padlet */}
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg p-8 mb-8 border-2 border-purple-200">
            <h3 className="text-xl font-bold text-gray-800 mb-6">
              Como queremos que a tecnologia seja usada na escola e na
              sociedade?
            </h3>

            <div className="bg-white rounded-lg p-6 mb-6 border-2 border-purple-300">
              <p className="text-gray-700 mb-4">
                Clique no botão abaixo para acessar o Padlet e compartilhar
                suas ideias:
              </p>
              <a
                href="https://padlet.com/lucaspolidorio1/como-queremos-que-a-tecnologia-seja-usada-na-escola-e-na-soc-9fg7x9rcfgfjzoet"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handlePadletClick}
              >
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg text-lg font-semibold">
                  Acessar Padlet →
                </Button>
              </a>
              <p className="text-sm text-gray-600 mt-4 italic">
                URL: https://padlet.com/lucaspolidorio1/como-queremos-que-a-tecnologia-seja-usada-na-escola-e-na-soc-9fg7x9rcfgfjzoet
              </p>
            </div>

            {/* Confirmação */}
            {padletInteracted && (
              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <p className="text-green-800 font-semibold">
                  ✓ Obrigado por participar do Padlet!
                </p>
              </div>
            )}
          </div>

          {/* Instruções */}
          <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-600">
            <h4 className="font-bold text-gray-800 mb-3">Instruções:</h4>
            <ul className="text-gray-700 space-y-2">
              <li>
                1. Clique no botão acima para acessar o Padlet em uma nova aba
              </li>
              <li>
                2. Compartilhe sua visão sobre como a tecnologia deveria ser
                usada
              </li>
              <li>3. Você pode adicionar texto, imagens ou outros recursos</li>
              <li>4. Após participar, volte aqui e clique em "Prosseguir"</li>
            </ul>
          </div>

          {/* Navegação */}
          <div className="flex justify-between items-center">
            <Button
              onClick={() => navigate("/momento4")}
              variant="outline"
              className="text-gray-700"
            >
              ← Voltar
            </Button>
            <Button
              onClick={handleProsseguir}
              disabled={loading || !padletInteracted}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {loading ? "Processando..." : "Prosseguir →"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
