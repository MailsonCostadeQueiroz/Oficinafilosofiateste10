import { useEffect } from 'react';
import { useLocation } from 'wouter';

const VALID_TOKEN = 'b8d37f3ded4432ab8f889c5928b417b970f821f7a667898a558c79374406f5f3';

export default function DirectAccess() {
  const [, navigate] = useLocation();

  useEffect(() => {
    // Simular login automático do professor
    const simulateLogin = async () => {
      try {
        // Armazenar token no localStorage
        localStorage.setItem('directAccessToken', VALID_TOKEN);
        localStorage.setItem('professorMode', 'true');
        
        // Redirecionar para o painel do professor
        navigate('/professor-dashboard');
      } catch (error) {
        console.error('Erro ao fazer acesso direto:', error);
      }
    };

    simulateLogin();
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-700 font-semibold">Acessando painel do professor...</p>
      </div>
    </div>
  );
}
