import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface StudentWithData {
  id: number;
  studentName: string;
  studentEmail: string;
  class?: string | null;
}

export default function ProfessorDashboard() {
  const { user, refresh, loading: authLoading } = useAuth();
  const [students, setStudents] = useState<StudentWithData[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentWithData | null>(null);
  const [studentData, setStudentData] = useState<any>(null);
  const [selectedMoment, setSelectedMoment] = useState<'1' | '2' | '3' | '4'>('1');
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userLoaded, setUserLoaded] = useState(false);
	const [, navigate] = useLocation();
  
  // --- COLE ESTE BLOCO AQUI ---
  useEffect(() => {
    const isProfessor = sessionStorage.getItem("isProfessor");
    if (isProfessor !== "true") {
      toast.error("Acesso não autorizado! Digite a senha.");
      navigate("/professor-login");
    }
  }, [navigate]);

  if (sessionStorage.getItem("isProfessor") !== "true") {
    return null;
  }

  // Refetch user data on component mount to ensure role is up-to-date
  useEffect(() => {
    const loadUser = async () => {
      const result = await refresh();
      setUserLoaded(true);
    };
    loadUser();
  }, [refresh]);

  const getAllStudentsQuery = trpc.oficina.getAllStudents.useQuery();
  const getStudentDataQuery = trpc.oficina.getStudentData.useQuery(
    { studentId: selectedStudent?.id || 0 },
    { enabled: !!selectedStudent }
  );
  const saveEvaluationMutation = trpc.oficina.saveEvaluation.useMutation();
  const exportDataQuery = trpc.oficina.exportDataCSV.useQuery();

  // Carregar lista de alunos
  useEffect(() => {
    if (getAllStudentsQuery.data) {
      setStudents(getAllStudentsQuery.data);
    }
  }, [getAllStudentsQuery.data]);

  // Verificação de senha
  useEffect(() => {
    const isProfessor = sessionStorage.getItem("isProfessor");
    if (isProfessor !== "true") {
      toast.error("Acesso não autorizado! Digite a senha.");
      navigate("/professor-login");
    }
  }, [navigate]);

  // Se não for professor, não renderiza nada
  if (sessionStorage.getItem("isProfessor") !== "true") {
    return null;
  }


  // Carregar dados do aluno selecionado
  useEffect(() => {
    if (getStudentDataQuery.data) {
      setStudentData(getStudentDataQuery.data);
    }
  }, [getStudentDataQuery.data]);

  // Verificar se é professor
  if (authLoading || !userLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Não autenticado</CardTitle>
            <CardDescription>Por favor, faça login para continuar</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  // Permitir acesso a qualquer usuário autenticado (temporário para testes)
  // TODO: Restaurar verificação de role após resolver problema de autenticação
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Não autenticado</CardTitle>
            <CardDescription>Por favor, faça login para continuar</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const handleSaveEvaluation = async () => {
    if (!selectedStudent || !grade) return;

    try {
      setLoading(true);
      await saveEvaluationMutation.mutateAsync({
        studentId: selectedStudent.id,
        moment: selectedMoment,
        grade: parseInt(grade),
        feedback: feedback || undefined,
      });
      setShowFeedbackDialog(false);
      setGrade('');
      setFeedback('');
      // Recarregar dados do aluno
      getStudentDataQuery.refetch();
    } catch (error) {
      console.error('Erro ao salvar avaliação:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = async () => {
    try {
      const csv = exportDataQuery.data;
      if (!csv) return;
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relatorio_alunos_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erro ao exportar dados:', error);
    }
  };

  const currentResponse = studentData?.responses?.find(
    (r: any) => r.moment === selectedMoment
  );
  const currentEvaluation = studentData?.evaluations?.find(
    (e: any) => e.moment === selectedMoment
  );

  const formatResponseText = (responseText: string | null) => {
    if (!responseText) return <p className="text-gray-500 italic">Sem resposta</p>;
    try {
      const parsed = JSON.parse(responseText);
      if (parsed.palavras) {
        return (
          <div className="space-y-2">
            <p><strong>Palavras:</strong> {Array.isArray(parsed.palavras) ? parsed.palavras.join(", ") : parsed.palavras}</p>
            {parsed.mentiRealizado && <p className="text-green-600">\u2713 Menti realizado</p>}
          </div>
        );
      }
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
      return <p className="whitespace-pre-wrap">{responseText}</p>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Painel do Professor</h1>
          <p className="text-gray-600">Bem-vindo, {user?.name}! Gerencie respostas e avaliações dos alunos</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Lista de Alunos */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Alunos ({students.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {students.map((student) => (
                    <button
                      key={student.id}
                      onClick={() => setSelectedStudent(student)}
                      className={`w-full text-left p-3 rounded-lg transition ${
                        selectedStudent?.id === student.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      }`}
                    >
                      <div className="font-semibold text-sm">{student.studentName}</div>
                      <div className="text-xs opacity-75">{student.studentEmail}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Botão de Exportar */}
            <Button
              onClick={handleExportCSV}
              disabled={!exportDataQuery.data}
              className="w-full mt-4 bg-green-500 hover:bg-green-600 disabled:opacity-50"
            >
              📊 Exportar CSV
            </Button>
          </div>

          {/* Main Content - Dados do Aluno */}
          <div className="lg:col-span-3">
            {selectedStudent && studentData ? (
              <Tabs defaultValue="respostas" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="respostas">Respostas</TabsTrigger>
                  <TabsTrigger value="mapa">Mapa Mental</TabsTrigger>
                  <TabsTrigger value="video">Vídeo</TabsTrigger>
                  <TabsTrigger value="progresso">Progresso</TabsTrigger>
                </TabsList>

                {/* Aba de Respostas */}
                <TabsContent value="respostas">
                  <Card>
                    <CardHeader>
                      <CardTitle>Respostas de {selectedStudent.studentName}</CardTitle>
                      <CardDescription>Visualize e avalie as respostas de cada momento</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {/* Seletor de Momento */}
                      <div className="mb-6 flex gap-2 flex-wrap">
                        {(['1', '2', '3a', '3b', '3c', '4'] as const).map((moment) => (
                          <Button
                            key={moment}
                            onClick={() => setSelectedMoment(moment as any)}
                            variant={selectedMoment === moment ? 'default' : 'outline'}
                            size="sm"
                          >
                            {moment === '3a' ? '3-Han' : moment === '3b' ? '3-L\u00e9vy' : moment === '3c' ? '3-Bauman' : `Momento ${moment}`}
                          </Button>
                        ))}
                      </div>

                      {/* Resposta do Aluno */}
                      <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
                        <h3 className="font-semibold mb-2">Resposta do Aluno</h3>
                        {currentResponse ? (
                          <div className="text-gray-700">{formatResponseText(currentResponse.responseText)}</div>
                        ) : (
                          <p className="text-gray-500 italic">Nenhuma resposta enviada para este momento</p>
                        )}
                      </div>

                      {/* Avaliação Atual */}
                      {currentEvaluation && (
                        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <h3 className="font-semibold mb-2">Avaliação Atual</h3>
                          <div className="grid grid-cols-2 gap-4 mb-3">
                            <div>
                              <span className="text-sm text-gray-600">Nota:</span>
                              <p className="text-2xl font-bold text-blue-600">{currentEvaluation.grade}/100</p>
                            </div>
                            <div>
                              <span className="text-sm text-gray-600">Data:</span>
                              <p className="text-sm">
                                {new Date(currentEvaluation.evaluatedAt).toLocaleDateString('pt-BR')}
                              </p>
                            </div>
                          </div>
                          {currentEvaluation.feedback && (
                            <div>
                              <span className="text-sm text-gray-600">Feedback:</span>
                              <p className="text-gray-700 mt-1">{currentEvaluation.feedback}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Botão de Avaliar */}
                      <Button
                        onClick={() => setShowFeedbackDialog(true)}
                        className="w-full bg-indigo-600 hover:bg-indigo-700"
                      >
                        ✏️ Adicionar/Editar Avaliação
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Aba de Mapa Mental */}
                <TabsContent value="mapa">
                  <Card>
                    <CardHeader>
                      <CardTitle>Mapa Mental</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {studentData?.mentalMap ? (
                        <div>
                          <p className="text-sm text-gray-600 mb-4">
                            Criado em: {new Date(studentData.mentalMap.createdAt).toLocaleDateString('pt-BR')}
                          </p>
                          {studentData.mentalMap.mapImageUrl && (
                            <img
                              src={studentData.mentalMap.mapImageUrl}
                              alt="Mapa Mental"
                              className="w-full rounded-lg border"
                            />
                          )}
                        </div>
                      ) : (
                        <p className="text-gray-500 italic">Nenhum mapa mental enviado</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Aba de Vídeo */}
                <TabsContent value="video">
                  <Card>
                    <CardHeader>
                      <CardTitle>Vídeo de Conclusão</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {studentData?.video ? (
                        <div>
                          <p className="text-sm text-gray-600 mb-4">
                            Duração: {Math.floor((studentData.video.videoDuration || 0) / 60)} minutos
                          </p>
                          <video
                            src={studentData.video.videoUrl}
                            controls
                            className="w-full rounded-lg border"
                          />
                        </div>
                      ) : (
                        <p className="text-gray-500 italic">Nenhum vídeo enviado</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Aba de Progresso */}
                <TabsContent value="progresso">
                  <Card>
                    <CardHeader>
                      <CardTitle>Progresso da Oficina</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { label: 'Momento 1 - Sensibilização', key: 'moment1Completed' },
                          { label: 'Momento 2 - Problematização', key: 'moment2Completed' },
                          { label: 'Momento 3 - Investigação', key: 'moment3Completed' },
                          { label: 'Momento 4 - Conceituação', key: 'moment4Completed' },
                          { label: 'Interagiu com Padlet', key: 'padletInteracted' },
                          { label: 'Vídeo Enviado', key: 'videoSubmitted' },
                        ].map(({ label, key }) => (
                          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm font-medium">{label}</span>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                (studentData?.progress as any)?.[key]
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-200 text-gray-800'
                              }`}
                            >
                              {(studentData?.progress as any)?.[key] ? '✓ Concluído' : '○ Pendente'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <p className="text-center text-gray-500">Selecione um aluno para visualizar seus dados</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Dialog de Feedback */}
      <Dialog open={showFeedbackDialog} onOpenChange={setShowFeedbackDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Avaliar Resposta - Momento {selectedMoment}</DialogTitle>
            <DialogDescription>
              Adicione uma nota (0-100) e feedback para o aluno {selectedStudent?.studentName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nota (0-100)</label>
              <Input
                type="number"
                min="0"
                max="100"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="Ex: 85"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Feedback (opcional)</label>
              <Textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Escreva seu feedback para o aluno..."
                rows={4}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowFeedbackDialog(false)}>
                Cancelar
              </Button>
              <Button
                onClick={handleSaveEvaluation}
                disabled={loading || !grade}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                {loading ? 'Salvando...' : 'Salvar Avaliação'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
