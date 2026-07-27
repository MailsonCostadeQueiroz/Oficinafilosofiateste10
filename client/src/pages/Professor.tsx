import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";

interface Student {
  id: number;
  userId: number;
  studentName: string;
  studentEmail: string;
  class: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface StudentResponse {
  id: number;
  studentId: number;
  moment: string;
  responseText: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface Evaluation {
  id: number;
  studentId: number;
  moment: string;
  grade: number | null;
  feedback: string | null;
  createdAt: Date;
  updatedAt: Date;
  evaluatedAt: Date | null;
}

interface MentalMap {
  id: number;
  studentId: number;
  mapData: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface Video {
  id: number;
  studentId: number;
  videoUrl: string;
  videoDuration: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export default function Professor() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [responses, setResponses] = useState<StudentResponse[]>([]);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [mentalMaps, setMentalMaps] = useState<MentalMap[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMoment, setSelectedMoment] = useState<string>("1");
  const [grade, setGrade] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [activeTab, setActiveTab] = useState<"resposta" | "mapa" | "video">(
    "resposta"
  );
  const [overallGrade, setOverallGrade] = useState(0);
  const [overallFeedback, setOverallFeedback] = useState("");
  const [overallEvaluation, setOverallEvaluation] = useState<any>(null);

  const getAllStudentsQuery = trpc.oficina.getAllStudents.useQuery();
  const getStudentDataQuery = trpc.oficina.getStudentData.useQuery(
    { studentId: selectedStudent?.id || 0 },
    { enabled: !!selectedStudent }
  );
  const getEvaluationsQuery = trpc.oficina.getEvaluations.useQuery(
    { studentId: selectedStudent?.id || 0 },
    { enabled: !!selectedStudent }
  );
  const getMentalMapsQuery = trpc.oficina.getMentalMaps.useQuery(
    { studentId: selectedStudent?.id || 0 },
    { enabled: !!selectedStudent }
  );
  const getVideosQuery = trpc.oficina.getVideos.useQuery(
    { studentId: selectedStudent?.id || 0 },
    { enabled: !!selectedStudent }
  );
  const saveEvaluationMutation = trpc.oficina.saveEvaluation.useMutation();
  const getOverallEvaluationQuery = trpc.oficina.getOverallEvaluation.useQuery(
    { studentId: selectedStudent?.id || 0 },
    { enabled: !!selectedStudent }
  );
  const saveOverallEvaluationMutation = trpc.oficina.saveOverallEvaluation.useMutation();

  // Carregar lista de alunos
  useEffect(() => {
    if (getAllStudentsQuery.data) {
      setStudents(getAllStudentsQuery.data);
    }
  }, [getAllStudentsQuery.data]);

  // Carregar dados do aluno selecionado
  useEffect(() => {
    if (getStudentDataQuery.data) {
      setResponses(getStudentDataQuery.data.responses || []);
    }
  }, [getStudentDataQuery.data]);

  // Carregar avaliações
  useEffect(() => {
    if (getEvaluationsQuery.data) {
      setEvaluations(getEvaluationsQuery.data);
    }
  }, [getEvaluationsQuery.data]);

  // Carregar mapas mentais
  useEffect(() => {
    if (getMentalMapsQuery.data) {
      setMentalMaps(getMentalMapsQuery.data);
    }
  }, [getMentalMapsQuery.data]);

  // Carregar vídeos
  useEffect(() => {
    if (getVideosQuery.data) {
      setVideos(getVideosQuery.data);
    }
  }, [getVideosQuery.data]);

  // Carregar avaliação geral
  useEffect(() => {
    if (getOverallEvaluationQuery.data) {
      setOverallEvaluation(getOverallEvaluationQuery.data);
      setOverallGrade(getOverallEvaluationQuery.data?.overallGrade || 0);
      setOverallFeedback(getOverallEvaluationQuery.data?.overallFeedback || "");
    }
  }, [getOverallEvaluationQuery.data]);

  const handleSaveEvaluation = async () => {
    if (!selectedStudent) {
      toast.error("Selecione um aluno!");
      return;
    }

    if (grade < 0 || grade > 100) {
      toast.error("A nota deve estar entre 0 e 100!");
      return;
    }

    setLoading(true);
    try {
      await saveEvaluationMutation.mutateAsync({
        studentId: selectedStudent.id,
        moment: selectedMoment as "1" | "2" | "3" | "3a" | "3b" | "3c" | "4",
        grade: grade,
        feedback: feedback,
      });

      toast.success("Avaliação salva com sucesso!");
      setGrade(0);
      setFeedback("");
      getEvaluationsQuery.refetch();
    } catch (error) {
      toast.error("Erro ao salvar avaliação.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveOverallEvaluation = async () => {
    if (!selectedStudent) {
      toast.error("Selecione um aluno!");
      return;
    }

    if (overallGrade < 0 || overallGrade > 100) {
      toast.error("A nota deve estar entre 0 e 100!");
      return;
    }

    setLoading(true);
    try {
      await saveOverallEvaluationMutation.mutateAsync({
        studentId: selectedStudent.id,
        overallGrade: overallGrade,
        overallFeedback: overallFeedback,
      });

      toast.success("Avaliação geral salva com sucesso!");
      getOverallEvaluationQuery.refetch();
    } catch (error) {
      toast.error("Erro ao salvar avaliação geral.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getResponseForMoment = (moment: string) => {
    return responses.find((r) => r.moment === moment);
  };

  const formatResponseText = (responseText: string | null) => {
    if (!responseText) return "Sem resposta";
    try {
      const parsed = JSON.parse(responseText);
      // Momento 1: palavras + menti
      if (parsed.palavras) {
        return (
          <div className="space-y-2">
            <p><strong>Palavras:</strong> {Array.isArray(parsed.palavras) ? parsed.palavras.join(", ") : parsed.palavras}</p>
            {parsed.mentiRealizado && <p className="text-green-600">\u2713 Menti realizado</p>}
          </div>
        );
      }
      // Momento 2: problematizações
      if (parsed.problematizacao1 || parsed.problematizacao2 || parsed.problematizacao3) {
        return (
          <div className="space-y-3">
            {parsed.problematizacao1 && (
              <div>
                <p className="font-semibold text-xs text-gray-600 mb-1">Pergunta 1 (V\u00eddeo Mocidade Independente):</p>
                <p>{parsed.problematizacao1}</p>
              </div>
            )}
            {parsed.problematizacao2 && (
              <div>
                <p className="font-semibold text-xs text-gray-600 mb-1">Pergunta 2 (Homo Videns):</p>
                <p>{parsed.problematizacao2}</p>
              </div>
            )}
            {parsed.problematizacao3 && (
              <div>
                <p className="font-semibold text-xs text-gray-600 mb-1">Pergunta 3 (Voc\u00ea est\u00e1 perdido no mundo):</p>
                <p>{parsed.problematizacao3}</p>
              </div>
            )}
          </div>
        );
      }
      // Momento 3: investigação (respostas de busca ativa)
      if (parsed.buscaAtiva || parsed.reflexao || parsed.heidegger || parsed.levy || parsed.bauman) {
        return (
          <div className="space-y-3">
            {Object.entries(parsed).map(([key, value]) => (
              <div key={key}>
                <p className="font-semibold text-xs text-gray-600 mb-1">{key}:</p>
                <p>{String(value)}</p>
              </div>
            ))}
          </div>
        );
      }
      // Fallback: exibir todas as chaves do JSON
      return (
        <div className="space-y-2">
          {Object.entries(parsed).map(([key, value]) => (
            <div key={key}>
              <p className="font-semibold text-xs text-gray-600 mb-1">{key}:</p>
              <p>{String(value)}</p>
            </div>
          ))}
        </div>
      );
    } catch (e) {
      // Se não é JSON, exibir como texto simples
      return <p className="whitespace-pre-wrap">{responseText}</p>;
    }
  };

  const getEvaluationForMoment = (moment: string) => {
    return evaluations.find((e) => e.moment === moment);
  };

  const momentLabels: Record<string, string> = {
    "1": "Sensibilização",
    "2": "Problematização",
    "3": "Investigação",
    "3a": "Investigação - Byung-Chul Han",
    "3b": "Investigação - Pierre L\u00e9vy",
    "3c": "Investigação - Zygmunt Bauman",
    "4": "Conceituação",
  };

  const getResponsesForMoment3 = () => {
    return responses.filter((r) => r.moment === '3a' || r.moment === '3b' || r.moment === '3c' || r.moment === '3');
  };

  // Verificar se é professor ou admin
  if (user?.role !== "admin" && user?.role !== "professor") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center py-12 px-4">
        <div className="text-center bg-white rounded-lg shadow-lg p-12">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Acesso Negado
          </h1>
          <p className="text-gray-600 mb-8">
            Apenas professores podem acessar este painel.
          </p>
          <Button onClick={() => navigate("/")} className="bg-blue-600">
            Voltar para Início
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Painel do Professor
          </h1>
          <p className="text-gray-600 mb-2">
            Visualize, avalie e atribua notas às respostas dos alunos
          </p>
          <p className="text-sm text-gray-500">
            <strong>Responsável:</strong> Lucas Henrique Santos Polidorio
          </p>
        </div>

        {/* Layout de duas colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Coluna 1: Lista de Alunos */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Alunos</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {students.length === 0 ? (
                <p className="text-gray-600">Nenhum aluno registrado ainda.</p>
              ) : (
                students.map((student) => (
                  <button
                    key={student.id}
                    onClick={() => setSelectedStudent(student)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedStudent?.id === student.id
                        ? "bg-green-600 text-white"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    <p className="font-semibold">{student.studentName}</p>
                    <p className="text-sm opacity-75">{student.class}</p>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Coluna 2 e 3: Dados do Aluno */}
          {selectedStudent ? (
            <>
              {/* Coluna 2: Respostas */}
              <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Respostas
                </h2>
                <div className="space-y-3">
                  {(["1", "2", "3a", "3b", "3c", "4"] as const).map((moment) => {
                    const response = getResponseForMoment(moment);
                    const evaluation = getEvaluationForMoment(moment);
                    return (
                      <div
                        key={moment}
                        className="p-3 rounded-lg border-2 border-gray-200 hover:border-green-600 cursor-pointer transition-all"
                        onClick={() => {
                          setSelectedMoment(moment as any);
                          setActiveTab("resposta");
                        }}
                      >
                        <p className="font-semibold text-gray-800">
                          {momentLabels[moment]}
                        </p>
                        <p className="text-xs text-gray-600">
                          {response ? "✓ Respondido" : "✗ Não respondido"}
                        </p>
                        {evaluation && (
                          <p className="text-xs text-green-600 font-semibold">
                            Nota: {evaluation.grade}/100
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Coluna 3: Avaliação */}
              <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Avaliar
                </h2>

                {getResponseForMoment(selectedMoment) ? (
                  <div className="space-y-4">
                    {/* Abas */}
                    <div className="flex gap-2 border-b-2 border-gray-200 flex-wrap">
                      <button
                        onClick={() => setActiveTab("resposta")}
                        className={`px-4 py-2 font-semibold transition-all ${
                          activeTab === "resposta"
                            ? "text-green-600 border-b-2 border-green-600"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        Resposta
                      </button>
                      <button
                        onClick={() => setActiveTab("mapa")}
                        className={`px-4 py-2 font-semibold transition-all ${
                          activeTab === "mapa"
                            ? "text-green-600 border-b-2 border-green-600"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        Mapa Mental {mentalMaps.length === 0 && "(vazio)"}
                      </button>
                      <button
                        onClick={() => setActiveTab("video")}
                        className={`px-4 py-2 font-semibold transition-all ${
                          activeTab === "video"
                            ? "text-green-600 border-b-2 border-green-600"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        Vídeo {videos.length === 0 && "(vazio)"}
                      </button>
                    </div>

                    {/* Conteúdo das Abas */}
                    {activeTab === "resposta" && (
                      <div>
                        <p className="text-sm font-semibold text-gray-800 mb-2">
                          Resposta do Aluno:
                        </p>
                        <div className="bg-gray-50 rounded-lg p-3 max-h-60 overflow-y-auto text-sm text-gray-700 border-2 border-gray-200">
                          {formatResponseText(getResponseForMoment(selectedMoment)?.responseText || null)}
                        </div>
                      </div>
                    )}

                    {activeTab === "mapa" && (
                      <div>
                        <p className="text-sm font-semibold text-gray-800 mb-2">
                          Mapa Mental:
                        </p>
                        {mentalMaps.length === 0 ? (
                          <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 text-center text-gray-600">
                            <p>Nenhum mapa mental enviado pelo aluno</p>
                          </div>
                        ) : (
                          <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 max-h-96 overflow-y-auto">
                            {mentalMaps.map((map) => {
                            try {
                              const mapData = map.mapData ? JSON.parse(map.mapData) : [];
                              return (
                                <div key={map.id} className="space-y-3">
                                  <div className="grid grid-cols-3 gap-3">
                                    {["tese", "antitese", "sintese"].map(
                                      (col) => (
                                        <div
                                          key={col}
                                          className="bg-white rounded-lg p-3 border-2 border-gray-300"
                                        >
                                          <h4 className="font-bold text-gray-800 mb-2 text-center text-sm">
                                            {col === "tese"
                                              ? "Tese"
                                              : col === "antitese"
                                              ? "Antítese"
                                              : "Síntese"}
                                          </h4>
                                          <div className="space-y-2 text-xs">
                                            {mapData
                                              .filter(
                                                (el: any) => el.column === col
                                              )
                                              .map((el: any) => (
                                                <div
                                                  key={el.id}
                                                  className="p-2 rounded bg-gray-50 border-l-2"
                                                  style={{
                                                    borderLeftColor:
                                                      el.color || "#ccc",
                                                  }}
                                                >
                                                  <p className="text-gray-700">
                                                    {el.content}
                                                  </p>
                                                </div>
                                              ))}
                                          </div>
                                        </div>
                                      )
                                    )}
                                  </div>
                                </div>
                              );
                            } catch (e) {
                              return (
                                <p key={map.id} className="text-gray-600">
                                  Erro ao exibir mapa mental
                                </p>
                              );
                            }
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === "video" && (
                      <div>
                        <p className="text-sm font-semibold text-gray-800 mb-2">
                          Vídeo da Resposta:
                        </p>
                        {videos.length === 0 ? (
                          <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 text-center text-gray-600">
                            <p>Nenhum vídeo enviado pelo aluno</p>
                          </div>
                        ) : (
                          <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200">
                            {videos.map((video) => (
                            <div key={video.id} className="space-y-3">
                              <video
                                controls
                                className="w-full rounded-lg shadow-lg max-h-96"
                              >
                                <source
                                  src={video.videoUrl}
                                  type="video/mp4"
                                />
                                Seu navegador não suporta vídeo HTML5.
                              </video>
                              <p className="text-xs text-gray-600">
                                Duração: {video.videoDuration || 0}s
                              </p>
                            </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Nota */}
                    <div className="border-t-2 border-gray-200 pt-4">
                      <label className="block text-sm font-semibold text-gray-800 mb-2">
                        Nota (0-100):
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={grade}
                        onChange={(e) => setGrade(Number(e.target.value))}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                      />
                    </div>

                    {/* Feedback */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-2">
                        Feedback:
                      </label>
                      <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Escreva seu feedback..."
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                        rows={4}
                      />
                    </div>

                    {/* Botão Salvar */}
                    <Button
                      onClick={handleSaveEvaluation}
                      disabled={loading}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      {loading ? "Salvando..." : "Salvar Avaliação"}
                    </Button>

                    {/* Avaliação Anterior */}
                    {getEvaluationForMoment(selectedMoment) && (
                      <div className="bg-green-50 rounded-lg p-3 border-2 border-green-200">
                        <p className="text-sm font-semibold text-green-800 mb-2">
                          Avaliação Anterior:
                        </p>
                        <p className="text-sm text-gray-700">
                          Nota:{" "}
                          {getEvaluationForMoment(selectedMoment)?.grade}/100
                        </p>
                        {getEvaluationForMoment(selectedMoment)?.feedback && (
                          <p className="text-sm text-gray-700 mt-2">
                            {getEvaluationForMoment(selectedMoment)?.feedback}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-600">
                    Este aluno ainda não respondeu este momento.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-12 text-center">
              <p className="text-gray-600 text-lg">
                Selecione um aluno para visualizar suas respostas
              </p>
            </div>
          )}
        </div>

        {/* Seção de Avaliação Geral */}
        {selectedStudent && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Avaliação Geral do Aluno
            </h2>
            <div className="space-y-4">
              {/* Nota Geral */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Nota Geral (0-100):
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={overallGrade}
                  onChange={(e) => setOverallGrade(Number(e.target.value))}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>

              {/* Feedback Geral */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Feedback Geral:
                </label>
                <textarea
                  value={overallFeedback}
                  onChange={(e) => setOverallFeedback(e.target.value)}
                  placeholder="Escreva seu feedback geral sobre o desempenho do aluno..."
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  rows={4}
                />
              </div>

              {/* Botão Salvar Avaliação Geral */}
              <Button
                onClick={handleSaveOverallEvaluation}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Salvando..." : "Salvar Avaliação Geral"}
              </Button>

              {/* Avaliação Geral Anterior */}
              {overallEvaluation && (
                <div className="bg-blue-50 rounded-lg p-3 border-2 border-blue-200">
                  <p className="text-sm font-semibold text-blue-800 mb-2">
                    Última Avaliação Geral:
                  </p>
                  <p className="text-sm text-gray-700">
                    Nota: {overallEvaluation.overallGrade}/100
                  </p>
                  {overallEvaluation.overallFeedback && (
                    <p className="text-sm text-gray-700 mt-2">
                      {overallEvaluation.overallFeedback}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Botões de Navegação */}
        <div className="flex justify-center gap-4 flex-wrap">
          <Button
            onClick={() => navigate("/statistics")}
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            📊 Estatísticas
          </Button>
          <Button
            onClick={() => navigate("/export-data")}
            className="bg-purple-600 hover:bg-purple-700"
          >
            📊 Exportar Dados
          </Button>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="text-gray-700"
          >
            ← Voltar para Início
          </Button>
        </div>
      </div>
    </div>
  );
}
