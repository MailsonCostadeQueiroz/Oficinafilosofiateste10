import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function Momento3Bauman() {
  const [, navigate] = useLocation();
  const [consideracoesAutor, setConsideracoesAutor] = useState("");
  const [consideracoesLivro, setConsideracoesLivro] = useState("");
  const [livroLido, setLivroLido] = useState(false);
  const [saving, setSaving] = useState(false);
  const saveResponseMutation = trpc.oficina.saveResponse.useMutation();
  const updateProgressMutation = trpc.oficina.updateProgress.useMutation();

  const countWords = (text: string) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const handleInputChange = (field: string, value: string) => {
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
        moment: "3c",
        responseText: JSON.stringify({
          autor: "Zygmunt Bauman",
          consideracoesAutor: consideracoesAutor,
          consideracoesLivro: consideracoesLivro,
        }),
studentName: studentName,
      });

      // Atualizar progresso do momento 3
      await updateProgressMutation.mutateAsync({
        moment3Completed: 1,
studentName: studentName,
      });

      toast.success("Respostas salvas com sucesso!");
      navigate("/momento3-mental-map-video");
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
            <span className="text-sm font-semibold text-gray-600">100%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-8">
            {/* 1. Nome, Foto e Descrição */}
            <h3 className="text-2xl font-bold text-purple-900 mb-4">
              Zygmunt Bauman
            </h3>

            {/* Imagem */}
            <div className="my-6 flex justify-center">
              <img
                src="/bauman.jpg"
                alt="Zygmunt Bauman"
                className="max-w-sm rounded-lg shadow-md"
              />
            </div>

            {/* Texto sobre Bauman */}
            <p className="text-gray-700 leading-relaxed mb-6 text-justify">
              Zygmunt Bauman (1925-2017) foi um sociólogo e filósofo polonês que desenvolveu o conceito de "modernidade líquida" para descrever a condição contemporânea. Bauman argumenta que vivemos em uma era de fluidez constante, onde as estruturas sociais tradicionais se dissolvem e se reformulam continuamente. A tecnologia é um dos principais agentes dessa transformação. Enquanto a modernidade "sólida" era caracterizada por estruturas estáveis, relacionamentos duradouros e compromissos de longo prazo, a modernidade líquida é marcada pela transitoriedade, pela superficialidade e pela fragilidade das relações. As redes sociais exemplificam bem essa dinâmica: podemos ter milhares de "amigos" virtuais, mas muitas vezes carecemos de amizades profundas e duradouras. Bauman também critica como a tecnologia nos torna consumidores contínuos, sempre buscando o próximo produto, a próxima atualização, a próxima experiência. Ele nos convida a refletir sobre como podemos construir relacionamentos e comunidades mais sólidas e significativas em um mundo caracterizado pela liquidez e pela incerteza.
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
                  src="/livro3.jpg"
                  alt="Modernidade Líquida"
                  className="w-32 h-auto rounded shadow-md"
                />
                <div>
                  <p className="text-gray-700 mb-3 text-justify">
                    O livro "Modernidade Líquida" é uma obra fundamental que explora como as estruturas sociais tradicionais estão se dissolvendo na era digital. Bauman analisa como a tecnologia e as redes sociais transformam nossas relações, identidades e formas de consumo, criando uma sociedade marcada pela fluidez, incerteza e transitoriedade. Sugerimos que leia o artigo a seguir.
                  </p>
                  <a
                    href="https://periodicoseletronicos.ufma.br/index.php/bauman/article/view/1490/2555"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold"
                  >
                    Clique aqui para acessar ao livro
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
                Agora faça uma busca ativa sobre algumas informações do livro "Modernidade líquida", de Zygmunt Bauman. Pesquise também sobre os seguintes conceitos:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Redes sociais vs. Comunidades.</li>
                <li>Identidade e Consumo.</li>
                <li>Crise de Atenção e Efemeridade.</li>
                <li>Solidão Conectada.</li>
                <li>"Armadilha" das Redes.</li>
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
              onClick={() => navigate("/momento3-levy")}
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
