import { SEO } from '../components/SEO';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SITE } from '../config/site';

export default function Privacy() {
  return (
    <>
      <SEO
        title="Política de Privacidade"
        description="Saiba como o Mundo Agora coleta, utiliza e protege seus dados pessoais. Transparência e segurança são nossas prioridades."
        pathname="/privacidade"
      />
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 font-serif mb-4">
            Política de Privacidade
          </h1>
          <p className="text-gray-500">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>

        <div className="prose-custom space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">1. Introdução</h2>
            <p>
              O <strong>{SITE.name}</strong> está comprometido com a proteção da sua privacidade. 
              Esta Política de Privacidade descreve como coletamos, utilizamos, armazenamos e 
              protegemos suas informações pessoais quando você utiliza nosso site.
            </p>
            <p>
              Ao acessar e utilizar nossos serviços, você concorda com os termos descritos nesta 
              política. Recomendamos a leitura atenta deste documento.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">2. Informações que Coletamos</h2>
            <p>Podemos coletar os seguintes tipos de informações:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Informações de navegação:</strong> endereço IP, tipo de navegador, 
                páginas visitadas, tempo de permanência e outras estatísticas de uso.
              </li>
              <li>
                <strong>Cookies e tecnologias similares:</strong> utilizamos cookies para 
                melhorar sua experiência, personalizar conteúdo e analisar o tráfego do site.
              </li>
              <li>
                <strong>Informações fornecidas voluntariamente:</strong> quando você entra em 
                contato conosco por e-mail ou formulários.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">3. Como Utilizamos suas Informações</h2>
            <p>As informações coletadas são utilizadas para:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Fornecer e melhorar nossos serviços de notícias;</li>
              <li>Personalizar sua experiência de navegação;</li>
              <li>Analisar tendências de uso e otimizar o desempenho do site;</li>
              <li>Exibir publicidade relevante através de parceiros como o Google AdSense;</li>
              <li>Responder a solicitações e comunicações dos usuários;</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">4. Cookies e Publicidade</h2>
            <p>
              Utilizamos cookies próprios e de terceiros, incluindo o Google AdSense, para 
              exibir anúncios relevantes aos nossos usuários. O Google pode usar cookies para 
              personalizar os anúncios com base em visitas anteriores ao nosso site e a outros 
              sites na internet.
            </p>
            <p>
              Você pode desativar o uso de cookies para publicidade personalizada acessando 
              as <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Configurações de Anúncios do Google</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">5. Compartilhamento de Dados</h2>
            <p>
              Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, 
              exceto nas seguintes situações:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Com prestadores de serviços essenciais à operação do site;</li>
              <li>Quando exigido por lei ou ordem judicial;</li>
              <li>Para proteger nossos direitos, propriedade ou segurança.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">6. Segurança dos Dados</h2>
            <p>
              Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações 
              contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, 
              nenhum sistema é completamente seguro, e não podemos garantir segurança absoluta.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">7. Seus Direitos</h2>
            <p>Você tem o direito de:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Acessar suas informações pessoais que mantemos;</li>
              <li>Solicitar a correção de dados incompletos ou inexatos;</li>
              <li>Solicitar a exclusão de seus dados pessoais;</li>
              <li>Opor-se ao processamento de seus dados em determinadas circunstâncias;</li>
              <li>Retirar seu consentimento a qualquer momento.</li>
            </ul>
            <p className="mt-4">
              Para exercer esses direitos, entre em contato conosco através do e-mail{' '}
              <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">{SITE.email}</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">8. Alterações nesta Política</h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente. Recomendamos que 
              você revise esta página regularmente para se manter informado sobre quaisquer mudanças. 
              Alterações significativas serão notificadas através do site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">9. Contato</h2>
            <p>
              Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos 
              seus dados, entre em contato conosco:
            </p>
            <p className="mt-2">
              <strong>E-mail:</strong>{' '}
              <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">{SITE.email}</a>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
