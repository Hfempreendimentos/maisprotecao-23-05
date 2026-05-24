import React from 'react';
import { Award, BookOpen, Shield, Headphones } from 'lucide-react';

const Differentials = () => {
  const differentials = [
    {
      icon: Award,
      text: "Instrutores experientes e certificados"
    },
    {
      icon: BookOpen,
      text: "Material didático atualizado e prático"
    },
    {
      icon: Shield,
      text: "Certificação válida em todo território nacional"
    },
    {
      icon: Headphones,
      text: "Atendimento rápido e suporte especializado"
    }
  ];

  return (
    <section className="py-20 bg-[#006f5c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Content */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold text-white mb-8">
              Por que escolher a Mais Proteção?
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {differentials.map((differential, index) => (
                <div key={index} className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-all duration-300">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#16b79b] rounded-full flex items-center justify-center">
                    <differential.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-white text-base leading-relaxed">
                    {differential.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-1 flex justify-end">
            <div className="relative">
              <img 
                src="https://i.ibb.co/zhHPdVvL/Foto-mulher.png" 
                alt="Profissional de segurança" 
                className="h-96 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;