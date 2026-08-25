import { Link } from 'react-router-dom';
import { Globe, Mail, Twitter, Facebook } from 'lucide-react';
import { SITE, CATEGORIES } from '../config/site';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white mb-4">
              <Globe className="w-6 h-6" />
              <span className="text-lg font-bold font-serif">{SITE.name}</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              {SITE.description}
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Seções</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categoria/${cat.slug}`}
                    className="text-sm hover:text-white transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Institucional</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sobre" className="text-sm hover:text-white transition">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/privacidade" className="text-sm hover:text-white transition">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="text-sm hover:text-white transition">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Siga-nos</h3>
            <div className="flex gap-3">
              <a
                href={`https://twitter.com/${SITE.social.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={`https://facebook.com/${SITE.social.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
