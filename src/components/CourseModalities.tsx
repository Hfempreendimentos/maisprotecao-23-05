import React from 'react';
import { Monitor, Users, Building } from 'lucide-react';

const CourseModalities = () => {
  const modalities = [
    {
      icon: Monitor,
      title: "Cursos Online",
      description: "Flexibilidade para aprender de onde estiver, com conteúdo completo e interativo."
    },
    {
      icon: Users,
      title: "Cursos Presenciais", 
      description: "Aulas práticas e vivência real com instrutores especializados."
    },
    {
      icon: Building,
      title: "Treinamentos In Company",
      description: "Capacitação personalizada para sua empresa, no seu próprio espaço."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#006f5c] mb-4">
            Conheça nossas modalidades de cursos
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {modalities.map((modality, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 hover:border-[#16b79b]/30"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#16b79b]/10 rounded-full mb-6">
                <modality.icon className="w-8 h-8 text-[#16b79b]" />
              </div>
              
              <h3 className="text-xl font-semibold text-[#006f5c] mb-4">
                {modality.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {modality.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseModalities;