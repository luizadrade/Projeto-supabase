import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegistering) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('Cadastro realizado! Agora faça login.');
        setIsRegistering(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/products');
      }
    } catch (err) {
      alert('Erro: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleAuth} className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">{isRegistering ? 'Criar Conta' : 'Login'}</h2>
        <input type="email" placeholder="E-mail" className="w-full p-2 mb-4 border rounded" onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Senha" className="w-full p-2 mb-4 border rounded" onChange={e => setPassword(e.target.value)} required />
        <button className="w-full bg-black text-white py-2 rounded font-bold disabled:opacity-50" disabled={loading}>
          {loading ? 'Processando...' : (isRegistering ? 'Cadastrar' : 'Entrar')}
        </button>
        <p className="mt-4 text-sm text-center cursor-pointer text-blue-600" onClick={() => setIsRegistering(!isRegistering)}>
          {isRegistering ? 'Já tem conta? Entre aqui' : 'Não tem conta? Cadastre-se'}
        </p>
      </form>
    </div>
  );
}