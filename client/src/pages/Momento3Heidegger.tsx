import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function Momento3Heidegger() {
  const [, navigate] = useLocation();
  const [consideracoesAutor, setConsideracoesAutor] = useState("");
  const [consideracoesLivro, setConsideracoesLivro] = useState("");
  const [livroLido, setLivroLido] = useState(false);
  const [saving, setSaving] = useState(false);
  const saveResponseMutation = trpc.oficina.saveResponse.useMutation();

  const countWords = (text: string) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const handleInputChange = (field: string, value: string) => {
    // Limitar a 200 palavras
    const wordCount = countWords(value);
    if (wordCount <= 200) {
      if (field === "autor") {
        setConsideracoesAutor(value);
      } else {
        setConsideracoesLivro(value);
      }
    } else {
      toast.error("Limite de 200 palavras atingido!");
    }
  };

  const handleProsseguir = async () => {
    // Validar limite mínimo de palavras (50)
    const wordsAutor = countWords(consideracoesAutor);
    const wordsLivro = countWords(consideracoesLivro);

    if (!consideracoesAutor.trim()) {
      toast.error("Por favor, preencha suas considerações sobre o autor!");
      return;
    }
    if (wordsAutor < 50) {
      toast.error("Suas considerações sobre o autor devem ter no mínimo 50 palavras!");
      return;
    }
    if (!livroLido) {
      toast.error("Por favor, marque que leu o livro antes de prosseguir!");
      return;
    }
    if (!consideracoesLivro.trim()) {
      toast.error("Por favor, preencha suas considerações sobre o livro!");
      return;
    }
    if (wordsLivro < 50) {
      toast.error("Suas considerações sobre o livro devem ter no mínimo 50 palavras!");
      return;
    }

    if (!user?.id) {
      toast.error("Usuário não autenticado!");
      return;
    }

    setSaving(true);
    try {
      await saveResponseMutation.mutateAsync({
        moment: "3a",
        responseText: JSON.stringify({
          autor: "Byung-Chul Han",
          consideracoesAutor: consideracoesAutor,
          consideracoesLivro: consideracoesLivro,
        }),
studentName: studentName,
      });
      toast.success("Respostas salvas com sucesso!");
      navigate("/momento3-levy");
    } catch (error) {
      toast.error("Erro ao salvar respostas. Tente novamente.");
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              3º Momento: Investigação
            </h2>
            <span className="text-sm font-semibold text-gray-600">33%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "33%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          {/* Descrição Inicial */}
          <div className="mb-8 pb-8 border-b-2 border-purple-200">
            <h3 className="text-xl font-bold text-purple-900 mb-4">
              3º Momento: Investigação
            </h3>
            <p className="text-gray-700 leading-relaxed text-justify">
              Neste momento, vamos investigar as perspectivas de três filósofos sobre a tecnologia e seus impactos na sociedade contemporânea. Cada filósofo oferece uma visão única e complementar sobre como a tecnologia molda nossas vidas, nossas relações e nossa compreensão do mundo.
            </p>
          </div>

          {/* Seção Byung-Chul Han */}
          <div className="mb-8">
            {/* 1. Nome, Foto e Descrição */}
            <h3 className="text-2xl font-bold text-purple-900 mb-4">
              Byung-Chul Han
            </h3>

            {/* Imagem */}
            <div className="my-6 flex justify-center">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/kLkVujrrtouPbAdv.jpeg"
                alt="Byung-Chul Han"
                className="max-w-sm rounded-lg shadow-md"
              />
            </div>

            {/* Texto sobre Byung-Chul Han */}
            <p className="text-gray-700 leading-relaxed mb-6 text-justify">
              Byung-Chul Han aborda intensamente a tecnologia, criticando-a como uma ferramenta de dominação digital, vigilância e autoexploração. Ele descreve a sociedade atual como hiperconectada, onde smartphones e redes sociais geram "não-coisas" (informação pura), reduzem a empatia, promovem o narcisismo e enfraquecem as conexões humanas profundas, criando a "infocracia" e a "sociedade do cansaço". Dentre os principais pontos de Byung-Chul Han sobre tecnologia: 1 - Smartphone como instrumento de dominação: Han compara o smartphone a um "rosário" ou confessionário digital, onde os indivíduos se expõem voluntariamente, tornando-se objetos de vigilância e consumo. 2 - Sociedade da Transparência e Dados: Ele argumenta que a obsessão por informações e dados nos afasta da realidade concreta, substituindo a experiência real por "não-coisas". 3 - Infocracia e Algoritmos: Han aponta que plataformas digitais controlam comportamentos, polarizam o debate público e eliminam a necessidade de alteridade, resultando em "colisões narcísicas". 4 - No Enxame: Em suas análises (como no livro No enxame), ele descreve como a mídia digital gera uma pressão por presença imediata, acabando com a paciência, a reflexão e o pensamento profundo. 5 - Digitalização e Capitalismo: O filósofo argumenta que a digitalização serve aos mandamentos da economia e do capitalismo neoliberal, transformando a comunicação em autoexploração. Apesar das críticas contundentes, Han não odeia a tecnologia em si, mas convida a refletir sobre como evitar que ela molde a vida segundo os interesses exclusivos do mercado.
            </p>

            {/* 2. Caixa de Considerações sobre o Autor */}
            <div className="bg-purple-50 rounded-lg p-6 mb-6">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Sobre esse autor, minhas principais considerações são:
              </label>
              <textarea
                value={consideracoesAutor}
                onChange={(e) => handleInputChange("autor", e.target.value)}
                placeholder="Digite suas considerações (50-200 palavras)..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                rows={4}
              />
              <div className="text-sm text-gray-500 mt-1">
                {countWords(consideracoesAutor)}/200 palavras
              </div>
            </div>

            {/* 3. Imagem do Livro com Descrição e Checkbox */}
            <div className="bg-indigo-50 rounded-lg p-6 mb-6">
              <div className="flex gap-4 mb-4">
                <img
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/JipkwMeOErDJOkuo.jpg"
                  alt="Sociedade do Cansaço"
                  className="w-32 h-auto rounded shadow-md"
                />
                <div>
                  <p className="text-gray-700 mb-3 text-justify">
                    "A Sociedade do Cansaço", do filósofo Byung-Chul Han, descreve a transição da sociedade disciplinar, dita como repressiva, para a sociedade do desempenho, positiva. Indivíduos se autoexploram voluntariamente na busca incessante por produtividade e sucesso, resultando em exaustão, Burnout, depressão e ansiedade. O "não" externo foi substituído pelo "eu posso", gerando um esgotamento mental e isolamento. Sendo assim, sugerimos que leia a matéria a seguir feita pelo jornal digital El País.
                  </p>
                  <a
                    href="https://brasil.elpais.com/cultura/2021-10-09/byung-chul-han-o-celular-e-um-instrumento-de-dominacao-age-como-um-rosario.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold"
                  >
                    Clique aqui para acessar o artigo
                  </a>
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={livroLido}
                  onChange={(e) => setLivroLido(e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded"
                />
                <span className="text-gray-800">
                  ✓ Li o livro
                </span>
              </label>
            </div>

            {/* 4. Texto sobre o Livro e Conceitos */}
            <div className="bg-indigo-50 rounded-lg p-6 mb-6">
              <p className="text-gray-700 mb-4 text-justify">
                Agora faça uma busca ativa sobre algumas informações do livro "Sociedade do Cansaço", de Byung-Chul Han. Pesquise também sobre os seguintes conceitos:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Sociedade de desempenho;</li>
                <li>Autoexploração (sujeito de desempenho);</li>
                <li>Excesso de positividade;</li>
                <li>Tédio profundo e ócio.</li>
              </ol>
            </div>

            {/* 5. Caixa de Considerações sobre o Livro */}
            <div className="bg-purple-50 rounded-lg p-6 mb-6">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Transcreva as suas considerações sobre o livro e sobre os conceitos comentados:
              </label>
              <textarea
                value={consideracoesLivro}
                onChange={(e) => handleInputChange("livro", e.target.value)}
                placeholder="Digite suas considerações (50-200 palavras)..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                rows={5}
              />
              <div className="text-sm text-gray-500 mt-1">
                {countWords(consideracoesLivro)}/200 palavras
              </div>
            </div>
          </div>

          {/* 6. Navegação */}
          <div className="flex justify-between items-center">
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="text-gray-700"
            >
              ← Voltar
            </Button>
            <Button
              onClick={handleProsseguir}
              disabled={!consideracoesAutor.trim() || !livroLido || !consideracoesLivro.trim() || saving}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {saving ? "Salvando..." : "Prosseguir →"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
