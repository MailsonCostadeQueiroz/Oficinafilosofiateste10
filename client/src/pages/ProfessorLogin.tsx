import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

// Mude a senha aqui para a que você preferir
const SENHA_SECRETA = "Filosofia2024";

export default function ProfessorLogin() {
  const [, navigate] = useLocation();
  const [senha, setSenha] = useState("");

  const handleEntrar = (e: React.FormEvent) => {
    e.preventDefault();
    if (senha === SENHA_SECRETA) {
      // Salva no navegador que o professor já digitou a senha
      sessionStorage.setItem("isProfessor", "true");
      navigate("/professor-dashboard");
    } else {
      toast.error("Senha incorreta!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Acesso Restrito - Professor
        </h1>
        <form onSubmit={handleEntrar} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Digite a senha de acesso:
            </label>
            <Input
              type="password"
              placeholder="Senha secreta"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full"
              autoFocus
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            Acessar Painel
          </Button>
        </form>
      </div>
    </div>
  );
}
