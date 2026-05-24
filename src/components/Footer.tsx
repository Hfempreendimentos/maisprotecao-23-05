import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#006f5c] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <img 
              src="https://i.ibb.co/RVVk7k5/nova-logo-site.png" 
              alt="Mais Proteção" 
              className="h-12 w-auto mb-4 filter brightness-0 invert"
            />
            <p className="text-white/80 leading-relaxed">
              Referência em treinamentos de segurança do trabalho e meio ambiente, 
              capacitando profissionais para um futuro mais seguro.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-white/80 hover:text-white transition-colors duration-200">
                  Início
                </a>
              </li>
              <li>
                <a href="#quem-somos" className="text-white/80 hover:text-white transition-colors duration-200">
                  Quem Somos
                </a>
              </li>
              <li>
                <a href="#cursos" className="text-white/80 hover:text-white transition-colors duration-200">
                  Cursos
                </a>
              </li>
              <li>
                <a href="#blog" className="text-white/80 hover:text-white transition-colors duration-200">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contato" className="text-white/80 hover:text-white transition-colors duration-200">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#16b79b] flex-shrink-0" />
                <a 
                  href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors duration-200"
                >
                  +55 41 99912-3468
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#16b79b] flex-shrink-0" />
                <span className="text-white/80">maisprotecao@maisprotecao.online</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-[#16b79b] flex-shrink-0" />
                <span className="text-white/80">CNPJ: 62.533.636/0001-56</span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Horário de Atendimento</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-[#16b79b] flex-shrink-0" />
                <div className="text-white/80">
                  <div>Segunda à Sexta: 8h às 18h</div>
                  <div>Sábado: 8h às 12h</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/60">
            © 2025 Mais Proteção. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;