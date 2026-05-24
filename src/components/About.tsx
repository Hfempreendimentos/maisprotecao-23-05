import React from 'react';

const About = () => {
  return (
    <section id="quem-somos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-[#006f5c] mb-6">
              Quem Somos
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              A Mais Proteção é referência em treinamentos e consultorias para empresas que buscam 
              proteger seus colaboradores e atender às normas regulamentadoras. Nosso compromisso é 
              oferecer conhecimento prático e de qualidade, formando profissionais preparados para 
              agir com segurança em qualquer situação.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              A professora e fundadora da empresa Claudia Gelenski Pelaio, possui vasta experiência em Saúde e Segurança do Trabalho, Meio ambiente e qualidade. Formada em Pedagogia, Técnica Segurança do Trabalho, Engenheira Ambiental e de Segurança do trabalho.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#16b79b] mb-2">23+</div>
                <div className="text-gray-600">Anos de Experiência</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#16b79b] mb-2">100%</div>
                <div className="text-gray-600">Certificação Válida</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img 
              src="https://i.ibb.co/BK4Sz4hh/imagem-sess-o-quem-somos.png" 
              alt="Equipe de trabalho em treinamento" 
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;