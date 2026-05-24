import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Award, CheckCircle, Shield } from 'lucide-react';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}
import Header from '../components/Header';
import Footer from '../components/Footer';

const CoursePage = () => {
  const { courseId } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const courses = {
    'cipa-1': {
      title: "CIPA 1 - Grau de Risco 1",
      image: "https://i.ibb.co/ksSjtrRm/cipa-1.webp",
      duration: "8 horas",
      certificate: "Certificado válido",
      enrollmentUrl: "https://pay.kiwify.com.br/FkH2UJi",
      riskLevel: "Grau de Risco 1",
      description: "O curso CIPA 1 é destinado a empresas de Grau de Risco 1, conforme a NR-05. Capacita os membros da Comissão Interna de Prevenção de Acidentes para atuar na prevenção de acidentes e doenças ocupacionais, promovendo a segurança e saúde no ambiente de trabalho.",
      objectives: [
        "Compreender o funcionamento e as atribuições da CIPA conforme NR-05",
        "Identificar riscos ocupacionais no ambiente de trabalho",
        "Participar da elaboração e acompanhamento do mapa de riscos",
        "Desenvolver ações preventivas e corretivas",
        "Promover a cultura de segurança e saúde no trabalho",
        "Conhecer as responsabilidades dos membros da CIPA",
        "Atuar na investigação de acidentes e incidentes"
      ]
    },
    'cipa-2': {
      title: "CIPA 2 - Grau de Risco 2",
      image: "https://i.ibb.co/mrq3bYHx/cipa-2.webp",
      duration: "12 horas",
      certificate: "Certificado válido",
      enrollmentUrl: "https://pay.kiwify.com.br/v09sMPe",
      riskLevel: "Grau de Risco 2",
      description: "O curso CIPA 2 é destinado a empresas de Grau de Risco 2, conforme a NR-05. Capacita os membros da Comissão Interna de Prevenção de Acidentes para atuar na prevenção de acidentes e doenças ocupacionais em ambientes com maior exposição a riscos.",
      objectives: [
        "Compreender o funcionamento e as atribuições da CIPA conforme NR-05",
        "Identificar e avaliar riscos ocupacionais específicos do Grau de Risco 2",
        "Participar da elaboração e acompanhamento do mapa de riscos",
        "Desenvolver campanhas e ações preventivas",
        "Analisar acidentes e propor medidas corretivas",
        "Conhecer a legislação aplicável à CIPA e ao grau de risco 2",
        "Promover a integração entre CIPA e SESMT"
      ]
    },
    'cipa-3': {
      title: "CIPA 3 - Grau de Risco 3",
      image: "https://i.ibb.co/MDm08zNd/cipa-3-1.webp",
      duration: "16 horas",
      certificate: "Certificado válido",
      enrollmentUrl: "https://pay.kiwify.com.br/JKrAstR",
      riskLevel: "Grau de Risco 3",
      description: "O curso CIPA 3 é destinado a empresas de Grau de Risco 3, conforme a NR-05. Oferece formação aprofundada para os membros da CIPA atuarem na prevenção em ambientes de alto risco, com ênfase em procedimentos de segurança mais rigorosos.",
      objectives: [
        "Compreender as atribuições da CIPA em empresas de Grau de Risco 3",
        "Identificar e avaliar riscos ocupacionais de maior gravidade",
        "Elaborar e implementar procedimentos de segurança específicos",
        "Participar ativamente do PPRA e do PCMSO",
        "Investigar acidentes com análise de causas raiz",
        "Desenvolver campanhas de conscientização para atividades de alto risco",
        "Conhecer as normas regulamentadoras aplicáveis ao Grau de Risco 3"
      ]
    },
    'cipa-4': {
      title: "CIPA 4 - Grau de Risco 4",
      image: "https://i.ibb.co/HTYSCkcf/cipa-4-1.webp",
      duration: "20 horas",
      certificate: "Certificado válido",
      enrollmentUrl: "https://pay.kiwify.com.br/miPPfiT",
      riskLevel: "Grau de Risco 4",
      description: "O curso CIPA 4 é destinado a empresas de Grau de Risco 4, conforme a NR-05. Proporciona formação completa e aprofundada para os membros da CIPA atuarem nos ambientes de maior risco ocupacional, com foco em protocolos avançados de segurança.",
      objectives: [
        "Compreender as atribuições da CIPA em empresas de Grau de Risco 4",
        "Identificar e avaliar riscos ocupacionais críticos",
        "Implementar protocolos avançados de segurança e emergência",
        "Participar da elaboração de planos de resposta a emergências",
        "Realizar auditorias internas de segurança",
        "Investigar acidentes graves com metodologias avançadas",
        "Conhecer todas as normas regulamentadoras aplicáveis ao Grau de Risco 4"
      ]
    },
    'nr-06': {
      title: "NR-06 - Equipamento de Proteção Individual",
      image: "https://i.ibb.co/3mqq5896/NR-06.png",
      duration: "2 horas",
      certificate: "Certificado válido",
      enrollmentUrl: "https://pay.kiwify.com.br/bKjDVR0",
      description: "O curso NR-06 capacita os participantes sobre o uso correto de Equipamentos de Proteção Individual (EPIs), abordando desde a seleção adequada até a manutenção e conservação dos equipamentos.",
      objectives: [
        "Conhecer os tipos de EPIs e suas aplicações",
        "Compreender a importância do uso correto dos EPIs",
        "Aprender sobre conservação e manutenção dos equipamentos",
        "Identificar situações de risco que exigem o uso de EPIs",
        "Conhecer as responsabilidades do empregador e empregado"
      ]
    },
    'gerenciamento-riscos': {
      title: "Treinamento Gerenciamento e Análise de Riscos",
      image: "https://i.ibb.co/WNxr90r1/Curso-Treinamento-Gerenciamento-e-An-lise-de-Riscos.png",
      duration: "4 horas",
      certificate: "Certificado válido",
      enrollmentUrl: "https://pay.kiwify.com.br/bjSOk27",
      description: "Curso completo sobre identificação, análise e gerenciamento de riscos ocupacionais, capacitando profissionais para implementar sistemas eficazes de gestão de segurança.",
      objectives: [
        "Identificar e classificar riscos ocupacionais",
        "Aplicar metodologias de análise de riscos",
        "Desenvolver planos de controle e mitigação",
        "Implementar sistemas de gestão de riscos",
        "Monitorar e avaliar a eficácia das medidas adotadas"
      ]
    },
    'nr-01': {
      title: "NR-01 - Riscos Psicossociais",
      image: "https://i.ibb.co/HLQ98RW1/NR-01-alterado.webp",
      duration: "4 horas",
      certificate: "Certificado válido",
      enrollmentUrl: "https://pay.kiwify.com.br/4Bt3yNO",
      description: "O curso NR-01 Riscos Psicossociais capacita os participantes sobre a identificação, prevenção e gerenciamento dos fatores de risco psicossocial no ambiente de trabalho, conforme as diretrizes da Norma Regulamentadora 01. O treinamento aborda aspectos fundamentais relacionados à saúde mental, organização do trabalho e clima organizacional.",
      objectives: [
        "Compreender o conceito de riscos psicossociais no ambiente de trabalho",
        "Identificar os principais fatores de risco psicossocial conforme a NR-01",
        "Conhecer os impactos dos riscos psicossociais na saúde e segurança dos trabalhadores",
        "Aplicar metodologias de avaliação de riscos psicossociais",
        "Desenvolver estratégias de prevenção e controle de riscos psicossociais",
        "Compreender as obrigações legais do empregador e direitos dos trabalhadores",
        "Implementar ações para promoção da saúde mental no trabalho"
      ]
    }
  };

  const course = courses[courseId as keyof typeof courses];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Curso não encontrado</h1>
          <Link to="/" className="text-[#16b79b] hover:text-[#006f5c]">
            Voltar para o início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 overflow-hidden bg-gradient-to-br from-[#006f5c] to-[#004d42]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {course.title}
              </h1>
              <div className="flex items-center justify-center space-x-6 text-white/80">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>{course.certificate}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4">
            <Link 
              to="/" 
              className="inline-flex items-center text-[#16b79b] hover:text-[#006f5c] mb-8 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar para o início
            </Link>

            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                {/* Course Image */}
                <div className="mb-8">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-56 mx-auto"
                  />
                </div>

                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-[#006f5c] mb-4">Sobre o Curso</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#006f5c] mb-4">Objetivos</h3>
                  <ul className="space-y-3">
                    {course.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-[#16b79b] mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                  <h3 className="text-xl font-bold text-[#006f5c] mb-4">Informações do Curso</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#16b79b]" />
                      <div>
                        <div className="font-semibold text-gray-800">Duração</div>
                        <div className="text-gray-600">{course.duration}</div>
                      </div>
                    </div>

                    {course.riskLevel && (
                      <div className="flex items-center space-x-3">
                        <Shield className="w-5 h-5 text-[#16b79b]" />
                        <div>
                          <div className="font-semibold text-gray-800">Grau de Risco</div>
                          <div className="text-gray-600">{course.riskLevel}</div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-[#16b79b]" />
                      <div>
                        <div className="font-semibold text-gray-800">Certificação</div>
                        <div className="text-gray-600">{course.certificate}</div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={course.enrollmentUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (typeof window.gtag === 'function') {
                        window.gtag('event', 'begin_checkout', {
                          item_name: course.title,
                        });
                      }
                    }}
                    className="w-full bg-[#16b79b] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#14a085] transition-colors duration-200 text-center block"
                  >
                    Fazer Inscrição
                  </a>
                </div>
              </div>
            </div>

            {/* Informações da Professora */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="bg-[#006f5c]/5 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-[#006f5c] mb-4">
                  Sobre a Professora
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  A professora e fundadora da empresa Claudia Gelenski Pelaio, possui vasta experiência em Saúde e Segurança do Trabalho, Meio ambiente e qualidade. Formada em Pedagogia, Técnica Segurança do Trabalho, Engenheira Ambiental e de Segurança do trabalho.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CoursePage;