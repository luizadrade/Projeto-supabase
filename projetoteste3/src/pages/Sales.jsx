import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function Sales() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  // Estados para o formulário e cupom
  const [customer, setCustomer] = useState({ email: '', phone: '', address: '' });
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [installments, setInstallments] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  // Lógica de Negócio
  const hasFreeShipping = totalPrice > 100;
  const shippingCost = hasFreeShipping ? 0 : 15.00;
  
  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === 'PROMO10' && totalPrice > 100) {
      setAppliedDiscount(totalPrice * 0.10);
      alert("Cupom de 10% aplicado!");
    } else {
      alert("Cupom inválido ou valor mínimo de R$100 não atingido.");
    }
  };

  const finalValue = totalPrice - appliedDiscount + shippingCost;

  const handleFinishOrder = async () => {
    if (!customer.email || !customer.address) return alert("Preencha o e-mail e endereço!");

    try {
      const { data: sale, error } = await supabase
        .from('sales')
        .insert([{
          total: finalValue,
          customer_email: customer.email,
          customer_phone: customer.phone,
          address: customer.address,
          payment_method: paymentMethod,
          installments: installments
        }])
        .select().single();

      if (error) throw error;
      alert('Venda realizada com sucesso!');
      clearCart();
      navigate('/');
    } catch (err) {
      alert('Erro: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Lado Esquerdo: Formulário */}
        <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-xl font-bold border-b pb-2">Informações de Entrega</h2>
          <input 
            type="email" placeholder="E-mail" className="w-full p-3 border rounded-xl"
            onChange={(e) => setCustomer({...customer, email: e.target.value})}
          />
          <input 
            type="text" placeholder="Telefone" className="w-full p-3 border rounded-xl"
            onChange={(e) => setCustomer({...customer, phone: e.target.value})}
          />
          <textarea 
            placeholder="Endereço Completo" className="w-full p-3 border rounded-xl"
            onChange={(e) => setCustomer({...customer, address: e.target.value})}
          />

          <h2 className="text-xl font-bold border-b pb-2 pt-4">Pagamento</h2>
          <select 
            className="w-full p-3 border rounded-xl"
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="credit_card">Cartão de Crédito</option>
            <option value="pix">PIX</option>
            <option value="boleto">Boleto</option>
          </select>

          <select 
            className="w-full p-3 border rounded-xl"
            onChange={(e) => setInstallments(Number(e.target.value))}
          >
            {[1,2,3,4,5,6,10,12].map(n => (
              <option key={n} value={n}>{n}x de R$ {(finalValue/n).toFixed(2)}</option>
            ))}
          </select>
        </div>

        {/* Lado Direito: Resumo */}
        <div className="bg-white p-6 rounded-2xl shadow-md h-fit">
          <h2 className="text-xl font-bold mb-4">Resumo do Pedido</h2>
          
          <div className="flex gap-2 mb-6">
            <input 
              type="text" placeholder="CUPOM" className="flex-1 p-2 border rounded-lg uppercase"
              onChange={(e) => setCoupon(e.target.value)}
            />
            <button onClick={handleApplyCoupon} className="bg-black text-white px-4 rounded-lg font-bold">Aplicar</button>
          </div>

          <div className="space-y-2 text-gray-600 border-b pb-4">
            <div className="flex justify-between"><span>Subtotal:</span><span>R$ {totalPrice.toFixed(2)}</span></div>
            <div className="flex justify-between text-green-600"><span>Desconto:</span><span>- R$ {appliedDiscount.toFixed(2)}</span></div>
            <div className="flex justify-between">
              <span>Frete:</span>
              <span className={hasFreeShipping ? "text-green-600 font-bold" : ""}>
                {hasFreeShipping ? "GRÁTIS" : `R$ ${shippingCost.toFixed(2)}`}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 mb-6">
            <span className="text-lg font-bold">Total Final:</span>
            <span className="text-3xl font-extrabold text-blue-600">R$ {finalValue.toFixed(2)}</span>
          </div>

          <button 
            onClick={handleFinishOrder}
            className="w-full bg-green-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-green-700 transition-all shadow-lg"
          >
            FINALIZAR COMPRA
          </button>
        </div>
      </div>
    </div>
  );
}