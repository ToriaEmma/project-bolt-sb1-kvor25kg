import React from 'react';
import { Link } from 'react-router-dom';
import { Anchor, Globe, FileCheck, Truck, CheckCircle, Shield, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';

const ImportExportService = () => {
  const services = [
    {
      icon: Globe,
      title: 'Procédures d\'importation',
      description: 'Gestion complète de vos importations depuis l\'étranger'
    },
    {
      icon: Anchor,
      title: 'Gestion des exportations',
      description: 'Accompagnement pour vos ventes à l\'international'
    },
    {
      icon: FileCheck,
      title: 'Conformité réglementaire',
      description: 'Respect de toutes les normes internationales'
    },
    {
      icon: Shield,
      title: 'Sécurisation des échanges',
      description: 'Protection de vos intérêts commerciaux'
    }
  ];

  const importSteps = [
    'Analyse de faisabilité',
    'Recherche de fournisseurs',
    'Négociation des termes',
    'Gestion documentaire',
    'Transport et logistique',
    'Dédouanement',
    'Livraison finale'
  ];

  const exportSteps = [
    'Étude de marché cible',
    'Mise en conformité produits',
    'Documentation export',
    'Logistique internationale',
    'Dédouanement export',
    'Suivi livraison',
    'Support après-vente'
  ];

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-green-700 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Import-Export</h1>
              <p className="text-xl text-green-100 leading-relaxed mb-8">
                Développez votre activité à l'international avec notre expertise 
                en import-export. Nous vous accompagnons dans toutes vos démarches 
                commerciales transfrontalières.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/devis"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Demander un devis
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 border border-white text-white hover:bg-white hover:text-green-700 font-semibold rounded-xl transition-all"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Import-Export"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-green-700 p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Globe className="w-8 h-8" />
                  <div>
                    <div className="text-sm text-gray-600">Solutions</div>
                    <div className="font-bold">Mondiales</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Nos services d'import-export
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="text-center bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Import/Export Process */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Notre accompagnement étape par étape
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Import Process */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-white rotate-180" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Processus d'Importation</h3>
              </div>
              
              <div className="space-y-4">
                {importSteps.map((step, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                    </div>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Export Process */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Processus d'Exportation</h3>
              </div>
              
              <div className="space-y-4">
                {exportSteps.map((step, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600 font-semibold text-sm">{index + 1}</span>
                    </div>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Markets */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Nos marchés d'expertise
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Afrique de l'Ouest</h3>
              <p className="text-gray-600 mb-4">Mali, Burkina Faso, Niger, Sénégal, Ghana</p>
              <div className="text-sm text-blue-600">Expertise régionale approfondie</div>
            </div>
            
            <div className="text-center bg-gradient-to-br from-green-50 to-white rounded-2xl p-8">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Anchor className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Europe</h3>
              <p className="text-gray-600 mb-4">France, Allemagne, Belgique, Pays-Bas</p>
              <div className="text-sm text-green-600">Partenaires établis</div>
            </div>
            
            <div className="text-center bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Asie</h3>
              <p className="text-gray-600 mb-4">Chine, Inde, Dubaï, Turquie</p>
              <div className="text-sm text-purple-600">Corridors commerciaux actifs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Avantages import-export"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Les avantages de notre expertise
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Réseau international</h3>
                    <p className="text-gray-600">Partenaires fiables dans plus de 20 pays</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Conformité garantie</h3>
                    <p className="text-gray-600">Respect de toutes les réglementations commerciales</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Optimisation des coûts</h3>
                    <p className="text-gray-600">Négociations tarifaires avantageuses</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Suivi en temps réel</h3>
                    <p className="text-gray-600">Traçabilité complète de vos expéditions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-700 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à développer votre commerce international ?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Nos experts vous accompagnent dans tous vos projets d'import-export
          </p>
          <Link
            to="/devis"
            className="inline-flex items-center px-8 py-4 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors transform hover:scale-105"
          >
            Démarrer votre projet
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ImportExportService;