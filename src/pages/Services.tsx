import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Anchor, Plane, HeadphonesIcon, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const Services = () => {
  const services = [
    {
      icon: Truck,
      title: 'Transit Douanier',
      description: 'Dédouanement complet et formalités administratives pour vos importations et exportations.',
      features: [
        'Déclaration en douane',
        'Gestion des formalités',
        'Conseil réglementaire',
        'Suivi personnalisé'
      ],
      link: '/services/transit-douanier',
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: Anchor,
      title: 'Import-Export',
      description: 'Accompagnement complet pour vos échanges commerciaux internationaux.',
      features: [
        'Procédures d\'importation',
        'Gestion des exportations',
        'Conformité réglementaire',
        'Documentation complète'
      ],
      link: '/services/import-export',
      color: 'from-green-600 to-green-700'
    },
    {
      icon: Plane,
      title: 'Logistique Transport',
      description: 'Solutions multimodales pour tous vos besoins de transport et entreposage.',
      features: [
        'Transport routier',
        'Fret aérien',
        'Transport maritime',
        'Entreposage sécurisé'
      ],
      link: '/services/logistique-transport',
      color: 'from-purple-600 to-purple-700'
    },
    {
      icon: HeadphonesIcon,
      title: 'Conseil & Assistance',
      description: 'Expertise et accompagnement personnalisé pour optimiser vos opérations.',
      features: [
        'Veille réglementaire',
        'Conseil stratégique',
        'Formation équipes',
        'Support technique'
      ],
      link: '/services/conseil-assistance',
      color: 'from-orange-600 to-orange-700'
    }
  ];

  const advantages = [
    {
      title: 'Expertise reconnue',
      description: 'Plus de 14 ans d\'expérience dans le secteur'
    },
    {
      title: 'Solutions sur mesure',
      description: 'Approche personnalisée selon vos besoins'
    },
    {
      title: 'Réseau étendu',
      description: 'Partenaires dans toute l\'Afrique de l\'Ouest'
    },
    {
      title: 'Engagement qualité',
      description: 'Certifications ISO et agréments officiels'
    }
  ];

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Nos Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Solutions complètes de transport, logistique et accompagnement douanier 
            adaptées à vos besoins spécifiques
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className="flex items-start space-x-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                      <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                      
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-700">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <Link
                        to={service.link}
                        className="inline-flex items-center px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl shadow-sm hover:shadow-md transition-all transform hover:scale-105"
                      >
                        En savoir plus
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Pourquoi choisir ELITRANS-CI ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{advantage.title}</h3>
                <p className="text-gray-600 text-sm">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Besoin d'une solution personnalisée ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Nos experts analysent vos besoins et vous proposent la solution la plus adaptée
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/devis"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors transform hover:scale-105"
            >
              Demander un devis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-900 transition-all"
            >
              Nous contacter
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;