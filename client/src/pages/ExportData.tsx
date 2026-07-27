import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function ExportData() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);

  const exportDataCSVQuery = trpc.oficina.exportDataCSV.useQuery(undefined, {
    enabled: false,
  });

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

  const handleExportCSV = async () => {
    setLoading(true);
    try {
      const result = await exportDataCSVQuery.refetch();
      const data = result.data;
      if (data) {
        const element = document.createElement("a");
        const file = new Blob([data], { type: "text/csv" });
        element.href = URL.createObjectURL(file);
        element.download = `oficina_filosofia_export_${new Date().toISOString().split("T")[0]}.csv`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        toast.success("Arquivo CSV exportado com sucesso!");
      }
    } catch (error) {
      toast.error("Erro ao exportar dados em CSV.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    setLoading(true);
    try {
      const result = await exportDataCSVQuery.refetch();
      const data = result.data;
      if (data) {
        // Converter CSV para HTML para PDF
        const lines = data.split("\n");
        let html = "<table border='1' style='border-collapse: collapse; width: 100%;'>";
        html += "<thead><tr style='background-color: #4CAF50; color: white;'>";

        // Header
        const headers = lines[0].split(",").map((h) => h.replace(/"/g, ""));
        headers.forEach((header) => {
          html += `<th style='padding: 10px; text-align: left;'>${header}</th>`;
        });
        html += "</tr></thead>";

        // Body
        html += "<tbody>";
        for (let i = 1; i < lines.length; i++) {
          if (lines[i].trim()) {
            html += "<tr>";
            const cells = lines[i]
              .split(",")
              .map((cell) => cell.replace(/"/g, ""));
            cells.forEach((cell) => {
              html += `<td style='padding: 8px; border: 1px solid #ddd;'>${cell}</td>`;
            });
            html += "</tr>";
          }
        }
        html += "</tbody></table>";

        // Criar documento PDF usando HTML
        const printWindow = window.open("", "", "height=600,width=800");
        if (printWindow) {
          printWindow.document.write(
            "<html><head><title>Relatório Oficina de Filosofia</title>"
          );
          printWindow.document.write(
            "<style>body { font-family: Arial, sans-serif; margin: 20px; }"
          );
          printWindow.document.write(
            "h1 { color: #4CAF50; } table { width: 100%; border-collapse: collapse; }</style>"
          );
          printWindow.document.write("</head><body>");
          printWindow.document.write(
            "<h1>Relatório - Oficina Interativa de Filosofia</h1>"
          );
          printWindow.document.write(
            `<p>Data de Exportação: ${new Date().toLocaleString("pt-BR")}</p>`
          );
          printWindow.document.write(html);
          printWindow.document.write("</body></html>");
          printWindow.document.close();
          printWindow.print();
        }
        toast.success("PDF gerado com sucesso!");
      }
    } catch (error) {
      toast.error("Erro ao exportar dados em PDF.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Exportar Dados
          </h1>
          <p className="text-gray-600">
            Exporte os dados completos da oficina em diferentes formatos
          </p>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* CSV */}
            <div className="text-center p-8 rounded-lg border-2 border-blue-300 bg-blue-50">
              <div className="text-5xl mb-4">📊</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Exportar em CSV
              </h2>
              <p className="text-gray-600 mb-6">
                Exporte todos os dados em formato CSV para análise em
                planilhas
              </p>
              <Button
                onClick={handleExportCSV}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Processando..." : "Baixar CSV"}
              </Button>
            </div>

            {/* PDF */}
            <div className="text-center p-8 rounded-lg border-2 border-red-300 bg-red-50">
              <div className="text-5xl mb-4">📄</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Exportar em PDF
              </h2>
              <p className="text-gray-600 mb-6">
                Exporte um relatório formatado em PDF para visualização e
                impressão
              </p>
              <Button
                onClick={handleExportPDF}
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                {loading ? "Processando..." : "Baixar PDF"}
              </Button>
            </div>
          </div>

          {/* Informações */}
          <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <h3 className="font-bold text-gray-800 mb-3">O que será exportado:</h3>
            <ul className="text-gray-700 space-y-2 text-sm">
              <li>✓ Nome, email e turma de cada aluno</li>
              <li>✓ Respostas em texto para cada momento</li>
              <li>✓ Notas atribuídas pelo professor</li>
              <li>✓ Feedback fornecido para cada aluno</li>
              <li>✓ Dados organizados por aluno e momento</li>
            </ul>
          </div>

          {/* Navegação */}
          <div className="mt-8 flex justify-center">
            <Button
              onClick={() => navigate("/professor")}
              variant="outline"
              className="text-gray-700"
            >
              ← Voltar para Painel do Professor
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
