import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function Momento4Video() {
  const [, navigate] = useLocation();
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoDuration, setVideoDuration] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const saveVideoMutation = trpc.oficina.saveVideo.useMutation();
  const updateProgressMutation = trpc.oficina.updateProgress.useMutation();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar tipo de arquivo
    if (!file.type.startsWith("video/")) {
      toast.error("Por favor, selecione um arquivo de vídeo válido!");
      return;
    }

    // Validar tamanho (máximo 100MB)
    if (file.size > 100 * 1024 * 1024) {
      toast.error("O vídeo não pode ultrapassar 100MB!");
      return;
    }

    setVideoFile(file);

    // Obter duração do vídeo
    const reader = new FileReader();
    reader.onload = (event) => {
      if (videoRef.current && event.target?.result) {
        videoRef.current.src = event.target.result as string;
        videoRef.current.onloadedmetadata = () => {
          const duration = videoRef.current?.duration || 0;
          setVideoDuration(duration);

          // Validar duração (máximo 60 segundos)
          if (duration > 60) {
            toast.error("O vídeo não pode ultrapassar 1 minuto (60 segundos)!");
            setVideoFile(null);
            setVideoDuration(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
          } else {
            toast.success(
              `Vídeo selecionado! Duração: ${Math.round(duration)}s`
            );
          }
        };
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!videoFile) {
      toast.error("Por favor, selecione um vídeo!");
      return;
    }

    if (!videoDuration || videoDuration > 60) {
      toast.error("O vídeo deve ter no máximo 1 minuto!");
      return;
    }

    setLoading(true);
    try {
      // Criar URL do blob para o vídeo
      const videoUrl = URL.createObjectURL(videoFile);

      // Salvar vídeo no banco de dados
      await saveVideoMutation.mutateAsync({
        videoUrl: videoUrl,
        videoDuration: videoDuration ? Math.round(videoDuration) : 0,
studentName: studentName,
      });

      // Atualizar progresso
      await updateProgressMutation.mutateAsync({
        videoSubmitted: 1,
studentName: studentName,
      });

      toast.success("Vídeo enviado com sucesso!");
      navigate("/momento4-conclusao");
    } catch (error) {
      toast.error("Erro ao enviar vídeo. Tente novamente.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              4º Momento: Upload de Vídeo
            </h2>
            <span className="text-sm font-semibold text-gray-600">95%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-red-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "95%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-lg text-gray-700 mb-8">
            Agora é hora de expressar suas ideias em vídeo! Grave um vídeo de
            até 1 minuto compartilhando suas reflexões sobre como a tecnologia
            deveria ser utilizada na escola e na sociedade.
          </p>

          {/* Upload Area */}
          <div className="bg-red-50 rounded-lg p-8 mb-8 border-2 border-dashed border-red-300">
            <div className="text-center">
              <div className="text-5xl mb-4">🎥</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Envie seu vídeo
              </h3>
              <p className="text-gray-600 mb-6">
                Máximo: 1 minuto | Tamanho máximo: 100MB
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              <Button
                onClick={() => fileInputRef.current?.click()}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-semibold mb-4"
              >
                Selecionar Vídeo
              </Button>

              {videoFile && (
                <div className="mt-6 p-4 bg-white rounded-lg border-2 border-green-300">
                  <p className="text-gray-800 font-semibold mb-2">
                    ✓ Vídeo selecionado:
                  </p>
                  <p className="text-gray-600 mb-2">{videoFile.name}</p>
                  <p className="text-gray-600 mb-2">
                    Duração: {Math.round(videoDuration || 0)}s / 60s
                  </p>
                  <div className="w-full bg-gray-300 rounded-full h-2 mb-4">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          ((videoDuration || 0) / 60) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Prévia do Vídeo */}
          {videoFile && (
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-800 mb-3">
                Prévia do vídeo:
              </p>
              <video
                ref={videoRef}
                controls
                className="w-full rounded-lg shadow-lg max-h-96"
              />
            </div>
          )}

          {/* Instruções */}
          <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-600">
            <h4 className="font-bold text-gray-800 mb-3">Dicas:</h4>
            <ul className="text-gray-700 space-y-2 text-sm">
              <li>
                • Grave um vídeo pessoal com suas reflexões sobre a oficina
              </li>
              <li>
                • Máximo 1 minuto de duração (será validado automaticamente)
              </li>
              <li>• Formatos aceitos: MP4, WebM, OGG, MOV, etc.</li>
              <li>• Fale com clareza e paixão sobre suas ideias!</li>
            </ul>
          </div>

          {/* Navegação */}
          <div className="flex justify-between items-center">
            <Button
              onClick={() => navigate("/momento4-padlet")}
              variant="outline"
              className="text-gray-700"
            >
              ← Voltar
            </Button>
            <Button
              onClick={handleUpload}
              disabled={loading || !videoFile}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading ? `Enviando... ${uploadProgress}%` : "Enviar Vídeo →"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
