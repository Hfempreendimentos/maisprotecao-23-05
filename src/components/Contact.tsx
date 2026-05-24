import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `Olá! Gostaria de entrar em contato através do site.

*Dados do contato:*
Nome: ${formData.name}
E-mail: ${formData.email}
${formData.phone ? `Telefone: ${formData.phone}` : ''}

*Mensagem:*
${formData.message}`;

    const whatsappUrl = `https://wa.me/554199123468?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#006f5c] mb-4">
            Fale Conosco
          </h2>
          <p className="text-xl text-gray-600">
            Entre em contato e solicite seu orçamento personalizado
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-semibold text-[#006f5c] mb-6">
              Envie sua mensagem
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#16b79b] focus:border-transparent transition-colors duration-200"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#16b79b] focus:border-transparent transition-colors duration-200"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#16b79b] focus:border-transparent transition-colors duration-200"
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#16b79b] focus:border-transparent transition-colors duration-200"
                  placeholder="Descreva como podemos ajudar você..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#16b79b] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#14a085] transition-colors duration-200"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-semibold text-[#006f5c] mb-6">
              Informações de Contato
            </h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#16b79b]/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#16b79b]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#006f5c] mb-1">Telefone</h4>
                  <a 
                    href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-[#16b79b] transition-colors duration-200"
                  >
                    +55 41 99912-3468
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#16b79b]/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#16b79b]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#006f5c] mb-1">E-mail</h4>
                  <p className="text-gray-600">
                    maisprotecao@maisprotecao.online
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#16b79b]/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#16b79b]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#006f5c] mb-1">Horário de Atendimento</h4>
                  <p className="text-gray-600">
                    Segunda à Sexta: 8h às 18h<br />
                    Sábado: 8h às 12h
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#16b79b]/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#16b79b]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#006f5c] mb-1">CNPJ</h4>
                  <p className="text-gray-600">
                    62.533.636/0001-56
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold text-[#006f5c] mb-4">Redes Sociais</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://www.instagram.com/maisprotecao.online" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#16b79b] rounded-full flex items-center justify-center text-white hover:bg-[#14a085] transition-colors duration-200"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.facebook.com/profile.php?id=61580612795347" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#16b79b] rounded-full flex items-center justify-center text-white hover:bg-[#14a085] transition-colors duration-200"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;