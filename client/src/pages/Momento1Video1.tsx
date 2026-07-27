import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Momento1Video1() {
  const [, navigate] = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoWatched, setVideoWatched] = useState(false);

  const handleVideoEnded = () => {
    setVideoWatched(true);
    toast.success("Vídeo assistido com sucesso!");
  };

  const handleProsseguir = () => {
    if (!videoWatched) {
      toast.error("Por favor, assista o vídeo completo antes de prosseguir!");
      return;
    }
    navigate("/momento1-video2");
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
          <p className="text-lg text-gray-700 mb-8">
            A sensibilização será nosso ponto de partida nessa caminhada de aprendizado. Assista os vídeos a seguir e desperte sua curiosidade, aproximando o conteúdo à sua realidade.
          </p>

          {/* Vídeo 1 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Vídeo 1 - Comissão de Frente Mocidade Independente de Padre Miguel
            </h3>
            <video
              ref={videoRef}
              controls
              onEnded={handleVideoEnded}
              className="w-full rounded-lg shadow-md mb-4"
            >
              <source src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/RDoqGNhiRQsiRgKd.mp4" type="video/mp4" />
              Seu navegador não suporta vídeos HTML5.
            </video>
            <p className="text-gray-600 mb-4">
              Comissão de frente da Escola de Samba Mocidade Independente de Padre Miguel no carnaval de 2025, com enredo intitulado <strong>"Voltando para o Futuro – Não há limites para sonhar"</strong>. Acompanhe a letra completa do samba-enredo clicando{" "}
              <a
                href="https://www.letras.mus.br/mocidade-independente-de-padre-miguel/samba-enredo-2025-voltando-para-o-futuro-nao-ha-limites-pra-sonhar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline font-semibold"
              >
                aqui
              </a>.
            </p>

            {videoWatched && (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
                <p className="text-green-700 font-semibold">✓ Vídeo assistido com sucesso!</p>
              </div>
            )}
          </div>

          {/* Navegação */}
          <div className="flex justify-between items-center mt-8">
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="text-gray-700"
            >
              ← Voltar
            </Button>
            <Button
              onClick={handleProsseguir}
              disabled={!videoWatched}
              className="bg-pink-600 hover:bg-pink-700"
            >
              Prosseguir →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
