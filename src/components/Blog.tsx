import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      slug: "trabalho-em-altura-seguro",
      title: "5 Dicas Essenciais para Trabalho em Altura Seguro",
      excerpt: "Descubra as principais práticas de segurança para trabalhos em altura e como prevenir acidentes.",
      image: "https://i.ibb.co/Kjk0mmwb/altura.png",
      date: "20 Nov 2025",
      author: "Equipe Mais Proteção"
    },
    {
      slug: "sustentabilidade-empresas",
      title: "A Importância da Sustentabilidade nas Empresas",
      excerpt: "Como implementar práticas sustentáveis que beneficiam tanto o meio ambiente quanto os negócios.",
      image: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "20 Nov 2025", 
      author: "Equipe Mais Proteção"
    },
    {
      slug: "nr10-seguranca-eletrica",
      title: "NR-10: Segurança em Instalações Elétricas",
      excerpt: "Entenda os principais requisitos da NR-10 e como garantir a segurança em serviços elétricos.",
      image: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "20 Nov 2025",
      author: "Equipe Mais Proteção"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#006f5c] mb-4">
            Fique por dentro das nossas dicas e novidades
          </h2>
          <p className="text-xl text-gray-600">
            Conteúdo especializado em segurança do trabalho e meio ambiente
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article 
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-[#006f5c] mb-3 leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <Link 
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center text-[#16b79b] font-medium hover:text-[#006f5c] transition-colors duration-200"
                >
                  Leia mais
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;