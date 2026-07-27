import { Button } from "@/components/ui/button";
import { useState } from "react";
import React from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Momento3() {
    const [, navigate] = useLocation();

  // Redirecionar para primeira página (Heidegger)
  React.useEffect(() => {
    navigate("/momento3-heidegger", { replace: true });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-800">
              3º Momento: Investigação
            </h2>
            <span className="text-sm font-semibold text-gray-600">0%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: "0%" }}
            ></div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-lg text-gray-700 mb-8">
            Carregando o 3º Momento: Investigação...
          </p>
        </div>
      </div>
    </div>
  );
}
