import React from 'react';

// Recebe o produto e a função de adicionar ao carrinho como propriedades (props)
export default function ProductCard({ product, addToCart }) {
  
  // 1. Imagem Padrão (Fallback): Esta imagem aparecerá se o produto não tiver image_url
  const fallbackImage = "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=400&auto=format&fit=crop&text=A%26K+Fashion";

  // 2. Formatação de Preço: Transforma o número em R$ X,XX
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price || 0);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
      
      {/* Container da Imagem com tamanho fixo para estabilidade visual */}
      <div className="relative h-64 w-full bg-gray-50 flex items-center justify-center overflow-hidden border-b border-gray-100">
        <img 
          src={product.image_url || fallbackImage} // Tenta usar o link do banco, senão usa o padrão
          alt={product.name} 
          // object-cover garante que a imagem preencha o espaço sem distorcer
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
          // Tratamento de erro: se o link do banco estiver quebrado, carrega a padrão
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = fallbackImage;
          }}
        />
        
        {/* Badge da Categoria */}
        {product.category && (
          <div className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm uppercase tracking-wider">
            {product.category}
          </div>
        )}
      </div>

      {/* Conteúdo do Card */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-extrabold text-lg text-gray-900 mb-1 truncate group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <div className="flex justify-between items-center mt-auto pt-5 border-t border-gray-100">
          <span className="text-3xl font-black text-purple-600 tracking-tight">
            {formattedPrice}
          </span>
          
          <button 
            onClick={() => addToCart(product)}
            className="bg-gray-950 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-800 active:scale-95 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
          >
            Adicionar
          </button>
        </div>
        
        {product.stock > 0 && (
            <p className="text-xs text-gray-400 mt-2 text-right">
                Estoque: {product.stock} un.
            </p>
        )}
      </div>
    </div>
  );
}