import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function NotificationPreferences() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    feedbackNotifications: 1,
    completionNotifications: 1,
    gradeNotifications: 1,
  });

  const getPreferencesQuery = trpc.notifications.getNotificationPreferences.useQuery();
  const updatePreferencesMutation = trpc.notifications.updateNotificationPreferences.useMutation();

  // Carregar preferências
  useEffect(() => {
    if (getPreferencesQuery.data) {
      setPreferences(getPreferencesQuery.data);
    }
  }, [getPreferencesQuery.data]);

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences({
      ...preferences,
      [key]: preferences[key] === 1 ? 0 : 1,
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await updatePreferencesMutation.mutateAsync(preferences);
      toast.success("Preferências de notificação atualizadas com sucesso!");
    } catch (error) {
      toast.error("Erro ao atualizar preferências.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Preferências de Notificação
          </h1>
          <p className="text-gray-600">
            Controle quais notificações você deseja receber por email
          </p>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          {/* Notificação de Feedback */}
          <div className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 hover:border-blue-400 transition-all">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                📝 Feedback do Professor
              </h3>
              <p className="text-gray-600 text-sm">
                Receba notificações quando o professor fornecer feedback em suas respostas
              </p>
            </div>
            <button
              onClick={() => handleToggle("feedbackNotifications")}
              className={`ml-4 relative inline-flex h-8 w-14 items-center rounded-full transition-all ${
                preferences.feedbackNotifications === 1
                  ? "bg-blue-600"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-all ${
                  preferences.feedbackNotifications === 1
                    ? "translate-x-7"
                    : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Notificação de Conclusão */}
          <div className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 hover:border-green-400 transition-all">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                ✅ Conclusão da Oficina
              </h3>
              <p className="text-gray-600 text-sm">
                Receba notificações quando um aluno completar todos os 4 momentos da oficina
              </p>
            </div>
            <button
              onClick={() => handleToggle("completionNotifications")}
              className={`ml-4 relative inline-flex h-8 w-14 items-center rounded-full transition-all ${
                preferences.completionNotifications === 1
                  ? "bg-green-600"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-all ${
                  preferences.completionNotifications === 1
                    ? "translate-x-7"
                    : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Notificação de Nota */}
          <div className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 hover:border-orange-400 transition-all">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                ⭐ Nota Atribuída
              </h3>
              <p className="text-gray-600 text-sm">
                Receba notificações quando o professor atribuir uma nota a suas respostas
              </p>
            </div>
            <button
              onClick={() => handleToggle("gradeNotifications")}
              className={`ml-4 relative inline-flex h-8 w-14 items-center rounded-full transition-all ${
                preferences.gradeNotifications === 1
                  ? "bg-orange-600"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-all ${
                  preferences.gradeNotifications === 1
                    ? "translate-x-7"
                    : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Informação */}
          <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <p className="text-sm text-gray-700">
              💡 <strong>Dica:</strong> Você pode desativar qualquer tipo de notificação, mas recomendamos manter pelo menos as notificações de feedback e notas ativadas para não perder informações importantes do professor.
            </p>
          </div>

          {/* Botões */}
          <div className="flex gap-4 pt-4">
            <Button
              onClick={handleSave}
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {loading ? "Salvando..." : "💾 Salvar Preferências"}
            </Button>
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="flex-1 text-gray-700"
            >
              ← Voltar
            </Button>
          </div>
        </div>

        {/* Seção de Histórico de Notificações */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Histórico de Notificações
          </h2>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-blue-50 border-l-4 border-blue-600">
              <p className="text-sm text-gray-700">
                <strong>📝 Feedback:</strong> Você recebeu feedback do professor no Momento 3 - há 2 dias
              </p>
            </div>
            <div className="p-4 rounded-lg bg-green-50 border-l-4 border-green-600">
              <p className="text-sm text-gray-700">
                <strong>⭐ Nota:</strong> Sua nota foi atribuída no Momento 2 (85/100) - há 5 dias
              </p>
            </div>
            <div className="p-4 rounded-lg bg-orange-50 border-l-4 border-orange-600">
              <p className="text-sm text-gray-700">
                <strong>✅ Conclusão:</strong> Você completou o Momento 1 - há 1 semana
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
