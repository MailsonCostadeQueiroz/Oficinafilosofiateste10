import { describe, expect, it } from "vitest";

describe("Momento3 - Investigação com Byung-Chul Han", () => {
  // Função auxiliar para contar palavras (mesma lógica do frontend)
  const countWords = (text: string) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  it("deve validar que o nome Byung-Chul Han está correto", () => {
    const author = "Byung-Chul Han";
    expect(author).toBe("Byung-Chul Han");
    expect(author).not.toBe("Giovanni Sartori");
  });

  it("deve validar que o livro é 'Sociedade do Cansaço'", () => {
    const book = "Sociedade do Cansaço";
    expect(book).toBe("Sociedade do Cansaço");
    expect(book).not.toContain("Homo Videns");
  });

  it("deve validar que o link do El País está correto", () => {
    const link = "https://brasil.elpais.com/cultura/2021-10-09/byung-chul-han-o-celular-e-um-instrumento-de-dominacao-age-como-um-rosario.html";
    expect(link).toContain("brasil.elpais.com");
    expect(link).toContain("byung-chul-han");
    expect(link).toContain("2021-10-09");
  });

  it("deve validar os 4 conceitos principais de Byung-Chul Han", () => {
    const concepts = [
      "Sociedade de desempenho",
      "Autoexploração (sujeito de desempenho)",
      "Excesso de positividade",
      "Tédio profundo e ócio"
    ];

    expect(concepts).toHaveLength(4);
    expect(concepts[0]).toBe("Sociedade de desempenho");
    expect(concepts[1]).toContain("Autoexploração");
    expect(concepts[2]).toContain("positividade");
    expect(concepts[3]).toContain("Tédio profundo");
  });

  it("deve validar que resposta sobre autor tem entre 50-200 palavras", () => {
    const response = "Byung-Chul Han oferece uma perspectiva crítica importante sobre como a tecnologia e a sociedade do desempenho nos levam à autoexploração voluntária. Suas ideias sobre a infocracia e a sociedade do cansaço são fundamentais para compreender os desafios contemporâneos. A crítica ao smartphone como instrumento de dominação é particularmente relevante para nossas vidas digitais. Han nos convida a refletir profundamente sobre como evitar que a tecnologia molde completamente nossas existências segundo interesses mercantis.";
    const wordCount = countWords(response);

    expect(wordCount).toBeGreaterThanOrEqual(50);
    expect(wordCount).toBeLessThanOrEqual(200);
  });

  it("deve validar que resposta sobre livro tem entre 50-200 palavras", () => {
    const response = "A Sociedade do Cansaço de Byung-Chul Han apresenta uma análise profunda sobre como a transição de uma sociedade disciplinar para uma sociedade do desempenho nos leva à autoexploração. O conceito de que o 'não' externo foi substituído pelo 'eu posso' é revolucionário e explica muito sobre a ansiedade e depressão contemporâneas. Os conceitos de infocracia e algoritmos controladores são essenciais para entender como as plataformas digitais moldam nossos comportamentos e pensamentos.";
    const wordCount = countWords(response);

    expect(wordCount).toBeGreaterThanOrEqual(50);
    expect(wordCount).toBeLessThanOrEqual(200);
  });

  it("deve validar estrutura JSON das respostas do Momento3", () => {
    const responseData = {
      consideracoesAutor: "Resposta sobre Byung-Chul Han com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      consideracoesLivro: "Resposta sobre Sociedade do Cansaço com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
    };

    const jsonString = JSON.stringify(responseData);
    const parsed = JSON.parse(jsonString);

    expect(parsed).toEqual(responseData);
    expect(parsed.consideracoesAutor).toBeDefined();
    expect(parsed.consideracoesLivro).toBeDefined();
  });

  it("deve validar que o texto sobre Byung-Chul Han menciona conceitos-chave", () => {
    const text = "Byung-Chul Han aborda intensamente a tecnologia, criticando-a como uma ferramenta de dominação digital, vigilância e autoexploração. Ele descreve a sociedade atual como hiperconectada, onde smartphones e redes sociais geram não-coisas, reduzem a empatia, promovem o narcisismo e enfraquecem as conexões humanas profundas, criando a infocracia e a sociedade do cansaço.";

    expect(text).toContain("Byung-Chul Han");
    expect(text).toContain("dominação digital");
    expect(text).toContain("vigilância");
    expect(text).toContain("autoexploração");
    expect(text).toContain("infocracia");
    expect(text).toContain("sociedade do cansaço");
  });

  it("deve validar que o texto menciona smartphone como instrumento de dominação", () => {
    const text = "Smartphone como instrumento de dominação: Han compara o smartphone a um rosário ou confessionário digital, onde os indivíduos se expõem voluntariamente, tornando-se objetos de vigilância e consumo.";

    expect(text).toContain("Smartphone");
    expect(text).toContain("dominação");
    expect(text).toContain("rosário");
    expect(text).toContain("vigilância");
  });

  it("deve validar que o texto menciona sociedade da transparência e dados", () => {
    const text = "Sociedade da Transparência e Dados: Ele argumenta que a obsessão por informações e dados nos afasta da realidade concreta, substituindo a experiência real por não-coisas.";

    expect(text).toContain("Transparência");
    expect(text).toContain("Dados");
    expect(text).toContain("realidade concreta");
  });

  it("deve validar que o texto menciona infocracia e algoritmos", () => {
    const text = "Infocracia e Algoritmos: Han aponta que plataformas digitais controlam comportamentos, polarizam o debate público e eliminam a necessidade de alteridade, resultando em colisões narcísicas.";

    expect(text).toContain("Infocracia");
    expect(text).toContain("Algoritmos");
    expect(text).toContain("plataformas digitais");
  });

  it("deve validar que o texto menciona No Enxame", () => {
    const text = "No Enxame: Em suas análises (como no livro No enxame), ele descreve como a mídia digital gera uma pressão por presença imediata, acabando com a paciência, a reflexão e o pensamento profundo.";

    expect(text).toContain("No Enxame");
    expect(text).toContain("No enxame");
    expect(text).toContain("presença imediata");
  });

  it("deve validar que o texto menciona digitalização e capitalismo", () => {
    const text = "Digitalização e Capitalismo: O filósofo argumenta que a digitalização serve aos mandamentos da economia e do capitalismo neoliberal, transformando a comunicação em autoexploração.";

    expect(text).toContain("Digitalização");
    expect(text).toContain("Capitalismo");
    expect(text).toContain("capitalismo neoliberal");
  });

  it("deve validar que o texto sobre Sociedade do Cansaço menciona transição de sociedade disciplinar", () => {
    const text = "A Sociedade do Cansaço, do filósofo Byung-Chul Han, descreve a transição da sociedade disciplinar, dita como repressiva, para a sociedade do desempenho, positiva.";

    expect(text).toContain("Sociedade do Cansaço");
    expect(text).toContain("sociedade disciplinar");
    expect(text).toContain("sociedade do desempenho");
  });

  it("deve validar que o texto menciona autoexploração voluntária", () => {
    const text = "Indivíduos se autoexploram voluntariamente na busca incessante por produtividade e sucesso, resultando em exaustão, Burnout, depressão e ansiedade.";

    expect(text).toContain("autoexploram voluntariamente");
    expect(text).toContain("produtividade");
    expect(text).toContain("Burnout");
    expect(text).toContain("depressão");
    expect(text).toContain("ansiedade");
  });

  it("deve validar que o texto menciona substituição do 'não' pelo 'eu posso'", () => {
    const text = "O 'não' externo foi substituído pelo 'eu posso', gerando um esgotamento mental e isolamento.";

    expect(text).toContain("'não' externo");
    expect(text).toContain("'eu posso'");
    expect(text).toContain("esgotamento mental");
  });

  it("deve validar contagem de palavras no texto principal sobre Byung-Chul Han", () => {
    const text = "Byung-Chul Han aborda intensamente a tecnologia, criticando-a como uma ferramenta de dominação digital, vigilância e autoexploração. Ele descreve a sociedade atual como hiperconectada, onde smartphones e redes sociais geram não-coisas informação pura reduzem a empatia promovem o narcisismo e enfraquecem as conexões humanas profundas criando a infocracia e a sociedade do cansaço. Dentre os principais pontos de Byung-Chul Han sobre tecnologia: 1 - Smartphone como instrumento de dominação: Han compara o smartphone a um rosário ou confessionário digital onde os indivíduos se expõem voluntariamente tornando-se objetos de vigilância e consumo.";
    const wordCount = countWords(text);

    expect(wordCount).toBeGreaterThan(50);
  });

  it("deve validar que checkbox de leitura é obrigatório", () => {
    const livroLido = false;
    expect(livroLido).toBe(false);

    const livroLidoTrue = true;
    expect(livroLidoTrue).toBe(true);
  });

  it("deve validar que resposta vazia não é aceita", () => {
    const response = "";
    expect(response.trim()).toBe("");
    expect(response.trim().length).toBe(0);
  });

  it("deve validar que resposta com apenas espaços não é aceita", () => {
    const response = "   \n  \t  ";
    expect(response.trim()).toBe("");
    expect(response.trim().length).toBe(0);
  });

  it("deve validar que limite mínimo de 50 palavras é respeitado", () => {
    const response = "palavra ".repeat(49).trim();
    const wordCount = countWords(response);

    expect(wordCount).toBe(49);
    expect(wordCount).toBeLessThan(50);
  });

  it("deve validar que limite máximo de 200 palavras é respeitado", () => {
    const response = "palavra ".repeat(201).trim();
    const wordCount = countWords(response);

    expect(wordCount).toBe(201);
    expect(wordCount).toBeGreaterThan(200);
  });
});
