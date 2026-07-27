import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { Download, Home } from "lucide-react";

export default function Conclusao() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  
  const generateCertificateMutation = trpc.oficina.generateCertificate.useMutation();

  const handleDownloadCertificate = async () => {
    try {
      const result = await generateCertificateMutation.mutateAsync({});
      
      // Converter base64 para blob
      const binaryString = atob(result.pdf);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: 'application/pdf' });
      
      // Criar link de download
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = result.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Certificado baixado com sucesso!');
    } catch (error) {
      toast.error('Erro ao gerar certificado');
      console.error(error);
    }
  };

  const filmes = [
    { titulo: "WALL-E", imagem: "/filme1.jpg" },
    { titulo: "Black Mirror", imagem: "/filme2.jpg" },
    { titulo: "O Dilema das Redes", imagem: "/filme3.jpg" },
    { titulo: "O Jogo da Imitação", imagem: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/BTYOIiUffZqelDZJ.jpg" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12">
          {/* Cabeçalho */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-4 mb-4">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a.75.75 0 00-1.788 0l-7 140a.75.75 0 001.721.813l7-140z" />
                <path fillRule="evenodd" d="M16.546 7.72a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l7.5-7.5a.75.75 0 011.06 0zm-9-4.5a.75.75 0 010 1.06L1.06 12.546a.75.75 0 01-1.06-1.06l6.486-6.486a.75.75 0 011.06 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Parabéns!
            </h1>
            <p className="text-xl text-gray-600">
              Você completou a Oficina Interativa de Filosofia
            </p>
          </div>

          {/* Mensagem de conclusão */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Bem-vindo, {user?.name}!
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Você percorreu os quatro momentos pedagógicos da metodologia de Silvio Gallo:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                <strong>Sensibilização:</strong> Despertou seu interesse sobre o tema
              </li>
              <li className="flex items-center">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                <strong>Problematização:</strong> Transformou impressões em questões filosóficas
              </li>
              <li className="flex items-center">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                <strong>Investigação:</strong> Dialogou com autores clássicos e contemporâneos
              </li>
              <li className="flex items-center">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                <strong>Conceituação:</strong> Produziu conhecimento autônomo e fundamentado
              </li>
            </ul>
          </div>

          {/* Resumo da jornada */}
          <div className="bg-indigo-50 rounded-lg p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Resumo da sua jornada</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Nesta oficina, você explorou como a tecnologia molda nossas vidas, nossas relações e nossa compreensão do mundo. Através das perspectivas de Martin Heidegger, Pierre Lévy e Zygmunt Bauman, você desenvolveu uma reflexão crítica e fundamentada sobre o papel da tecnologia na sociedade contemporânea.
            </p>

            {/* Seção de filmes recomendados */}
            <div className="border-t border-indigo-200 pt-6">
              <p className="text-gray-700 leading-relaxed mb-6">
                Agora, como recomendação, indico alguns filmes e séries para que você possa assistir e complementar os conteúdos dessa oficina:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filmes.map((filme, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col">
                    <div className="flex-1 flex items-center justify-center bg-gray-100 p-4">
                      <img
                        src={filme.imagem}
                        alt={filme.titulo}
                        className="max-h-64 max-w-full object-contain"
                      />
                    </div>
                    <div className="p-4 bg-white">
                      <h4 className="text-lg font-semibold text-gray-800 text-center">
                        {filme.titulo}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Informações sobre o certificado */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
            <p className="text-gray-800">
              <strong>Seu certificado</strong> foi gerado automaticamente e está pronto para download. 
              Este documento comprova sua participação e conclusão da oficina.
            </p>
          </div>

          {/* Botões de ação */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleDownloadCertificate}
              disabled={generateCertificateMutation.isPending}
              className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              {generateCertificateMutation.isPending ? 'Gerando...' : 'Baixar Certificado'}
            </Button>
            
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="flex-1 border-2 border-blue-500 text-blue-500 hover:bg-blue-50 font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Voltar ao Início
            </Button>
          </div>

          {/* Rodapé */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600">
              Obrigado por participar! Seu aprendizado contribui para uma reflexão crítica sobre o mundo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
