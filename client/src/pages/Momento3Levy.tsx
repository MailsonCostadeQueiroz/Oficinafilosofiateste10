import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function Momento3Levy() {
    const [, navigate] = useLocation();
  const [consideracoesAutor, setConsideracoesAutor] = useState("");
  const [consideracoesLivro, setConsideracoesLivro] = useState("");
  const [livroLido, setLivroLido] = useState(false);
  const [saving, setSaving] = useState(false);
  const saveResponseMutation = trpc.oficina.saveResponse.useMutation();

  const handleProsseguir = async () => {
    if (!consideracoesAutor.trim()) {
      toast.error("Por favor, preencha suas considerações sobre o autor!");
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

    if (!user?.id) {
      toast.error("Usuário não autenticado!");
      return;
    }

    setSaving(true);
    try {
      await saveResponseMutation.mutateAsync({
        moment: "3b",
        responseText: JSON.stringify({
          autor: "Pierre L\u00e9vy",
          consideracoesAutor: consideracoesAutor,
          consideracoesLivro: consideracoesLivro,
        }),
studentName: studentName,
      });
      toast.success("Respostas salvas com sucesso!");
      navigate("/momento3-bauman");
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
            <span className="text-sm font-semibold text-gray-600">66%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "66%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-8">
            {/* 1. Nome, Foto e Descrição */}
            <h3 className="text-2xl font-bold text-purple-900 mb-4">
              Pierre Lévy
            </h3>

            {/* Imagem */}
            <div className="my-6 flex justify-center">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/DneIgoGkwvMPTzWi.png"
                alt="Pierre Lévy"
                className="max-w-sm rounded-lg shadow-md"
              />
            </div>

            {/* Texto sobre Lévy */}
            <p className="text-gray-700 leading-relaxed mb-6 text-justify">
              Pierre Lévy (1956-) é um filósofo e pesquisador francês que se dedica ao estudo da cibercultura e da inteligência coletiva. Para Lévy, a tecnologia digital não é apenas um instrumento, mas um novo espaço de sociabilidade e criação de conhecimento. Ele desenvolve o conceito de "inteligência coletiva", que refere-se à capacidade de grupos de pessoas, conectadas através da tecnologia, de trabalhar juntas para resolver problemas e criar conhecimento de forma colaborativa. Lévy argumenta que a internet e as tecnologias digitais abrem possibilidades sem precedentes para a humanidade se organizar e pensar coletivamente. Ele vê a cibercultura como uma oportunidade para a construção de uma nova forma de democracia e participação, onde cada indivíduo pode contribuir com suas ideias e conhecimentos. Lévy nos convida a refletir sobre como podemos aproveitar o potencial da tecnologia para criar comunidades mais inclusivas, colaborativas e criativas.
            </p>

            {/* 2. Caixa de Considerações sobre o Autor */}
            <div className="bg-purple-50 rounded-lg p-6 mb-6">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Sobre esse autor, minhas principais considerações são:
              </label>
              <textarea
                value={consideracoesAutor}
                onChange={(e) => setConsideracoesAutor(e.target.value)}
                placeholder="Digite suas considerações..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                rows={4}
              />
            </div>

            {/* 3. Imagem do Livro com Descrição e Checkbox */}
            <div className="bg-indigo-50 rounded-lg p-6 mb-6">
              <div className="flex gap-4 mb-4">
                <img
                  src="/livro2.png"
                  alt="Cibercultura"
                  className="w-32 h-auto rounded shadow-md"
                />
                <div>
                  <p className="text-gray-700 mb-3 text-justify">
                    O livro "Cibercultura" é uma obra essencial que explora como a tecnologia digital está transformando a forma como nos comunicamos, aprendemos e nos organizamos. Lévy analisa o surgimento de novas formas de inteligência coletiva e como a internet possibilita a construção de comunidades virtuais que transcendem fronteiras geográficas. Sugerimos que leia o capítulo 1 do livro sugerido.
                  </p>
                  <a
                    href="https://materiadeapoioaotcc.pbworks.com/f/11036046-Cibercultura-Pierre-Levy.pdf"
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
                Agora faça uma busca ativa sobre algumas informações do livro "Cibercultura", de Pierre Lévy. Pesquise também sobre os seguintes conceitos:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Ciberespaço;</li>
                <li>Interconexão;</li>
                <li>Virtualização;</li>
                <li>Novas relações com o saber;</li>
                <li>Reconfiguração da espacialidade.</li>
              </ol>
            </div>

            {/* 5. Caixa de Considerações sobre o Livro */}
            <div className="bg-purple-50 rounded-lg p-6 mb-6">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Transcreva as suas considerações sobre o livro e sobre os conceitos comentados:
              </label>
              <textarea
                value={consideracoesLivro}
                onChange={(e) => setConsideracoesLivro(e.target.value)}
                placeholder="Digite suas considerações..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                rows={5}
              />
            </div>
          </div>

          {/* 6. Navegação */}
          <div className="flex justify-between items-center">
            <Button
              onClick={() => navigate("/momento3-heidegger")}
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
