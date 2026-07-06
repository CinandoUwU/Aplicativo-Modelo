import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BellIcon, 
  Bars3Icon, 
  MagnifyingGlassIcon, 
  MicrophoneIcon, 
  AdjustmentsHorizontalIcon,
  HomeIcon,
  MapPinIcon,
  ShoppingBagIcon,
  UserIcon 
} from '@heroicons/react/24/outline';

interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  imagem: string;
  categoria: string
}





export default function Inicio() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Xicara');

  const categorias = ['Xicara', 'estampa', 'Kit', 'Camisa'];

  // Adicione a categoria correspondente em cada produto do Catálogo
  const produtosWhatsNew: Produto[] = [
    { 
      id: 1, 
      nome: "Delicious Dish", 
      descricao: "Lorem ipsum dolor sit...", 
      preco: 29.90, 
      imagem: "/imagem/a.avif",  
      categoria: "Xicara" // Exemplo: mude para a categoria que desejar
    },
    { 
      id: 2, 
      nome: "Salada Especial", 
      descricao: "Lorem ipsum dolor sit...", 
      preco: 19.90, 
      imagem: "/imagem/a.avif",  
      categoria: "estampa"
    },
  ];

  // Adicione a categoria correspondente em cada produto de Itens
  const produtosLoremIpsum: Produto[] = [
    { id: 3, nome: "Delicious Dish", descricao: "Lorem ipsum dolor sit...", preco: 0.00, imagem: "🥗", categoria: "Xicara" },
    { id: 4, nome: "Delicious Dish", descricao: "Lorem ipsum dolor sit...", preco: 0.00, imagem: "🍕", categoria: "Kit" },
    { id: 5, nome: "Delicious Dish", descricao: "Lorem ipsum dolor sit...", preco: 0.00, imagem: "🐟", categoria: "Camisa" },
    { id: 6, nome: "Delicious Dish", descricao: "Lorem ipsum dolor sit...", preco: 0.00, imagem: "🍔", categoria: "Xicara" },
  ];

  // 1. Pega os produtos que o Chefe criou na outra tela (se houver)
  const produtosDoChefe: Produto[] = JSON.parse(localStorage.getItem('produtos_vendedor') || '[]');

  // 2. Junta os produtos do chefe com os seus produtos fixos do Catálogo
  const catalogoCompleto = [...produtosDoChefe, ...produtosWhatsNew];

  // 3. Aplica o filtro de categorias nas listas finais
  const catalogoFiltrado = catalogoCompleto.filter(p => p.categoria === categoriaAtiva);
  const itensFiltrados = produtosLoremIpsum.filter(p => p.categoria === categoriaAtiva);




 
 
 
 
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col font-sans antialiased">
      
      {/* 1. CABEÇALHO INTELIGENTE (Se adapta para Celular e PC) */}
      <header className="bg-[purple] text-white px-4 md:px-12 py-4 md:py-5 rounded-b-[24px] md:rounded-b-[32px] shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          
          {/* Linha Principal */}
          <div className="flex items-center justify-between gap-4 w-full">
            
            {/* Mobile: Botão Menu | Desktop: Logo do PC */}
            <div className="flex items-center gap-6">


              <button className="md:hidden p-1 cursor-pointer text-white flex items-center justify-center bg-transparent border-none">
                <Bars3Icon style={{ width: '24px', height: '24px' }} />
              </button>


              <h1 className="hidden md:block text-xl font-black tracking-wider cursor-pointer select-none">STORE</h1>
            </div>

            {/* Desktop: Links de Navegação (Somente PC) */}
            <nav className="hidden md:flex items-center gap-2">

              <button className="flex items-center gap-2 bg-white/10 text-white font-medium px-4 py-2 rounded-full cursor-pointer">
                <HomeIcon style={{ width: '18px', height: '18px' }} />
                <span className="text-sm">Início</span>
              </button>

              <button className="flex items-center gap-2 text-white/80 hover:text-white hover:bg-white/5 font-medium px-4 py-2 rounded-full cursor-pointer transition-all">
                <MapPinIcon style={{ width: '18px', height: '18px' }} />
                <span className="text-sm">Lojas</span>
              </button>

              <button className="flex items-center gap-2 text-white/80 hover:text-white hover:bg-white/5 font-medium px-4 py-2 rounded-full cursor-pointer transition-all">
                <ShoppingBagIcon style={{ width: '18px', height: '18px' }} />
                <span className="text-sm">Sacola</span>
              </button>

            </nav>



            {/* Centro/Direita: Barra de Pesquisa Adaptável */}
            <div className="flex-1 md:max-w-md lg:max-w-xl flex items-center bg-white/20 rounded-full px-4 py-1.5 md:py-2 gap-2 backdrop-blur-sm">
              <MagnifyingGlassIcon style={{ width: '18px', height: '18px' }} className="text-white/80" />
              <input 
                type="text" 
                className="bg-transparent border-none outline-none text-white flex-1 text-sm placeholder-white/60 p-0 m-0 focus:ring-0"
                placeholder="Pesquisar..." 
             
             />

              <button className="cursor-pointer flex items-center justify-center bg-transparent border-none">
                <MicrophoneIcon style={{ width: '18px', height: '18px' }} className="text-white/80" />
              </button>
            </div>

          
          
            {/* Lado Direito: Ações e Perfil */}
            <div className="flex items-center gap-2">


              {/* Filtro (Aparece no topo apenas no PC) */}
              <button className="hidden md:flex bg-white/10 p-2 rounded-full cursor-pointer hover:bg-white/20 text-white">
                <AdjustmentsHorizontalIcon style={{ width: '18px', height: '18px' }} />
              </button>

              {/* Botão de Notificações (Sempre visível) */}
              <button className="p-1 md:bg-white/10 md:p-2 rounded-full cursor-pointer hover:scale-105 transition-transform relative">
                <BellIcon style={{ width: '24px', height: '24px' }} className="md:w-[18px] md:h-[18px]" />
                <span className="absolute top-1 right-1 md:top-1.5 md:right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
              </button>

              {/* Perfil (Somente PC) */}
              <button className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full cursor-pointer ml-2">
                <UserIcon style={{ width: '18px', height: '18px' }} />
                <span className="text-sm font-semibold">Olá, Usuário</span>
              </button>

            </div>
          </div>

          {/* Mobile: Segunda Linha de Saudação (Escondida no PC) */}
          <div className="flex md:hidden items-center justify-between mt-2 w-full">
            <div>

              <h2 className="text-2xl font-bold tracking-wide text-white m-0 p-0">Olá usuário</h2>
              <p className="text-sm text-white/70 mt-0.5 m-0 p-0">Qual seu estilo hoje?</p>

            </div>

            <button className="bg-white/20 p-2 rounded-xl cursor-pointer hover:bg-white/30 text-white">
              <AdjustmentsHorizontalIcon style={{ width: '20px', height: '20px' }} />
            </button>
          </div>

        </div>
      </header>




      {/* 2. CONTEÚDO PRINCIPAL (Muda espaçamentos e grids) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-12 py-6 md:py-10 pb-24 md:pb-10">
        
        {/* Banner de Boas-vindas exclusivo para PC */}
        <div className="hidden md:block mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Qual seu estilo hoje?</h2>
          <p className="text-gray-500 mt-1">Explore o melhor do nosso catálogo feito sob medida para você.</p>
        </div>

        {/* Categorias (Filtros) */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none w-full border-b border-gray-100 md:border-b-0">
          {categorias.map((cat, index) => (
            <button 
              key={index} 
              onClick={() => setCategoriaAtiva(cat)}
              className={`px-5 py-2 rounded-full text-xs md:text-sm font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap border-none
                ${categoriaAtiva === cat 
                  ? 'bg-[#7F2DCE] text-white shadow-sm' 
                  : 'bg-gray-100 md:bg-white text-gray-500 md:border md:border-gray-200 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Seção: Catálogo (2 colunas no celular, 3 no tablet, 4 no PC) */}
      {/* Seção: Catálogo Filtrado */}
        <section className="mb-10">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 tracking-wide">Novidades</h3>
          {catalogoFiltrado.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {catalogoFiltrado.map((produto) => (
                <CardProduto key={produto.id} product={produto} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">Nenhum produto em Catálogo para {categoriaAtiva}.</p>
          )}
        </section>

        {/* Seção: Itens Filtrados */}
        <section>
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 tracking-wide">Itens</h3>
          {itensFiltrados.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {itensFiltrados.map((produto) => (
                <CardProduto key={produto.id} product={produto} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">Nenhum produto em Itens para {categoriaAtiva}.</p>
          )}
        </section>
      </main>

      {/* 3. BARRA DE NAVEGAÇÃO INFERIOR (Fixa no celular, some por completo no PC) */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around py-3 shadow-xl z-50 rounded-t-2xl md:hidden">
      
       {/* Botão Início (Home) */}
  <Link to="/" className="flex flex-col items-center justify-center text-[#7F2DCE] cursor-pointer bg-transparent border-none p-2">
    <HomeIcon style={{ width: '24px', height: '24px' }} />
  </Link>

  {/* Botão Mapa / Localização (Exemplo: levando para Chefe ou outra tela) */}
  <Link to="/Chefe" className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer bg-transparent border-none p-2">
    <MapPinIcon style={{ width: '24px', height: '24px' }} />
  </Link>

  {/* Botão Carrinho (ShoppingBag) */}
  <Link to="/Carrinho" className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer bg-transparent border-none p-2">
    <ShoppingBagIcon style={{ width: '24px', height: '24px' }} />
  </Link>

  {/* Botão Usuário / Perfil (Exemplo: levando para Check) */}
  <Link to="/Check" className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer bg-transparent border-none p-2">
    <UserIcon style={{ width: '24px', height: '24px' }} />
  </Link>

      </footer>

    </div>
  );
}

{/* SUBCOMPONENTE DO CARD (Responsivo) */}
function CardProduto({ product }: { product: Produto }) {
  const [quantidade, setQuantidade] = useState(0);

  return (
    <div className="bg-white rounded-2xl p-3 md:p-4 border border-gray-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group">
      {/* Imagem que ganha mais altura no PC */}
      <div className="bg-gray-50 rounded-xl h-32 md:h-44 flex items-center justify-center overflow-hidden mb-3">
        {product.imagem.startsWith('/') ? (
          <img 
            src={product.imagem} 
            alt={product.nome} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
          />
        ) : (
          <span className="text-4xl md:text-5xl select-none">{product.imagem}</span>
        )}
      </div>
      
      <h4 className="text-sm md:text-base font-bold text-gray-800 line-clamp-1">{product.nome}</h4>
      <p className="text-xs text-gray-400 mt-0.5 line-clamp-2 mb-3 min-h-[32px]">{product.descricao}</p>
      
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
        <span className="text-sm md:text-base font-black text-gray-900">R$ {product.preco.toFixed(2)}</span>
        
        {/* Contador */}
        <div className="flex items-center bg-gray-50 rounded-full px-1.5 py-0.5 md:py-1 border border-gray-100">
          <button 
            onClick={() => setQuantidade(Math.max(0, quantidade - 1))} 
            className="w-5 h-5 md:w-6 md:h-6 flex items-center justify-center text-xs md:text-sm text-gray-500 font-bold hover:bg-gray-200 rounded-full cursor-pointer border-none bg-transparent"
          >
            -
          </button>
          <span className="text-xs font-bold text-gray-700 min-w-[16px] md:min-w-[20px] text-center px-0.5">{quantidade}</span>
         {/* Botão de Somar (+) que foi cortado */}
          <button 
            onClick={() => setQuantidade(quantidade + 1)} 
            className="w-5 h-5 md:w-6 md:h-6 flex items-center justify-center text-xs md:text-sm text-gray-500 font-bold hover:bg-gray-200 rounded-full cursor-pointer border-none bg-transparent"
          >
            +
          </button>
        </div>
        
        {/* Botão de Comprar da sua primeira mensagem */}
        <div>
          <button className='bg-purple-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors'>
            Comprar
          </button> 
        </div>

      </div>
    </div>
  );
}