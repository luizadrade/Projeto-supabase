import React from 'react';

export default function Support() {
  const faqData = [
    { q: "Qual o prazo de entrega?", a: "Para Muriaé e região, entregamos em até 24h úteis." },
    { q: "Como solicito uma troca?", a: "Você tem até 7 dias após o recebimento para solicitar a troca via WhatsApp." },
    { q: "Quais as formas de pagamento?", a: "Aceitamos PIX com desconto, Cartão de Crédito em até 12x e Boleto." }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Central de Ajuda</h1>
        <p className="text-gray-500 mb-10">A&K Fashion — Sempre pronta para te atender.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Card WhatsApp */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
            <div className="text-3xl mb-4">💬</div>
            <h3 className="text-xl font-bold mb-2">Atendimento Direto</h3>
            <p className="text-gray-600 mb-6 text-sm">Fale com um de nossos consultores agora mesmo para tirar dúvidas ou finalizar pedidos.</p>
            <a 
              href="https://wa.me/5532999999999" 
              target="_blank" 
              rel="noreferrer"
              className="inline-block bg-green-500 text-white px-6 py-3 rounded-2xl font-bold hover:bg-green-600 transition-colors"
            >
              Chamar no WhatsApp
            </a>
          </div>

          {/* Card E-mail */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="text-3xl mb-4">✉️</div>
            <h3 className="text-xl font-bold mb-2">E-mail Oficial</h3>
            <p className="text-gray-600 mb-6 text-sm">Para assuntos administrativos, comprovantes ou parcerias comerciais.</p>
            <p className="font-mono text-blue-600 font-bold">contato@akfashion.com.br</p>
          </div>
        </div>

        {/* Seção FAQ */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-black mb-8">Perguntas Frequentes</h2>
          <div className="space-y-6">
            {faqData.map((item, index) => (
              <div key={index} className="border-b border-gray-100 pb-4">
                <h4 className="font-bold text-gray-800 mb-1">Q: {item.q}</h4>
                <p className="text-gray-600 text-sm">R: {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}