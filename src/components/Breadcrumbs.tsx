import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const breadcrumbNameMap: { [key: string]: string } = {
    'a-propos': 'À propos',
    'services': 'Services',
    'transit-douanier': 'Transit Douanier',
    'import-export': 'Import-Export',
    'logistique-transport': 'Logistique Transport',
    'conseil-assistance': 'Conseil & Assistance',
    'actualites': 'Actualités',
    'recrutement': 'Recrutement',
    'contact': 'Contact',
    'devis': 'Obtenir un devis',
    'mentions-legales': 'Mentions légales',
    'politique-confidentialite': 'Politique de confidentialité',
    'faq': 'FAQ',
  };

  if (pathnames.length === 0) return null;

  return (
    <nav className="bg-gray-50 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link to="/" className="flex items-center text-gray-500 hover:text-blue-700 transition-colors">
              <Home className="w-4 h-4" />
            </Link>
          </li>
          {pathnames.map((pathname, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            const name = breadcrumbNameMap[pathname] || pathname;

            return (
              <React.Fragment key={pathname}>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <li>
                  {!isLast ? (
                    <Link to={routeTo} className="text-gray-500 hover:text-blue-700 transition-colors capitalize">
                      {name}
                    </Link>
                  ) : (
                    <span className="text-gray-900 font-medium capitalize">
                      {name}
                    </span>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumbs;