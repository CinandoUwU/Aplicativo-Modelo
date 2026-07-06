import { useNavigate } from 'react-router-dom';

export default function Check() {
  const navigate = useNavigate(); // Hook do react-router-dom para navegação

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Cabeçalho da tela de Checkout */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Finalizar Compra (Check)</h1>

        {/* BOTÃO PARA VOLTAR PARA O INÍCIO */}
        <button
          onClick={() => navigate('/')} // Navega diretamente para a rota inicial '/'
          className="bg-[#7F2DCE] hover:bg-[#6a24b0] text-white font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer text-sm shadow-md"
        >
          ← Voltar para o Início
        </button>
      </div>

      {/* Resto do conteúdo da sua página de Check... */}
      <p className="text-gray-600">Sua lista de compras ou formulário de pagamento entra aqui.</p>
    </div>
  );
}