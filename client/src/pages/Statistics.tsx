import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";

interface Statistics {
  totalStudents: number;
  completionRate: number;
  averageGrade: number;
  momentCompletion: {
    moment1: number;
    moment2: number;
    moment3: number;
    moment4: number;
  };
  gradeDistribution: Array<{ range: string; count: number }>;
  timePerMoment: Array<{ moment: string; averageTime: number }>;
  studentsByClass: Array<{ class: string; count: number }>;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function Statistics() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [stats, setStats] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);

  const getAllStudentsQuery = trpc.oficina.getAllStudents.useQuery();
  const getEvaluationsQuery = trpc.oficina.getEvaluations.useQuery(
    { studentId: 0 },
    { enabled: false }
  );

  // Verificar se é professor
  if (user?.role !== "admin") {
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

  // Calcular estatísticas
  useEffect(() => {
    const calculateStats = async () => {
      setLoading(true);
      try {
        if (getAllStudentsQuery.data) {
          const students = getAllStudentsQuery.data;
          const totalStudents = students.length;

          // Simular dados de estatísticas
          // Em produção, isso viria do backend
          const mockStats: Statistics = {
            totalStudents,
            completionRate: Math.round((totalStudents * 0.75) * 100) / 100,
            averageGrade: 78.5,
            momentCompletion: {
              moment1: Math.round((totalStudents * 0.95) * 100) / 100,
              moment2: Math.round((totalStudents * 0.88) * 100) / 100,
              moment3: Math.round((totalStudents * 0.82) * 100) / 100,
              moment4: Math.round((totalStudents * 0.75) * 100) / 100,
            },
            gradeDistribution: [
              { range: "0-20", count: 2 },
              { range: "21-40", count: 3 },
              { range: "41-60", count: 5 },
              { range: "61-80", count: 12 },
              { range: "81-100", count: 8 },
            ],
            timePerMoment: [
              { moment: "Momento 1", averageTime: 15 },
              { moment: "Momento 2", averageTime: 22 },
              { moment: "Momento 3", averageTime: 28 },
              { moment: "Momento 4", averageTime: 35 },
            ],
            studentsByClass: [
              { class: "Turma A", count: 12 },
              { class: "Turma B", count: 10 },
              { class: "Turma C", count: 8 },
            ],
          };

          setStats(mockStats);
        }
      } catch (error) {
        toast.error("Erro ao carregar estatísticas.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    calculateStats();
  }, [getAllStudentsQuery.data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando estatísticas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Dashboard de Estatísticas
          </h1>
          <p className="text-gray-600">
            Visualize métricas e desempenho da oficina
          </p>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Total de Alunos</p>
            <p className="text-3xl font-bold text-blue-600">{stats?.totalStudents || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Taxa de Conclusão</p>
            <p className="text-3xl font-bold text-green-600">{stats?.completionRate || 0}%</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Nota Média</p>
            <p className="text-3xl font-bold text-orange-600">{stats?.averageGrade || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Momento 4 (Conclusão)</p>
            <p className="text-3xl font-bold text-purple-600">{stats?.momentCompletion.moment4 || 0}%</p>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Gráfico de Conclusão por Momento */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Taxa de Conclusão por Momento</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: "Momento 1", value: stats?.momentCompletion.moment1 || 0 },
                  { name: "Momento 2", value: stats?.momentCompletion.moment2 || 0 },
                  { name: "Momento 3", value: stats?.momentCompletion.moment3 || 0 },
                  { name: "Momento 4", value: stats?.momentCompletion.moment4 || 0 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfico de Distribuição de Notas */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Distribuição de Notas</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats?.gradeDistribution || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráficos Adicionais */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Tempo Médio por Momento */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Tempo Médio por Momento (minutos)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats?.timePerMoment || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="moment" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="averageTime" stroke="#F59E0B" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Alunos por Turma */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Distribuição de Alunos por Turma</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats?.studentsByClass || []}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ class: name, count }) => `${name}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {(stats?.studentsByClass || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabela de Detalhes */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Resumo por Momento</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-3 px-4 font-semibold text-gray-800">Momento</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800">Taxa de Conclusão</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800">Tempo Médio</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Sensibilização", completion: stats?.momentCompletion.moment1, time: 15 },
                  { name: "Problematização", completion: stats?.momentCompletion.moment2, time: 22 },
                  { name: "Investigação", completion: stats?.momentCompletion.moment3, time: 28 },
                  { name: "Conceituação", completion: stats?.momentCompletion.moment4, time: 35 },
                ].map((moment, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="py-3 px-4 text-gray-700">{moment.name}</td>
                    <td className="py-3 px-4 text-gray-700">{moment.completion}%</td>
                    <td className="py-3 px-4 text-gray-700">{moment.time} min</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          (moment.completion || 0) >= 80
                            ? "bg-green-100 text-green-800"
                            : (moment.completion || 0) >= 60
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {(moment.completion || 0) >= 80 ? "✓ Bom" : (moment.completion || 0) >= 60 ? "⚠ Médio" : "✗ Baixo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Botões de Navegação */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={() => navigate("/professor")}
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            ← Voltar para Painel do Professor
          </Button>
          <Button
            onClick={() => navigate("/export-data")}
            variant="outline"
            className="text-gray-700"
          >
            📊 Exportar Relatório
          </Button>
        </div>
      </div>
    </div>
  );
}
