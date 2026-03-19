import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import ProductCard from '../Components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  const mockElectronics = [
    { id: 1, name: 'Smartphone Pro Max', price: 4599.90, category: 'Celulares', image_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500' },
    { id: 2, name: 'Notebook Ultrathin', price: 3200.00, category: 'Informática', image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500' },
    { id: 3, name: 'Headphone Bluetooth', price: 890.00, category: 'Áudio', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
    { id: 4, name: 'Smartwatch Series S', price: 1250.00, category: 'Wearables', image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' }
  ];

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (error || !data || data.length === 0) {
          setProducts(mockElectronics);
        } else {
          setProducts(data);
        }
      } catch (err) {
        setProducts(mockElectronics);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <div className="p-20 text-center font-bold">Carregando...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-black text-center mb-12">A&K FASHION✨</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}