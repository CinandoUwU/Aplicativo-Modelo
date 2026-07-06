import { useNavigate } from 'react-router-dom';

export default function Carrinho() {
  const navigate = useNavigate(); // Hook para fazer a navegação acontecer

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen bg-gray-50 pb-24">
      {/* Cabeçalho da tela de Carrinho */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Meu Carrinho</h1>

        {/* BOTÃO PARA VOLTAR PARA O INÍCIO */}
        <button
          onClick={() => navigate('/')} // Volta diretamente para a tela inicial
          className="bg-[#7F2DCE] hover:bg-[#6a24b0] text-white font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer text-sm shadow-md"
        >
          ← Voltar para o Início
        </button>
      </div>

      {/* Conteúdo do carrinho */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <p className="text-gray-600 text-center py-12">
          Seu carrinho está vazio no momento.
        </p>
      </div>
    </div>
  );
}