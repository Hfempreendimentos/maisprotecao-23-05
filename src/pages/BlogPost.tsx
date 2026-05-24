import React from 'react';
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BlogPost = () => {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const posts = {
    'trabalho-em-altura-seguro': {
      title: "5 Dicas Essenciais para Trabalho em Altura Seguro",
      image: "https://i.ibb.co/Kjk0mmwb/altura.png",
      date: "20 Nov 2025",
      author: "Equipe Mais Proteção",
      readTime: "5 min",
      content: `
        <p class="text-lg text-gray-700 leading-relaxed mb-6">
          O trabalho em altura é uma das atividades que mais requer atenção e cuidados especiais na área de segurança do trabalho. Segundo dados do Ministério do Trabalho, quedas de altura representam uma das principais causas de acidentes graves e fatais no ambiente laboral.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">1. Use sempre equipamentos de proteção individual (EPIs)</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          O uso correto de EPIs é fundamental para a segurança em trabalhos em altura. Cinturão de segurança, capacete, luvas antiderrapantes e calçados com solado antiderrapante são itens obrigatórios. Certifique-se de que todos os equipamentos possuem certificado de aprovação (CA) e estão dentro do prazo de validade.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">2. Realize inspeção prévia dos equipamentos</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          Antes de iniciar qualquer atividade, é essencial verificar o estado de conservação de todos os equipamentos. Cordas, mosquetões, talabartes e pontos de ancoragem devem ser inspecionados quanto a desgastes, cortes, corrosão ou qualquer tipo de avaria que possa comprometer a segurança.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">3. Planeje o trabalho e identifique os riscos</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          Um bom planejamento é a base da segurança. Analise o ambiente de trabalho, identifique possíveis riscos como ventos fortes, chuva, proximidade de redes elétricas e estabeleça procedimentos de emergência. Sempre tenha um plano B caso algo não saia conforme o esperado.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">4. Mantenha comunicação constante com a equipe</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          A comunicação é vital em trabalhos em altura. Estabeleça sinais claros com a equipe de apoio no solo, use rádios comunicadores quando necessário e nunca trabalhe sozinho. Sempre deve haver alguém supervisionando e pronto para agir em caso de emergência.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">5. Respeite as condições climáticas</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          Condições climáticas adversas como chuva, vento forte, tempestades ou neblina podem tornar o trabalho em altura extremamente perigoso. Sempre monitore as condições meteorológicas e suspenda as atividades quando necessário. A segurança deve sempre vir em primeiro lugar.
        </p>

        <div class="bg-[#16b79b]/10 border-l-4 border-[#16b79b] p-6 my-8">
          <h3 class="text-xl font-semibold text-[#006f5c] mb-3">Lembre-se:</h3>
          <p class="text-gray-700">
            A NR-35 estabelece os requisitos mínimos para trabalho em altura, definindo como toda atividade executada acima de 2 metros do nível inferior. O cumprimento dessas normas não é apenas uma obrigação legal, mas uma questão de preservação da vida.
          </p>
        </div>

        <p class="text-gray-700 leading-relaxed">
          Investir em treinamento adequado e seguir rigorosamente os procedimentos de segurança são as melhores formas de prevenir acidentes. Na Mais Proteção, oferecemos cursos especializados em NR-35 que capacitam profissionais para trabalhar com segurança em altura.
        </p>
      `
    },
    'sustentabilidade-empresas': {
      title: "A Importância da Sustentabilidade nas Empresas",
      image: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "20 Nov 2025",
      author: "Equipe Mais Proteção",
      readTime: "7 min",
      content: `
        <p class="text-lg text-gray-700 leading-relaxed mb-6">
          A sustentabilidade empresarial deixou de ser apenas uma tendência para se tornar uma necessidade estratégica. Empresas que adotam práticas sustentáveis não apenas contribuem para a preservação do meio ambiente, mas também obtêm vantagens competitivas significativas no mercado atual.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">O que é Sustentabilidade Empresarial?</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          Sustentabilidade empresarial refere-se à capacidade de uma organização operar de forma economicamente viável, socialmente responsável e ambientalmente correta. É o equilíbrio entre o crescimento econômico, o cuidado ambiental e o bem-estar social - conhecido como o tripé da sustentabilidade.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">Benefícios da Sustentabilidade para as Empresas</h2>
        
        <h3 class="text-xl font-semibold text-[#006f5c] mb-3">1. Redução de Custos Operacionais</h3>
        <p class="text-gray-700 leading-relaxed mb-4">
          Práticas sustentáveis como eficiência energética, redução do consumo de água e gestão adequada de resíduos resultam em economia significativa nos custos operacionais. Empresas que investem em tecnologias limpas frequentemente observam retorno do investimento em médio prazo.
        </p>

        <h3 class="text-xl font-semibold text-[#006f5c] mb-3">2. Melhoria da Imagem Corporativa</h3>
        <p class="text-gray-700 leading-relaxed mb-4">
          Consumidores modernos valorizam empresas comprometidas com a sustentabilidade. Uma imagem corporativa positiva associada à responsabilidade ambiental pode aumentar a fidelidade dos clientes e atrair novos mercados.
        </p>

        <h3 class="text-xl font-semibold text-[#006f5c] mb-3">3. Atração e Retenção de Talentos</h3>
        <p class="text-gray-700 leading-relaxed mb-6">
          Profissionais qualificados, especialmente das novas gerações, preferem trabalhar em empresas que demonstram responsabilidade social e ambiental. Isso facilita a atração e retenção de talentos.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">Como Implementar Práticas Sustentáveis</h2>
        
        <div class="space-y-4 mb-6">
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>Gestão de Energia:</strong> Implementar sistemas de iluminação LED, equipamentos eficientes e fontes de energia renovável.</p>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>Gestão de Resíduos:</strong> Estabelecer programas de reciclagem, compostagem e redução de desperdícios.</p>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>Uso Consciente da Água:</strong> Instalar sistemas de reuso, torneiras automáticas e programas de conscientização.</p>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>Cadeia de Suprimentos Sustentável:</strong> Escolher fornecedores comprometidos com práticas ambientais responsáveis.</p>
          </div>
        </div>

        <div class="bg-[#16b79b]/10 border-l-4 border-[#16b79b] p-6 my-8">
          <h3 class="text-xl font-semibold text-[#006f5c] mb-3">Dica Importante:</h3>
          <p class="text-gray-700">
            A implementação de práticas sustentáveis deve ser gradual e bem planejada. Comece com ações simples e vá expandindo conforme a empresa se adapta às mudanças.
          </p>
        </div>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">O Futuro é Sustentável</h2>
        <p class="text-gray-700 leading-relaxed">
          A sustentabilidade não é mais uma opção, mas uma necessidade para a sobrevivência das empresas no mercado atual. Organizações que não se adaptarem às demandas por práticas mais sustentáveis podem enfrentar dificuldades competitivas no futuro. Investir em sustentabilidade é investir no futuro do negócio e do planeta.
        </p>
      `
    },
    'nr10-seguranca-eletrica': {
      title: "NR-10: Segurança em Instalações Elétricas",
      image: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "20 Nov 2025",
      author: "Equipe Mais Proteção",
      readTime: "6 min",
      content: `
        <p class="text-lg text-gray-700 leading-relaxed mb-6">
          A Norma Regulamentadora NR-10 estabelece os requisitos e condições mínimas para garantir a segurança dos trabalhadores que interagem com instalações e serviços em eletricidade. Esta norma é fundamental para prevenir acidentes elétricos, que podem resultar em lesões graves ou até mesmo morte.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">O que é a NR-10?</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          A NR-10 é uma norma regulamentadora do Ministério do Trabalho que se aplica às fases de geração, transmissão, distribuição e consumo de energia elétrica, incluindo as etapas de projeto, construção, montagem, operação, manutenção das instalações elétricas e quaisquer trabalhos realizados nas suas proximidades.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">Principais Riscos Elétricos</h2>
        
        <h3 class="text-xl font-semibold text-[#006f5c] mb-3">1. Choque Elétrico</h3>
        <p class="text-gray-700 leading-relaxed mb-4">
          O choque elétrico ocorre quando uma corrente elétrica passa pelo corpo humano. Pode causar desde pequenas sensações de formigamento até parada cardiorrespiratória, dependendo da intensidade da corrente, do tempo de exposição e do caminho percorrido no corpo.
        </p>

        <h3 class="text-xl font-semibold text-[#006f5c] mb-3">2. Arco Elétrico</h3>
        <p class="text-gray-700 leading-relaxed mb-4">
          O arco elétrico é uma descarga elétrica que ocorre através do ar entre condutores energizados ou entre condutor energizado e terra. Pode causar queimaduras graves, cegueira temporária ou permanente, e danos aos equipamentos.
        </p>

        <h3 class="text-xl font-semibold text-[#006f5c] mb-3">3. Incêndio e Explosão</h3>
        <p class="text-gray-700 leading-relaxed mb-6">
          Instalações elétricas inadequadas ou com manutenção deficiente podem gerar faíscas e superaquecimento, resultando em incêndios. Em ambientes com gases ou vapores inflamáveis, pode ocorrer explosão.
        </p>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">Medidas de Controle e Prevenção</h2>
        
        <div class="space-y-4 mb-6">
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>Desenergização:</strong> Sempre que possível, trabalhe com circuitos desenergizados, seguindo os procedimentos de bloqueio e etiquetagem.</p>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>EPIs Adequados:</strong> Use equipamentos de proteção individual específicos para trabalhos elétricos, como luvas isolantes, capacetes classe B, óculos de segurança.</p>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>Ferramentas Isoladas:</strong> Utilize apenas ferramentas com isolamento adequado para a tensão de trabalho.</p>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-[#16b79b] rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-gray-700"><strong>Sinalização:</strong> Mantenha adequada sinalização de segurança nas áreas de risco elétrico.</p>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">Treinamento e Capacitação</h2>
        <p class="text-gray-700 leading-relaxed mb-6">
          A NR-10 exige que todos os trabalhadores que interagem com instalações elétricas recebam treinamento específico. O curso básico tem carga horária mínima de 40 horas e deve abordar temas como riscos elétricos, medidas de controle, normas técnicas, equipamentos de proteção, procedimentos de emergência e primeiros socorros.
        </p>

        <div class="bg-[#16b79b]/10 border-l-4 border-[#16b79b] p-6 my-8">
          <h3 class="text-xl font-semibold text-[#006f5c] mb-3">Importante:</h3>
          <p class="text-gray-700">
            O treinamento em NR-10 deve ser reciclado a cada dois anos e sempre que houver mudanças significativas nas instalações elétricas ou nos procedimentos de trabalho.
          </p>
        </div>

        <h2 class="text-2xl font-bold text-[#006f5c] mb-4">Responsabilidades do Empregador</h2>
        <p class="text-gray-700 leading-relaxed mb-4">
          O empregador deve garantir que apenas pessoas qualificadas e autorizadas trabalhem em instalações elétricas, fornecer os EPIs adequados, manter as instalações em boas condições de funcionamento e promover treinamentos regulares.
        </p>

        <p class="text-gray-700 leading-relaxed">
          A segurança em instalações elétricas é responsabilidade de todos. O cumprimento da NR-10 não apenas evita acidentes, mas também garante a continuidade dos processos produtivos e protege o patrimônio da empresa. Invista em treinamento adequado e mantenha sempre as melhores práticas de segurança elétrica.
        </p>
      `
    }
  };

  const post = posts[slug as keyof typeof posts];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Post não encontrado</h1>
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
        <section className="relative h-96 overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {post.title}
              </h1>
              <div className="flex items-center justify-center space-x-6 text-white/80">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{post.readTime} de leitura</span>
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

            <article className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </article>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="bg-[#006f5c] rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Interessado em nossos treinamentos?
                </h3>
                <p className="text-white/90 mb-6">
                  Entre em contato conosco e saiba mais sobre nossos cursos de segurança do trabalho e meio ambiente.
                </p>
                <a 
                  href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-[#16b79b] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#14a085] transition-colors duration-200"
                >
                  Fale Conosco
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BlogPost;