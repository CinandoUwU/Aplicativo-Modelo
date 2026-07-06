import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Chefe() {
  const navigate = useNavigate(); // Inicializa o navegador do react-router-dom

  // Seus estados atuais (mantendo o que você já fez)
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [imagem, setImagem] = useState('');

  const salvarProduto = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ... sua lógica atual de salvar o produto que está na imagem image_7faecd.png ...
    const novoProduto = { id: Date.now(), nome, descricao, preco, imagem };
    // localStorage.setItem...
    
    alert('Card gerado com sucesso para a tela de início!');
    
    // Limpa os campos
    setNome('');
    setDescricao('');
    setPreco('');
    setImagem('');
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans pb-24">
      
      {/* BOTÃO VOLTAR ISOLADO NO TOPO DO FORMULÁRIO */}
      <div className="w-full max-w-md flex justify-start mb-4">
        <button
          onClick={() => navigate('/')} // Direciona de volta para a Home
          className="text-gray-500 hover:text-[#7F2DCE] font-semibold transition-colors cursor-pointer text-sm flex items-center gap-1"
        >
          ← Voltar para o Início
        </button>
      </div>

      {/* Seu Formulário Atualizado */}
      <form onSubmit={salvarProduto} className="bg-white rounded-2xl w-full max-w-md p-6 shadow-md flex flex-col gap-4 border border-gray-100">
        <h2 className="text-xl font-black text-gray-800">Painel do Vendedor</h2>
        <p className="text-xs text-gray-400 -mt-2">Preencha os dados para criar um novo card no início</p>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Nome do Produto</label>
          <input 
            type="text" 
            required 
            value={nome} 
            onChange={(e) => setNome(e.target.value)} 
            className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Descrição</label>
          <textarea 
            required 
            rows={2} 
            value={descricao} 
            onChange={(e) => setDescricao(e.target.value)} 
            className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Preço (R$)</label>
            <input 
              type="number" 
              step="0.01" 
              required 
              value={preco} 
              onChange={(e) => setPreco(e.target.value)} 
              className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Categoria</label>
            <input 
              type="text" 
              required 
              value={imagem} 
              onChange={(e) => setImagem(e.target.value)} 
              className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="Ex: Xicara"
            />
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full bg-[#7F2DCE] hover:bg-[#6a24b0] text-white font-bold p-3 rounded-xl transition-colors cursor-pointer text-sm shadow-md mt-2"
        >
          Salvar Produto
        </button>
      </form>
    </div>
  );
}