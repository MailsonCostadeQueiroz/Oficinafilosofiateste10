import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Momento1Video2() {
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
    navigate("/momento1-video3");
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
          {/* Vídeo 2 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Vídeo 2 - Homo Videns
            </h3>
            <video
              ref={videoRef}
              controls
              onEnded={handleVideoEnded}
              className="w-full rounded-lg shadow-md mb-4"
            >
              <source src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/fWPrvllnogqzoRNm.mp4" type="video/mp4" />
              Seu navegador não suporta vídeos HTML5.
            </video>
            <p className="text-gray-600 italic mb-4">
              O vídeo retrata o termo "Homo videns" que é um conceito criado pelo cientista político Giovanni Sartori para descrever a transição do ser humano de um "animal que sabe" (Homo sapiens) para um "animal que vê".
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
              onClick={() => navigate("/momento1-video1")}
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
