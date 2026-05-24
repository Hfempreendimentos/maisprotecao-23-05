import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FeaturedCourses = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(4);
  const navigate = useNavigate();

  const courses = [
    {
      id: 'cipa-1',
      title: "CIPA 1",
      image: "https://i.ibb.co/ksSjtrRm/cipa-1.webp",
      available: true
    },
    {
      id: 'cipa-2',
      title: "CIPA 2",
      image: "https://i.ibb.co/mrq3bYHx/cipa-2.webp",
      available: true
    },
    {
      id: 'cipa-3',
      title: "CIPA 3",
      image: "https://i.ibb.co/MDm08zNd/cipa-3-1.webp",
      available: true
    },
    {
      id: 'cipa-4',
      title: "CIPA 4",
      image: "https://i.ibb.co/HTYSCkcf/cipa-4-1.webp",
      available: true
    },
    {
      id: 'nr-06',
      title: "NR-06",
      image: "https://i.ibb.co/3mqq5896/NR-06.png",
      available: true
    },
    {
      id: 'gerenciamento-riscos',
      title: "Treinamento Gerenciamento e Análise de Riscos",
      image: "https://i.ibb.co/WNxr90r1/Curso-Treinamento-Gerenciamento-e-An-lise-de-Riscos.png",
      available: true
    },
    {
      id: 'nr-01',
      title: "NR-01",
      image: "https://i.ibb.co/HLQ98RW1/NR-01-alterado.webp",
      available: true
    },
    {
      id: 'nr-03',
      title: "NR-03",
      image: "https://i.ibb.co/SFzxWCZ/NR-03.png",
      available: false
    },
    {
      id: 'nr-04',
      title: "NR-04",
      image: "https://i.ibb.co/5W58CBrk/NR-04.png",
      available: false
    },
    {
      id: 'nr-07',
      title: "NR-07",
      image: "https://i.ibb.co/Z6dF3vWm/NR-07.png",
      available: false
    },
    {
      id: 'nr-08',
      title: "NR-08",
      image: "https://i.ibb.co/KcFMgTwz/NR-08.png",
      available: false
    },
    {
      id: 'nr-09',
      title: "NR-09",
      image: "https://i.ibb.co/JWNbJ3Rb/NR-09.png",
      available: false
    },
    {
      id: 'nr-10',
      title: "NR-10",
      image: "https://i.ibb.co/d4GkPNBP/NR-10.png",
      available: false
    },
    {
      id: 'nr-11',
      title: "NR-11",
      image: "https://i.ibb.co/VYPr85gq/NR-11.png",
      available: false
    },
    {
      id: 'nr-12',
      title: "NR-12",
      image: "https://i.ibb.co/WNF2ybQ3/NR-12.png",
      available: false
    },
    {
      id: 'nr-13',
      title: "NR-13",
      image: "https://i.ibb.co/m5nr1rR6/NR-13.png",
      available: false
    },
    {
      id: 'nr-14',
      title: "NR-14",
      image: "https://i.ibb.co/xSVv3KG5/NR-14.png",
      available: false
    },
    {
      id: 'nr-15',
      title: "NR-15",
      image: "https://i.ibb.co/S4N84ckk/NR-15.png",
      available: false
    },
    {
      id: 'nr-16',
      title: "NR-16",
      image: "https://i.ibb.co/W791JGY/NR-16.png",
      available: false
    },
    {
      id: 'nr-17',
      title: "NR-17",
      image: "https://i.ibb.co/KzbHJHJd/NR-17.png",
      available: false
    },
    {
      id: 'nr-18',
      title: "NR-18",
      image: "https://i.ibb.co/WLLyNHw/NR-18.png",
      available: false
    },
    {
      id: 'nr-19',
      title: "NR-19",
      image: "https://i.ibb.co/fY6PJtv5/NR-19.png",
      available: false
    },
    {
      id: 'nr-20',
      title: "NR-20",
      image: "https://i.ibb.co/nsSbFrpY/NR-20.png",
      available: false
    },
    {
      id: 'nr-21',
      title: "NR-21",
      image: "https://i.ibb.co/6cTkNnPL/NR-21.png",
      available: false
    },
    {
      id: 'nr-22',
      title: "NR-22",
      image: "https://i.ibb.co/S7VGCvWk/NR-22.png",
      available: false
    },
    {
      id: 'nr-23',
      title: "NR-23",
      image: "https://i.ibb.co/Kc47tN72/NR-23.png",
      available: false
    },
    {
      id: 'nr-24',
      title: "NR-24",
      image: "https://i.ibb.co/PG59cxQ1/NR-24.png",
      available: false
    },
    {
      id: 'nr-25',
      title: "NR-25",
      image: "https://i.ibb.co/d0gK56Z5/NR-25.png",
      available: false
    },
    {
      id: 'nr-26',
      title: "NR-26",
      image: "https://i.ibb.co/VWbV54zZ/NR-26.png",
      available: false
    },
    {
      id: 'nr-28',
      title: "NR-28",
      image: "https://i.ibb.co/67SryKYp/NR-28.png",
      available: false
    },
    {
      id: 'nr-29',
      title: "NR-29",
      image: "https://i.ibb.co/7tSZVY8z/NR-29.png",
      available: false
    },
    {
      id: 'nr-30',
      title: "NR-30",
      image: "https://i.ibb.co/cWZNXCk/NR-30.png",
      available: false
    },
    {
      id: 'nr-31',
      title: "NR-31",
      image: "https://i.ibb.co/3GJkyLb/NR-31.png",
      available: false
    },
    {
      id: 'nr-32',
      title: "NR-32",
      image: "https://i.ibb.co/rKWTpdwW/NR-32.png",
      available: false
    },
    {
      id: 'nr-33',
      title: "NR-33",
      image: "https://i.ibb.co/JR8ypfNx/NR-33.png",
      available: false
    },
    {
      id: 'nr-34',
      title: "NR-34",
      image: "https://i.ibb.co/ynwQhQdQ/NR-34.png",
      available: false
    },
    {
      id: 'nr-35',
      title: "NR-35",
      image: "https://i.ibb.co/kVQMD67q/NR-35.png",
      available: false
    },
    {
      id: 'nr-36',
      title: "NR-36",
      image: "https://i.ibb.co/KzDCnJkW/NR-36.png",
      available: false
    }
  ];

  // Função para determinar quantos itens mostrar por tela
  const getItemsPerView = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) return 1; // mobile
      if (window.innerWidth < 768) return 2; // tablet
      if (window.innerWidth < 1024) return 3; // desktop pequeno
      return 4; // desktop grande
    }
    return 4;
  };

  // Atualizar itemsPerView quando a tela redimensionar
  useEffect(() => {
    const updateItemsPerView = () => {
      const newItemsPerView = getItemsPerView();
      setItemsPerView(newItemsPerView);
      
      // Ajustar currentIndex se necessário para evitar espaços vazios
      const maxPossibleIndex = Math.max(0, courses.length - newItemsPerView);
      if (currentIndex > maxPossibleIndex) {
        setCurrentIndex(maxPossibleIndex);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, [currentIndex, courses.length]);

  // Calcular o número máximo de slides
  const maxSlides = Math.max(0, courses.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex(prev => (prev >= maxSlides ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxSlides : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index, maxSlides));
  };

  const handleCourseClick = (course: any) => {
    if (course.available) {
      navigate(`/curso/${course.id}`);
    } else {
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2000);
    }
  };

  // Calcular quantos indicadores mostrar (máximo 10 para não poluir a interface)
  const totalIndicators = Math.min(maxSlides + 1, 10);
  const indicatorStep = Math.ceil((maxSlides + 1) / totalIndicators);

  return (
    <section id="cursos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#006f5c] mb-4">
            Nossos cursos
          </h2>
        </div>

        <div className="relative">
          {/* Botões de navegação */}
          {maxSlides > 0 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Slide anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Próximo slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Container do carrossel */}
          <div className="overflow-hidden mx-12">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
              }}
            >
              {courses.map((course, index) => (
                <div 
                  key={course.id}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <div 
                    className="relative cursor-pointer group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                    onClick={() => handleCourseClick(course)}
                  >
                    {/* Badge de disponibilidade */}
                    {course.available && (
                      <div className="absolute top-2 left-2 z-10 bg-[#16b79b] text-white text-xs px-2 py-1 rounded font-semibold">
                        Disponível
                      </div>
                    )}
                    
                    {/* Imagem em tamanho original */}
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="w-full h-auto"
                      loading="lazy"
                    />
                    
                    {/* Overlay para cursos não disponíveis */}
                    {!course.available && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <div className="bg-white/90 text-gray-800 px-3 py-1 rounded text-sm font-semibold">
                          Em breve
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicadores de posição */}
          {maxSlides > 0 && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: totalIndicators }).map((_, index) => {
                const slideIndex = index * indicatorStep;
                const isActive = currentIndex >= slideIndex && currentIndex < slideIndex + indicatorStep;
                
                return (
                  <button
                    key={index}
                    onClick={() => goToSlide(slideIndex)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      isActive 
                        ? 'bg-[#16b79b] scale-125' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Ir para slide ${slideIndex + 1}`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Popup "Em breve" */}
        {showPopup && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-lg p-8 text-center shadow-xl max-w-sm w-full animate-pulse">
              <div className="w-16 h-16 bg-[#16b79b]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-[#16b79b] rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold text-[#006f5c] mb-2">Em breve</h3>
              <p className="text-gray-600">Este curso estará disponível em breve!</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCourses;