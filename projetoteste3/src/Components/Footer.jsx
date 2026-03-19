import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 mt-auto border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="space-y-3">
          <Link to="/" className="text-2xl font-black text-white tracking-tighter uppercase">
            A&K Fashion
          </Link>
          <p className="text-sm text-gray-400">Estilo que define você. Tecnologia que move o seu futuro.</p>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-white uppercase tracking-wider text-sm">Suporte</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/contato" className="hover:text-blue-400 transition-colors">Fale Conosco</Link></li>
            <li><Link to="/contato" className="hover:text-blue-400 transition-colors">Trocas e Devoluções</Link></li>
            <li><Link to="/contato" className="hover:text-blue-400 transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-white uppercase tracking-wider text-sm">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="#" className="hover:text-blue-400 transition-colors">Termos de Uso</Link></li>
            <li><Link to="#" className="hover:text-blue-400 transition-colors">Privacidade</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-white uppercase tracking-wider text-sm">Redes Sociais</h3>
          <div className="flex flex-col gap-2 text-sm">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-400 transition-colors">Instagram</a>
            <a href="https://wa.me/5532999999999" target="_blank" rel="noreferrer" className="text-green-400 font-bold hover:text-green-300 transition-colors">WhatsApp Suporte</a>
          </div>
        </div>
      </div>

      <div className="bg-black py-6 border-t border-gray-900 text-center text-xs text-gray-500">
        <p>&copy; {currentYear} A&K Fashion. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}