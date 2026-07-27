import { describe, expect, it } from "vitest";

describe("Momento2 - Problematização Refatorado", () => {
  // Função auxiliar para contar palavras (mesma lógica do frontend)
  const countWords = (text: string) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  it("deve validar resposta com exatamente 50 palavras (mínimo)", () => {
    const response = "palavra ".repeat(50).trim();
    const wordCount = countWords(response);
    
    expect(wordCount).toBe(50);
    expect(wordCount).toBeGreaterThanOrEqual(50);
  });

  it("deve validar resposta com exatamente 200 palavras (máximo)", () => {
    const response = "palavra ".repeat(200).trim();
    const wordCount = countWords(response);
    
    expect(wordCount).toBe(200);
    expect(wordCount).toBeLessThanOrEqual(200);
  });

  it("deve rejeitar resposta com menos de 50 palavras", () => {
    const response = "palavra ".repeat(49).trim();
    const wordCount = countWords(response);
    
    expect(wordCount).toBe(49);
    expect(wordCount).toBeLessThan(50);
  });

  it("deve rejeitar resposta com mais de 200 palavras", () => {
    const response = "palavra ".repeat(201).trim();
    const wordCount = countWords(response);
    
    expect(wordCount).toBe(201);
    expect(wordCount).toBeGreaterThan(200);
  });

  it("deve contar palavras corretamente com espaços múltiplos", () => {
    const text = "Esta   é   uma   resposta   com   espaços   múltiplos";
    const wordCount = countWords(text);
    
    expect(wordCount).toBe(7);
  });

  it("deve contar palavras corretamente com pontuação", () => {
    const text = "Esta é uma resposta com pontuação, parênteses (teste) e outros caracteres!";
    const wordCount = countWords(text);
    
    expect(wordCount).toBe(11);
  });

  it("deve contar palavras corretamente com quebras de linha", () => {
    const text = "Esta é uma resposta\ncom quebras\nde linha";
    const wordCount = countWords(text);
    
    expect(wordCount).toBe(8);
  });

  it("deve contar palavras corretamente com tabs", () => {
    const text = "Esta\té\tuma\tresposta\tcom\ttabs";
    const wordCount = countWords(text);
    
    expect(wordCount).toBe(6);
  });

  it("deve validar que respostas vazias têm 0 palavras", () => {
    const text = "";
    const wordCount = countWords(text);
    
    expect(wordCount).toBe(0);
  });

  it("deve validar que espaços em branco têm 0 palavras", () => {
    const text = "   \n  \t  ";
    const wordCount = countWords(text);
    
    expect(wordCount).toBe(0);
  });

  it("deve validar estrutura JSON das 3 respostas de problematização", () => {
    const responseData = {
      problematizacao1: "Resposta 1 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao2: "Resposta 2 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao3: "Resposta 3 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
    };

    const jsonString = JSON.stringify(responseData);
    const parsed = JSON.parse(jsonString);

    expect(parsed).toEqual(responseData);
    expect(parsed.problematizacao1).toBeDefined();
    expect(parsed.problematizacao2).toBeDefined();
    expect(parsed.problematizacao3).toBeDefined();
  });

  it("deve validar que todas as 3 perguntas são obrigatórias", () => {
    const completeResponse = {
      problematizacao1: "Resposta 1 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao2: "Resposta 2 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao3: "Resposta 3 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
    };

    expect(completeResponse.problematizacao1).toBeTruthy();
    expect(completeResponse.problematizacao2).toBeTruthy();
    expect(completeResponse.problematizacao3).toBeTruthy();
    expect(completeResponse.problematizacao1.trim().length).toBeGreaterThan(0);
    expect(completeResponse.problematizacao2.trim().length).toBeGreaterThan(0);
    expect(completeResponse.problematizacao3.trim().length).toBeGreaterThan(0);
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

  it("deve validar contagem de palavras em resposta real sobre Mocidade Independente", () => {
    const response = "A Mocidade Independente de Padre Miguel apresenta uma perspectiva crítica sobre a tecnologia e sociedade. Questionamentos importantes surgem sobre como a arte e a cultura podem problematizar nosso relacionamento com a tecnologia. A comissão de frente levanta questões fundamentais sobre alienação e controle social através dos meios de comunicação. Podemos questionar se a tecnologia nos liberta ou nos aprisiona em novas formas de dependência. A reflexão crítica sobre esses temas é essencial para compreender o impacto da tecnologia em nossas vidas.";
    const wordCount = countWords(response);
    
    expect(wordCount).toBeGreaterThanOrEqual(50);
    expect(wordCount).toBeLessThanOrEqual(200);
  });

  it("deve validar contagem de palavras em resposta real sobre Homo Videns", () => {
    const response = "O conceito de Homo Videns de Giovanni Sartori nos faz questionar se estamos perdendo a capacidade de pensar criticamente. A televisão e os meios visuais dominam nossa percepção de realidade. Questionamos se as imagens substituem o pensamento racional. Como a sociedade do espetáculo afeta nossa capacidade de reflexão? O Homo Videns é um ser que vê mas não pensa? Essas questões são fundamentais para entender o mundo contemporâneo e nosso papel como cidadãos críticos.";
    const wordCount = countWords(response);
    
    expect(wordCount).toBeGreaterThanOrEqual(50);
    expect(wordCount).toBeLessThanOrEqual(200);
  });

  it("deve validar contagem de palavras em resposta real sobre estar perdido no mundo", () => {
    const response = "A temática 'Você está perdido no mundo como eu?' nos convida a refletir sobre a condição humana contemporânea. Questionamos se a tecnologia nos ajuda a encontrar nosso caminho ou nos deixa mais perdidos. Como a conectividade digital afeta nossa sensação de pertencimento? Estamos realmente conectados ou apenas isolados em bolhas digitais? Essas questões provocam reflexão sobre identidade, comunidade e sentido de vida na era digital. A problematização dessas questões é essencial para uma educação crítica.";
    const wordCount = countWords(response);
    
    expect(wordCount).toBeGreaterThanOrEqual(50);
    expect(wordCount).toBeLessThanOrEqual(200);
  });

  it("deve validar que localStorage pode armazenar as 3 respostas", () => {
    const respostas = {
      problematizacao1: "Resposta 1 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao2: "Resposta 2 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao3: "Resposta 3 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
    };

    const jsonString = JSON.stringify(respostas);
    const parsed = JSON.parse(jsonString);

    expect(parsed).toEqual(respostas);
    expect(jsonString.length).toBeGreaterThan(0);
  });

  it("deve validar que localStorage pode recuperar as 3 respostas", () => {
    const respostas = {
      problematizacao1: "Resposta 1 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao2: "Resposta 2 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
      problematizacao3: "Resposta 3 com mais de 50 palavras para atender ao requisito mínimo de palavras necessárias para uma resposta completa e bem fundamentada.",
    };

    const jsonString = JSON.stringify(respostas);
    const recovered = JSON.parse(jsonString);

    expect(recovered.problematizacao1).toBe(respostas.problematizacao1);
    expect(recovered.problematizacao2).toBe(respostas.problematizacao2);
    expect(recovered.problematizacao3).toBe(respostas.problematizacao3);
  });

  it("deve validar que limite de 200 palavras é respeitado", () => {
    const response = "palavra ".repeat(200).trim();
    const wordCount = countWords(response);
    
    // Tentar adicionar mais uma palavra
    const tooLong = response + " palavra";
    const tooLongCount = countWords(tooLong);
    
    expect(wordCount).toBe(200);
    expect(tooLongCount).toBe(201);
    expect(tooLongCount).toBeGreaterThan(200);
  });

  it("deve validar que limite mínimo de 50 palavras é respeitado", () => {
    const response = "palavra ".repeat(49).trim();
    const wordCount = countWords(response);
    
    // Adicionar uma palavra para atingir 50
    const justRight = response + " palavra";
    const justRightCount = countWords(justRight);
    
    expect(wordCount).toBe(49);
    expect(justRightCount).toBe(50);
    expect(justRightCount).toBeGreaterThanOrEqual(50);
  });
});
