import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function StudentLogin() {
  const [, navigate] = useLocation();
  const [studentName, setStudentName] = useState("");

  const handleEnter = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!studentName.trim()) {
      toast.error("Por favor, digite seu nome completo");
      return;
    }

    // Salvar nome na sessão do navegador
    sessionStorage.setItem("studentName", studentName.trim());
    sessionStorage.setItem("studentId", Date.now().toString()); // ID temporário
    
    toast.success(`Bem-vindo, ${studentName}!`);
    
    // Redirecionar para a página Home original
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          Oficina Interativa de Filosofia
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Metodologia de Silvio Gallo
        </p>
        
        <form onSubmit={handleEnter} className="max-w-md mx-auto space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo *
            </label>
            <Input
              type="text"
              placeholder="Digite seu nome completo"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full"
              autoFocus
            />
          </div>
          
          <Button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg w-full"
          >
            Entrar na Oficina
          </Button>
        </form>
      </div>
    </div>
  );
}