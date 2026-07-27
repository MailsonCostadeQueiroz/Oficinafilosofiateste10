# Diagnóstico Completo - Respostas não aparecem no Painel do Professor

## Causa Raiz Identificada

### Problema 1: Duplicação de respostas (CORRIGIDO)
- `saveStudentResponse` em `db.ts` fazia INSERT simples sem verificar duplicatas
- Agora faz DELETE antes de INSERT para garantir uma resposta por aluno+momento
- Limpeza de duplicatas existentes feita via SQL

### Problema 2: getStudentData incompleto (CORRIGIDO)
- Não retornava `progress`, `evaluations`, `mentalMap` (singular), `video` (singular)
- ProfessorDashboard.tsx esperava esses campos
- Agora retorna todos os campos necessários para ambos os painéis

### Problema 3: getAllStudentResponses sem ordenação (CORRIGIDO)
- Retornava respostas sem ORDER BY
- `.find()` no frontend pegava a primeira (possivelmente antiga/vazia)
- Agora retorna ordenado por createdAt DESC

### Problema 4: Verificação de role no Professor.tsx (CORRIGIDO ANTERIORMENTE)
- Aceitava apenas "admin", agora aceita "admin" OU "professor"

## Estrutura de Painéis

1. **Professor.tsx** (`/professor`) - Painel principal, acesso via Home para admin/professor
   - Usa: getStudentData, getEvaluations, getMentalMaps, getVideos, getOverallEvaluation
   - Exibe respostas via `responses.find((r) => r.moment === moment)`

2. **ProfessorDashboard.tsx** (`/professor-dashboard`) - Painel alternativo via DirectAccess
   - Usa: getStudentData (espera mentalMap, video, progress, evaluations)
   - Exibe respostas via `studentData?.responses?.find((r) => r.moment === selectedMoment)`

3. **DirectAccess.tsx** (`/acesso-direto`) - Redireciona para `/professor-dashboard`

## Fluxo de Salvamento por Momento

- **Momento 1**: Momento1Reflexao.tsx → saveResponse(moment: "1") + updateProgress(moment1Completed: 1)
- **Momento 2**: Momento2.tsx → saveResponse(moment: "2") + updateProgress(moment2Completed: 1)
- **Momento 3**: Momento3Heidegger.tsx → saveResponse(moment: "3") [parcial]
                  Momento3Levy.tsx → saveResponse(moment: "3") [sobrescreve]
                  Momento3Bauman.tsx → saveResponse(moment: "3") [sobrescreve]
- **Momento 4**: Momento4.tsx → saveMentalMap + saveResponse(moment: "4") + saveVideo + updateProgress

## Problema Restante: Momento 3 sobrescreve respostas

O Momento 3 tem 3 sub-páginas (Heidegger, Levy, Bauman) que todas salvam com moment: "3".
Com o UPSERT, cada sub-página sobrescreve a anterior.
Solução: Usar moment "3a", "3b", "3c" ou concatenar todas as respostas.

## Arquivos Modificados

- `server/db.ts` - UPSERT em saveStudentResponse, ORDER BY em getAllStudentResponses
- `server/routers.ts` - getStudentData retorna progress, evaluations, mentalMap, video
