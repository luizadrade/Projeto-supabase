import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart(); // Agora o useCart vai funcionar sem erro

  return (
    <nav className="bg-black text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-black tracking-tighter">
          A&K FASHION ✨
        </Link>
        
        <div className="flex gap-6 items-center">
          <Link to="/products" className="hover:text-purple-400 font-bold">Produtos</Link>
          
          <Link to="/sales" className="relative bg-purple-600 px-4 py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors">
            🛒 Carrinho
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                {cart.length}
              </span>
            )}
          </Link>

          <Link to="/login" className="text-sm border border-white/30 px-3 py-1 rounded hover:bg-white/10">
            Sair
          </Link>
        </div>
      </div>
    </nav>
  );
}