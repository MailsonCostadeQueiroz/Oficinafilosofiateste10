# Oficina Interativa de Filosofia - TODO

## Fase 1: Backend e Banco de Dados
- [x] Criar schema do banco de dados com tabelas para alunos, respostas, mapas mentais, vídeos, avaliações
- [x] Implementar funções de query no db.ts
- [x] Criar procedures tRPC para salvar respostas dos alunos
- [x] Criar procedures tRPC para upload de vídeo
- [x] Criar procedures tRPC para salvar mapa mental
- [x] Criar procedures tRPC para o painel do professor visualizar dados
- [x] Criar procedures tRPC para avaliação e atribuição de notas

## Fase 2: Página Inicial e Navegação
- [x] Criar página inicial com imagens (filosofia.jpeg, símbolo.jpeg na barra superior)
- [x] Implementar mosaico de 5 imagens (mosaico1-5) em formato círculo/pentágono
- [x] Adicionar animações JavaScript para elementos de tecnologia
- [x] Criar sistema de identificação do aluno (nome, turma, email)
- [x] Implementar navegação entre os 4 momentos

## Fase 3: Componentes dos 4 Momentos
- [x] Componente 1º Momento: Sensibilização (vídeos, nuvem de palavras)
- [x] Componente 2º Momento: Problematização (perguntas abertas)
- [x] Componente 3º Momento: Investigação (textos de filósofos, considerações)
- [x] Componente 4º Momento: Conceituação (mapa mental avançado, Padlet, vídeo)
- [x] Página de conclusão para cada momento

## Fase 4: Mapa Mental Avançado
- [x] Implementar 3 colunas identificadas (Tese, Antítese, Síntese)
- [x] Botão "Adicionar bloco de notas" colorido (5+ cores)
- [x] Botão "Adicionar texto" com opções de fonte (manuscrito, título, parágrafo)
- [x] Botão "Adicionar texto" com opções de cor (vermelho, azul, verde, amarelo, laranja, etc)
- [x] Botão "Adicionar seta" com 4 direções (cima, baixo, esquerda, direita)
- [x] Redimensionamento de elementos no mapa
- [x] Área do mapa mental expandida (min-height aumentada)
- [x] Salvar mapa mental como imagem/PDF para envio ao servidor

## Fase 5: Integração Padlet
- [x] Página com iframe/link do Padlet
- [x] Validação de clique no link Padlet
- [x] Botão "Prosseguir" habilitado após interação

## Fase 6: Upload de Vídeo
- [x] Página de upload de vídeo
- [x] Validação de duração (máximo 1 minuto)
- [x] Validação de formato de arquivo
- [x] Upload para S3/servidor
- [x] Botão "Prosseguir" habilitado após upload bem-sucedido

## Fase 7: Painel do Professor
- [x] Dashboard com lista de alunos
- [x] Visualização de respostas em texto por aluno/momento
- [ ] Visualização de mapa mental (imagem/PDF)
- [ ] Player de vídeo para assistir respostas em vídeo
- [x] Interface para atribuição de notas (0-100)
- [x] Campo de feedback/comentários
- [ ] Filtros por aluno, momento, status de avaliação
- [ ] Export de dados (CSV/PDF)

## Fase 8: Autenticação e Segurança
- [x] Sistema de login para alunos (Manus OAuth)
- [x] Sistema de login para professor (admin)
- [x] Proteção de rotas (apenas alunos autenticados)
- [x] Proteção do painel do professor (apenas admin)
- [x] Validação de dados antes de salvar

## Fase 9: Responsividade e UX
- [x] Design responsivo para mobile/tablet/desktop
- [x] Indicador de progresso entre os 4 momentos
- [x] Feedback visual para ações do usuário
- [x] Mensagens de erro e sucesso claras
- [x] Temas visuais consistentes com o HTML5 original


## Melhorias Solicitadas

### Visualização de Mapas Mentais e Vídeos
- [x] Adicionar preview de mapa mental no painel do professor
- [x] Adicionar player de vídeo para assistir respostas em vídeo
- [x] Exibir dados do mapa mental em formato visual

### Export de Dados
- [x] Implementar export em CSV com todas as respostas e notas
- [x] Implementar export em PDF com relatório completo
- [x] Adicionar botão de export no painel do professor

### Compilação e Entrega
- [x] Criar arquivo ZIP com todos os arquivos do projeto
- [x] Preparar instruções de uso e edição


## Novas Funcionalidades - Fase 2

### Notificações por Email
- [x] Criar tabela de notificações no banco de dados
- [x] Implementar função de envio de email para feedback do professor
- [x] Implementar função de notificação quando aluno completa a oficina
- [x] Criar página de preferências de notificações
- [x] Adicionar botão de envio de email no painel do professor

### Dashboard de Estatísticas
- [x] Criar página de dashboard (/statistics)
- [x] Implementar gráfico de taxa de conclusão (pizza/barra)
- [x] Implementar gráfico de distribuição de notas (histograma)
- [x] Implementar gráfico de tempo médio por momento
- [x] Implementar métricas de alunos ativos/inativos
- [x] Adicionar filtros por turma/período
- [x] Integrar ao painel do professor com botão de acesso


## Atualizações Solicitadas - Fase 3

### Design e Cores
- [x] Atualizar paleta de cores: #023e5a, #37546d, #6f98b3, #0098da, #cdecfb, #a6a6a6
- [x] Implementar backgrounds clean e limpos
- [x] Centralizar/justificar textos conforme solicitado
- [x] Adicionar movimentos e dinâmicas atrativas

### Páginas Adicionais
- [x] Criar página de "Apresentação" com conteúdo específico
- [x] Criar página de "Objetivo" com conteúdo específico
- [x] Adicionar botões de voltar nessas páginas

### Vídeos Offline
- [ ] Integrar vídeos locais (offline) para o 1º Momento
- [ ] Adicionar validação de assistência aos vídeos
- [ ] Melhorar componente de nuvem de palavras

### Mapa Mental Aprimorado
- [ ] Refinar 3 colunas: Tese, Antítese, Síntese
- [ ] Melhorar botões de adicionar blocos, textos e setas
- [ ] Aumentar área do mapa mental

### Painel do Professor
- [ ] Melhorar visualização de respostas
- [ ] Adicionar filtros avançados
- [ ] Facilitar acesso a mapas mentais e vídeos


## Bugs Críticos a Corrigir

### Salvamento de Respostas
- [x] Diagnosticar erro de salvamento de respostas
- [x] Corrigir procedures tRPC para salvar dados corretamente
- [x] Testar salvamento em todos os 4 momentos
- [x] Validar dados no banco de dados

### Mapa Mental - Posicionamento
- [x] Corrigir bug de posicionamento dos elementos (muito para baixo/direita)
- [x] Ajustar lógica de drag and drop
- [x] Testar redimensionamento de elementos
- [x] Validar posicionamento em diferentes resoluções

### Entrega
- [ ] Compilar diretório em ZIP
- [ ] Preparar instruções de uso


## Certificados em PDF - Fase 4

### Geração de Certificados
- [x] Criar procedure tRPC para gerar PDF do certificado
- [x] Implementar template de certificado profissional
- [x] Adicionar dados do aluno (nome, turma, data)
- [x] Adicionar assinatura digital do professor
- [x] Testar geração de PDF

### Página de Conclusão
- [x] Criar página final com mensagem de parabéns
- [x] Adicionar botão de download do certificado
- [x] Adicionar botão de voltar à página inicial
- [x] Integrar com procedure de geração de PDF

### Painel do Professor
- [ ] Adicionar botão para gerar certificado individual
- [ ] Adicionar funcionalidade de gerar certificados em lote
- [ ] Adicionar histórico de certificados gerados
- [ ] Permitir customização de mensagem no certificado


## Bugs Reportados - Sessão Atual

- [x] Erro ao salvar mapa mental: "Erro ao salvar mapa mental. Tente novamente."
- [x] Erro ao clicar em botões de prosseguir
- [x] Mensagem de erro vazia ("") aparecendo
- [x] Validação de dados não funcionando corretamente
- [x] Melhorado tratamento de erros com logging detalhado
- [x] Adicionadas mensagens de erro mais claras ao usuário


## Correções Finais Solicitadas

- [x] Confirmar correção do erro "Erro ao salvar resposta. Tente novamente."
- [x] Corrigir bug do mapa mental ao redimensionar/mover blocos
- [x] Remover 3 colunas do mapa mental, manter apenas palavras (Tese, Antítese, Síntese)
- [x] Remover seção "Temas da Oficina" e mosaico de imagens
- [x] Remover seção "Elementos Interativos"
- [x] Adicionar imagem de fundo "fundo.png"
- [x] Corrigir todos os erros de salvamento de respostas
- [ ] Compilar e entregar arquivo final em ZIP


## Bugs de Salvamento - Sessão Atual

- [x] Erro ao salvar respostas no Momento 1
- [x] Erro ao salvar respostas no Momento 2
- [x] Erro ao salvar respostas no Momento 3
- [x] Erro ao salvar mapa mental no Momento 4
- [x] Erro ao salvar vídeo no Momento 4
- [x] Investigar logs do servidor para identificar causa raiz
- [x] Corrigir validações de dados
- [x] Testar salvamento em todos os momentos
- [x] Corrigir imports duplicados
- [x] Melhorar criação automática de perfil do aluno


## Bug de Digitação no Mapa Mental - Corrigido

- [x] Problema: Digitação não funcionava nos blocos de notas
- [x] Causa: Evento mouseDown estava capturando cliques em elementos contentEditable
- [x] Solução: Adicionada verificação para não iniciar arrasto ao clicar em elemento editável
- [x] Testado: Digitação agora funciona perfeitamente nos blocos de notas


## Atualizações Finais - Momento 1 (Sessão Atual)

### Vídeos em Páginas Separadas
- [x] Fragmentar Momento1 em 4 páginas separadas (Video1, Video2, Video3, Reflexão)
- [x] Criar navegação entre páginas de vídeo
- [x] Implementar validação de vídeo assistido (botão "Prosseguir" desabilitado até fim)

### Atualização de Vídeos
- [x] Upload de video1_.mp4 para S3 CDN
- [x] Atualizar Momento1Video1 com novo vídeo (video1_.mp4)
- [x] Manter Momento1Video2 e Momento1Video3 com estrutura correta

### Links Clicáveis
- [x] Adicionar link clicável para letra de samba no Momento1Video1
- [x] Melhorar legenda com texto "aqui" como link
- [x] Adicionar link clicável para Menti.com no Momento1Reflexao
- [x] Melhorar texto do Menti.com com "aqui para acessar o Menti.com"
- [x] Todos os links com target="_blank" para abrir em nova aba

### Testes
- [x] Testar carregamento de video1_.mp4
- [x] Testar validação de vídeo assistido
- [x] Testar links clicáveis (samba e Menti.com)
- [x] Testar navegação entre páginas


## Atualizações do 3º Momento - Investigação (Sessão Atual)

### Página Heidegger
- [x] Atualizar texto com novo conteúdo sobre "Gestell" e "standing reserve"
- [x] Adicionar imagem livro1.jpg (The Question Concerning Technology)
- [x] Adicionar link para PDF do livro (https://bpb-us-e2.wpmucdn.com/sites.uci.edu/dist/2/2871/files/2017/01/Heidegger_TheQuestionConcerningTechnology.pdf)
- [x] Adicionar checkbox para marcar leitura do livro
- [x] Botão "Prosseguir" para próxima página (Lévy)

### Página Lévy
- [x] Atualizar texto com novo conteúdo sobre "inteligência coletiva" e cibercultura
- [x] Adicionar imagem livro2.png (Cibercultura)
- [x] Adicionar link para PDF do livro (https://materiadeapoioaotcc.pbworks.com/f/11036046-Cibercultura-Pierre-Levy.pdf)
- [x] Adicionar checkbox para marcar leitura do livro
- [x] Botão "Prosseguir" para próxima página (Bauman)

### Página Bauman
- [x] Atualizar texto com novo conteúdo sobre "modernidade líquida"
- [x] Adicionar imagem livro3.jpg (Modernidade líquida)
- [x] Adicionar link para PDF do livro
- [x] Adicionar checkbox para marcar leitura do livro
- [x] Adicionar 5 conceitos para pesquisa:
  - Redes sociais vs. Comunidades
  - Identidade e Consumo
  - Crise de Atenção e Efemeridade
  - Solidão Conectada
  - "Armadilha" das Redes
- [x] Botão "Prosseguir" para próxima página

### Imagens
- [x] Fazer upload de livro1.jpg para S3
- [x] Fazer upload de livro2.png para S3
- [x] Fazer upload de livro3.jpg para S3

### Design Updates
- [x] Arredondar simbolo.png no header (rounded-full)
- [x] Adicionar filosofia.png como rodapé (footer)


## Atualizações do 4º Momento - Conceitualização (Sessão Atual)

### 4º Momento: Conceitualização
- [x] Adicionar imagem tese.png antes do mapa mental
- [x] Adicionar link sobre dialética: https://flaylosofia.blogspot.com/2017/06/o-que-e-dialetica-dialetica-e.html
- [x] Corrigir mapa mental para permitir movimentação dos blocos
- [x] Corrigir mapa mental para permitir edição/digitação nos blocos
- [x] Fazer upload de tese.png para S3

### 4º Momento: Padlet - Manifesto Digital
- [x] Adicionar link do Padlet: https://padlet.com/lucaspolidorio1/como-queremos-que-a-tecnologia-seja-usada-na-escola-e-na-soc-9fg7x9rcfgfjzoet
- [x] Link deve abrir em nova guia


## BUG FIX - Mapa Mental (Sessão Atual)

### Problema Identificado
- [x] Blocos do mapa mental não conseguem ser movimentados
- [x] Necessário permitir drag-and-drop simultâneo com edição de texto
- [x] Melhorar UX para distinguir entre "mover" e "editar"

### Solução Implementada
- [x] Refatorar handleMouseDown para melhor detectar intenção de movimento
- [x] Adicionar visual feedback (cursor grab/grabbing, hover effects)
- [x] Testado movimentação com múltiplos tipos de elementos
- [x] Edição de texto funcionando dentro dos blocos
- [x] Instrução clara adicionada para o usuário (Ctrl/Cmd + Click para mover enquanto edita)


## Melhorias de Interatividade - Quadro da Dialética (Sessão Atual)

### Implementações Concluídas
- [x] Adicionar animações de entrada ao carregar a página (fade-in)
- [x] Hover effects nos elementos Tese, Antítese, Síntese (scale-110, shadow-2xl)
- [x] Tooltips explicativos ao passar mouse (borda pulsante)
- [x] Efeito de transição entre os elementos (setas animadas com bounce)
- [x] Cliques para expandir/colapsar informações adicionais
- [x] Cores mais vibrantes e gradientes (azul, cinza, verde)
- [x] Criar componente DialecticDiagram.tsx reutilizável
- [x] Testar interatividade em todos os 3 cards
- [x] Painel de detalhes com animação fade-in


## Melhorias de Interatividade - Mapa Mental (Sessão Atual)

### Implementações Concluídas
- [x] Redesenhar botões das ferramentas com ícones maiores e mais visuais
- [x] Adicionar animações de hover (scale, glow, bounce)
- [x] Implementar preview de cores ao adicionar blocos
- [x] Adicionar tooltips com descrições detalhadas
- [x] Implementar contador de elementos adicionados
- [x] Adicionar efeito visual ao adicionar novo elemento (pop animation)
- [x] Melhorar layout das ferramentas (grid responsivo)
- [x] Criar componente MentalMapToolbar.tsx reutilizável
- [x] Organizar ferramentas em 3 seções (Blocos, Textos, Setas)
- [x] Testar interatividade com clique em botão
- [x] Validar atualização do contador de elementos


## Melhorias de Interatividade - Área do Mapa Mental (Sessão Atual)

### Implementações Concluídas
- [x] Adicionar fundo animado com padrão grid ou gradiente
- [x] Melhorar visual das seções TESE, ANTÍTESE, SÍNTESE com cores e ícones
- [x] Adicionar efeito pop ao adicionar novo elemento
- [x] Implementar glow/brilho ao passar mouse sobre elementos
- [x] Adicionar animação de bounce ao arrastar elementos
- [x] Melhorar feedback visual do drop
- [x] Adicionar linhas divisórias entre as seções
- [x] Implementar hover effects (scale-105, shadow-2xl)
- [x] Testar interatividade com adição de elementos
- [x] Validar efeitos visuais (glow, pop, hover)


## Alterações Solicitadas - Momento 2 (Sessão Atual)

- [x] Remover primeira página do Momento2 (4 perguntas iniciais)
- [x] Atualizar segunda página com novo texto inicial sobre problematização
- [x] Manter 3 perguntas: Mocidade Independente, Homo Videns, Você está perdido
- [x] Validar limite 50-200 palavras para cada resposta
- [x] Garantir persistência de dados no localStorage
- [x] Criar/atualizar página de conclusão do Momento2
- [x] Testar navegação: Voltar → Home, Prosseguir → Conclusão
- [x] Validar exibição de respostas no Painel do Professor

## Correções - Ferramentas do Mapa Mental (Sessão Atual)

### Problemas Identificados
- [x] Ferramentas muito grandes e desorganizadas
- [x] Quadros não estão bem alinhados
- [x] Ferramentas posicionadas incorretamente (não acima do mapa)
- [x] Imagem tese.png não está sendo exibida nas ferramentas

### Correções Implementadas
- [x] Reduzir tamanho dos botões das ferramentas
- [x] Reduzir tamanho dos quadros de descrição
- [x] Alinhar melhor os quadros em grid responsivo
- [x] Posicionar ferramentas acima da área do mapa mental
- [x] Adicionar imagem tese.png acima das ferramentas
- [x] Testar layout em diferentes resoluções


## Melhorias de Layout - Momento4 (Sessão Atual)

### Alterações Implementadas
- [x] Remover emojis do quadro "A Dialética" (DialecticDiagram)
- [x] Alinhar melhor os quadros TESE, ANTÍTESE, SÍNTESE
- [x] Mover dica para entre as ferramentas e o quadro do mapa mental
- [x] Testar layout responsivo


## BUG FIX - Quadro da Dialética e Seleção de Cores (Sessão Atual)

### Problemas Identificados
- [x] Quadradinhos do quadro da dialética não estão alinhados verticalmente
- [x] Falta seta na SÍNTESE (deveria ter seta como TESE e ANTÍTESE)
- [x] Blocos não saem na cor selecionada quando clica nas cores

### Correções Implementadas
- [x] Ajustar alinhamento dos cards no DialecticDiagram (items-stretch, justify-start)
- [x] Adicionar seta após SÍNTESE com opacity-0 para manter consistência visual
- [x] Verificar lógica de seleção de cor no MentalMapToolbar e Momento4
- [x] Testar seleção de cores com múltiplos blocos
- [x] Validar que blocos saem na cor correta (testado com rosa)


## Melhorias - Seta na SÍNTESE (Sessão Atual)

- [x] Adicionar seta visível embaixo da SÍNTESE (remover opacity-0)
- [x] Testar seta na página
- [x] Validar alinhamento e animação (bounce)


## Atualização Final - 3º Momento: Investigação (Sessão Atual)

### Página Heidegger
- [x] Atualizar texto sobre Martin Heidegger (novo texto fornecido)
- [x] Manter imagem livro1.jpg
- [x] Manter link para PDF
- [x] Manter checkbox de leitura
- [x] Manter botão Prosseguir

### Página Lévy
- [x] Atualizar texto sobre Pierre Lévy (novo texto fornecido)
- [x] Manter imagem livro2.png
- [x] Manter link para PDF
- [x] Manter checkbox de leitura
- [x] Manter botão Prosseguir

### Página Bauman
- [x] Atualizar texto sobre Zygmunt Bauman (novo texto fornecido)
- [x] Manter imagem livro3.jpg
- [x] Manter link para PDF
- [x] Manter checkbox de leitura
- [x] Adicionar 5 conceitos para pesquisa
- [x] Manter botão Prosseguir


## Refatoração - 3º Momento: Investigação (Sessão Atual)

- [x] Reescrever Momento3Heidegger.tsx com estrutura correta (descrição inicial + Heidegger + livro)
- [x] Testar página no navegador
- [x] Validar layout e funcionalidade


## Separação de Filósofos em 3 Páginas (Sessão Atual)

- [x] Refatorar Momento3Levy.tsx com estrutura correta (descrição, Lévy, livro)
- [x] Refatorar Momento3Bauman.tsx com estrutura correta (descrição, Bauman, livro, conceitos)
- [x] Testar navegação entre as três páginas
- [x] Validar barra de progresso (33%, 66%, 100%)


## Separação Completa de Filósofos - Sessão Atual (Correção)

- [x] Refatorar Momento3.tsx para ser página de entrada/índice do 3º Momento
- [x] Verificar Momento3Heidegger.tsx como primeira página individual
- [x] Verificar Momento3Levy.tsx como segunda página individual
- [x] Verificar Momento3Bauman.tsx como terceira página individual
- [x] Atualizar App.tsx com rotas corretas (/momento3, /momento3-heidegger, /momento3-levy, /momento3-bauman)
- [x] Testar navegação completa entre as três páginas
- [x] Validar que cada página tem seu próprio arquivo .tsx individualizado


## Alterações Solicitadas - Sessão Atual

- [x] Alterar formato da imagem filosofia.png para retangular na página inicial
- [x] Trocar imagem de Zygmunt Bauman para bauman.jpg no 3º Momento
- [x] Corrigir botão voltar do 3º Momento (não está funcionando)
- [x] Trocar imagem tese.png por tese_.png no 4º Momento
- [x] Adicionar nome responsável "Lucas Henrique Santos Polidorio" no painel do Professor

## Alterações Solicitadas - Sessão Atual

- [x] Extrair e adicionar imagem bauman.jpg do zip1 ao 3º Momento
- [x] Substituir imagem tese.png por tese_.png no 4º Momento
- [x] Corrigir botão voltar do 4º Momento para retornar à Home
- [x] Implementar validação de respostas obrigatórias no 3º Momento
- [x] Implementar salvamento de dados no 3º Momento (Momento3Heidegger, Momento3Levy, Momento3Bauman)


## Edições Solicitadas - Sessão Atual

- [x] Implementar validação obrigatória de respostas no 3º Momento (caixas de texto obrigatórias)
- [x] Criar página de conclusão do 3º Momento (Momento3Conclusao.tsx) com mensagem de parabéns
- [x] Adicionar imagens dos livros: livro2.png (Lévy) e livro3.jpg (Bauman)
- [x] Atualizar rotas no App.tsx para incluir Momento3Conclusao
- [x] Testar navegação completa do 3º Momento


## Alterações Solicitadas - Atualização do 3º Momento

- [ ] Atualizar Momento3Heidegger.tsx com novo texto e 5 conceitos específicos
- [ ] Atualizar Momento3Levy.tsx com novo texto e 5 conceitos específicos
- [ ] Atualizar Momento3Bauman.tsx com novo texto e 5 conceitos específicos
- [ ] Adicionar caixa de perguntas obrigatória em cada filósofo: "Transcreva as suas considerações sobre o livro e sobre os conceitos comentados:"
- [ ] Extrair e adicionar imagens livro2.png e livro3.jpg do zip novozip
- [ ] Testar todas as alterações


## Alterações Finais - 3º Momento (Sessão Atual)

- [x] Atualizar Momento3Heidegger.tsx com novo texto e 5 conceitos (A essência da técnica, Armação, Manancial, Salvação, Quatro causas)
- [x] Atualizar Momento3Levy.tsx com novo texto e 5 conceitos (Ciberespaço, Interconexão, Virtualização, Novas relações com o saber, Reconfiguração da espacialidade)
- [x] Atualizar Momento3Bauman.tsx com novo texto e 5 conceitos (Redes sociais vs Comunidades, Identidade e Consumo, Crise de Atenção, Solidão Conectada, Armadilha das Redes)
- [x] Adicionar caixas de perguntas obrigatórias: "Transcreva as suas considerações sobre o livro e sobre os conceitos comentados:"
- [x] Extrair e adicionar imagens livro2.png e livro3.jpg do zip novozip
- [x] Testar todas as alterações no navegador
- [x] Validar que todas as 3 páginas exibem corretamente os conceitos e as imagens dos livros


## Reorganização da Estrutura do 3º Momento - Sessão Atual

- [x] Reorganizar Momento3Heidegger.tsx com nova estrutura (autor → considerações autor → livro → conceitos → considerações livro → prosseguir)
- [x] Reorganizar Momento3Levy.tsx com nova estrutura
- [x] Reorganizar Momento3Bauman.tsx com nova estrutura
- [x] Testar nova estrutura no navegador para os três filósofos
- [x] Validar que ambas as caixas de resposta são obrigatórias


## Implementação do Modelo de Certificado da Instituição - Sessão Atual

- [x] Analisar estrutura do modelo de certificado PDF fornecido
- [x] Copiar arquivo certificado_.pdf para o diretório public do projeto
- [x] Implementar geração de certificado usando PDFDocument.load() para carregar o template
- [x] Substituir "Nome do aluno" pelo nome do aluno logado
- [x] Manter professor "Prof. Lucas Henrique S Polidório" no certificado
- [x] Testar geração de certificado com nome do aluno
- [x] Validar que o certificado gerado segue o modelo da instituição


## Correção de Substituição de Nome no Certificado - Sessão Atual

- [x] Identificar os dois locais onde "Nome do aluno" aparece no certificado PDF
- [x] Substituir "Nome do aluno" em ambos os locais usando mesma fonte e posição
- [x] Testar substituição no navegador

## Correção Final - Remover e Substituir Texto no Certificado

- [x] Analisar estrutura do PDF para localizar coordenadas exatas do texto "Nome do aluno"
- [x] Implementar função para remover texto existente e inserir novo nome no mesmo espaço
- [x] Testar remoção e substituição no navegador
- [x] Validar que apenas o nome do aluno aparece no espaço correto


## Implementação com Novo Template - Sessão Atual

- [x] Analisar novo template de certificado fornecido pelo usuário
- [x] Copiar novo template para o projeto
- [x] Implementar geração de certificado com nome do aluno, data e professor
- [x] Testar geração de certificado no navegador
- [x] Validar que certificado foi gerado corretamente com todas as informações


## Sistema de Acesso para Professor - Sessão Atual

- [x] Criar tabela de professor no banco de dados
- [x] Promover usuário lh.polidorio@gmail.com como professor
- [x] Implementar dashboard do professor com visualização de alunos
- [x] Adicionar visualização de respostas dos alunos
- [x] Implementar funcionalidade de feedback e comentários
- [x] Adicionar relatórios e estatísticas de desempenho
- [x] Implementar gerenciamento de conteúdo da oficina
- [x] Testar acesso do professor no navegador


## Sistema de Código de Acesso para Professor - Sessão Atual

- [ ] Criar tabela de códigos de acesso no banco de dados
- [ ] Implementar página de inserção de código
- [ ] Criar procedure tRPC para validar código
- [ ] Atualizar ProfessorDashboard para aceitar código
- [ ] Gerar código de acesso para o professor
- [ ] Testar acesso com código


## Novas Modificações Solicitadas - Sessão Atual

### Fase 1: 2º Momento - Problematização
- [x] Adicionar limite de 50-200 palavras na primeira página
- [x] Criar segunda página com conteúdo de problematização
- [x] Implementar 3 perguntas com caixas de resposta (50-200 palavras cada)
- [x] Salvar respostas da segunda página no banco de dados
- [x] Exibir respostas no Painel do Professor

### Fase 2: 3º Momento - Investigação
- [ ] Adicionar limite de 50-200 palavras em todas as caixas
- [ ] Substituir "Martin Heidegger" por "Giovanni Sartori"
- [ ] Substituir imagem heidegger.jpg por sartori.jpg
- [ ] Atualizar texto sobre Sartori
- [ ] Substituir imagem livro1.jpg por capitulo1.jpg
- [ ] Atualizar texto sobre "Homo Videns"
- [ ] Adicionar link para PDF do artigo (urutagua.uem.br)
- [ ] Adicionar texto "Sugerimos que leia o capítulo 1..."
- [ ] Corrigir link do livro de Zygmunt Bauman
- [ ] Verificar salvamento de todas as 6 respostas

### Fase 3: Certificado
- [x] Substituir modelo de certificado por certificadofinal.pdf
- [x] Adicionar apenas nome do aluno no certificado
- [x] Remover outras informações

### Fase 4: Painel do Professor
- [ ] Corrigir salvamento de mapa mental
- [ ] Corrigir salvamento de vídeo
- [ ] Melhorar interface de exibição de respostas
- [ ] Separar respostas por pergunta
- [ ] Tornar mais legível e dinâmico

### Fase 5: Testes e Entrega
- [ ] Testar limite de palavras em Problematização
- [ ] Testar segunda página de Problematização
- [ ] Testar limite de palavras em Investigação
- [ ] Testar salvamento de mapa mental
- [ ] Testar salvamento de vídeo
- [ ] Testar novo certificado
- [ ] Testar interface do Painel do Professor
- [ ] Criar checkpoint final

## Alterações Solicitadas - 3º Momento Investigação (Sessão Atual)

- [x] Extrair imagens han.jpeg e foto1.jpg do new.zip
- [x] Fazer upload de han.jpeg e foto1.jpg para S3 CDN
- [x] Substituir Giovanni Sartori por Byung-Chul Han no componente
- [x] Atualizar imagem de sartori.jpg para han.jpeg
- [x] Atualizar conteúdo sobre Byung-Chul Han com novo texto detalhado
- [x] Substituir texto sobre Homo Videns por texto sobre Sociedade do Cansaço
- [x] Atualizar link para artigo El País
- [x] Substituir imagem capitulo1.jpg por foto1.jpg
- [x] Atualizar texto de busca ativa com conceitos de Byung-Chul Han
- [x] Testar alterações e validar exibição de respostas
- [x] Validar links clicaveis

## Correção de Bug - Respostas não aparecem no Painel do Professor (Sessão Atual)

- [x] Corrigir verificação de role no Professor.tsx (aceitar "professor" além de "admin")
- [x] Verificar se criação de aluno está funcionando corretamente
- [x] Testar fluxo completo de salvamento de respostas
- [x] Validar exibição de respostas no Painel do Professor
- [x] Criar testes para validar fluxo de salvamento

## Correção de Salvamento de Respostas - Todos os Momentos (Sessão Atual)

- [x] Analisar fluxo de salvamento em Momento1, Momento2, Momento3, Momento4
- [x] Implementar salvamento automático ao final de cada momento
- [x] Garantir que respostas sejam salvas imediatamente após preenchimento
- [x] Investigar problema de salvamento no Momento 3 (respostas não salvam)
- [x] Investigar problema de mapa mental não sendo salvo no Momento 3
- [x] Investigar problema de vídeo não sendo salvo no Momento 3
- [x] Corrigir fluxo de salvamento para todos os tipos de dados
- [x] Testar salvamento de cada tipo de dado (resposta, mapa mental, vídeo)
- [x] Validar que dados aparecem no Painel do Professor

## Correção Definitiva - Salvamento e Exibição no Painel (Sessão Atual)

- [x] Separar respostas do Momento 3 em sub-momentos (3a=Han, 3b=Lévy, 3c=Bauman)
- [x] Corrigir UPSERT para não sobrescrever respostas de sub-momentos diferentes
- [x] Atualizar schema do banco de dados para aceitar enum 3a, 3b, 3c
- [x] Migrar banco de dados com ALTER TABLE
- [x] Atualizar Momento3Heidegger.tsx para salvar com moment "3a"
- [x] Atualizar Momento3Levy.tsx para salvar com moment "3b"
- [x] Atualizar Momento3Bauman.tsx para salvar com moment "3c"
- [x] Atualizar Professor.tsx para exibir sub-momentos separadamente
- [x] Atualizar ProfessorDashboard.tsx para exibir sub-momentos
- [x] Formatar respostas JSON para exibição legível no Painel (formatResponseText)
- [x] Corrigir tipo de selectedMoment para aceitar sub-momentos
- [x] Atualizar saveEvaluation para aceitar sub-momentos
- [x] Todos os 102 testes passando

## Correções Solicitadas - Remoção Momento3MentalMapVideo (Sessão Atual)

- [ ] Remover componente Momento3MentalMapVideo.tsx
- [ ] Remover rota /momento3-mental-map-video do App.tsx
- [ ] Ajustar navegação do Momento3Bauman para ir direto à conclusão do Momento 3
- [ ] Garantir que cada momento salve respostas ao clicar Prosseguir (independente)
- [ ] Verificar que Momento 1, 2, 3 salvam sem depender do 4º momento
