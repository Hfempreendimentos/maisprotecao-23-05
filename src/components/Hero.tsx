import React from 'react';

const Hero = () => {
  return (
    <section id="inicio" className="relative">
      {/* Container principal com altura fixa para mobile e responsiva */}
      <div className="h-[85vh] md:h-screen relative overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://i.ibb.co/JwT1Fr32/banner-principal.png" 
            alt="Banner Principal" 
            className="w-full h-full object-cover md:object-center object-[70%_center] md:scale-100 scale-110"
          />
          {/* Overlay que cobre toda a área */}
          <div className="absolute inset-0 w-full h-full bg-black/50"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 h-full flex items-center pt-20 md:pt-0">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mt-4 md:mt-0">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
                Treinamentos que <span className="text-[#16b79b]">salvam vidas</span> e constroem um futuro mais seguro
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed max-w-2xl">
                Capacite sua equipe com cursos de segurança do trabalho e meio ambiente que unem 
                conhecimento técnico, prática e certificação reconhecida.
              </p>

              <div>
                <a 
                  href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-[#16b79b] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold hover:bg-[#14a085] transition-all duration-300 md:transform md:hover:scale-105 md:hover:shadow-lg"
                >
                  Fale Conosco
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - apenas desktop */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;