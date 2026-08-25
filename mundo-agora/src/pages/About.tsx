import { SEO } from '../components/SEO';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Globe, Shield, Users, Award } from 'lucide-react';
import { SITE } from '../config/site';

export default function About() {
  return (
    <>
      <SEO
        title="Sobre Nós"
        description="Conheça a história e a missão do Mundo Agora. Nosso compromisso é levar informação de qualidade e análises aprofundadas sobre os principais acontecimentos globais."
        pathname="/sobre"
      />
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 font-serif mb-4">Sobre o {SITE.name}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Informação de qualidade, análises aprofundadas e cobertura completa dos principais acontecimentos globais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <Globe className="w-10 h-10 text-accent mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Cobertura Global</h2>
            <p className="text-gray-600">
              Acompanhamos os principais acontecimentos do mundo em tempo real, trazendo perspectivas 
              de diferentes regiões e culturas para uma visão completa dos fatos.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <Shield className="w-10 h-10 text-secondary mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Compromisso com a Verdade</h2>
            <p className="text-gray-600">
              Toda informação passa por um rigoroso processo de verificação. Nosso compromisso é com 
              a precisão e a imparcialidade em cada publicação.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <Users className="w-10 h-10 text-green-600 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Equipe Dedicada</h2>
            <p className="text-gray-600">
              Contamos com jornalistas experientes e analistas especializados que trabalham 
              incansavelmente para trazer o melhor conteúdo aos nossos leitores.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <Award className="w-10 h-10 text-yellow-600 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Excelência Editorial</h2>
            <p className="text-gray-600">
              Buscamos sempre a excelência em nosso conteúdo, combinando agilidade na cobertura 
              com profundidade nas análises e resumos exclusivos.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 font-serif mb-4">Nossa Missão</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            O <strong>{SITE.name}</strong> nasceu com o propósito de democratizar o acesso à informação 
            de qualidade sobre os eventos mais relevantes do planeta. Em um mundo onde a desinformação 
            se espalha rapidamente, acreditamos no poder do jornalismo bem feito para construir 
            sociedades mais conscientes e participativas.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Nosso trabalho consiste em monitorar fontes confiáveis de notícias internacionais, 
            selecionar os fatos mais relevantes e apresentá-los ao público de forma clara, 
            objetiva e com análises que ajudam a contextualizar os acontecimentos.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Valorizamos a transparência, a diversidade de opiniões e o respeito ao leitor. 
            Cada notícia publicada passa por um cuidadoso processo de curadoria para garantir 
            que você receba apenas informações verificadas e de interesse público.
          </p>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            Para entrar em contato conosco, envie um e-mail para{' '}
            <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">
              {SITE.email}
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
