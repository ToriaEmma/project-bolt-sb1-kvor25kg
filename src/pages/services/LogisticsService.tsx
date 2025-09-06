import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Anchor, Truck, Package, CheckCircle, Clock, Shield, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';

const LogisticsService = () => {
  const services = [
    {
      icon: Truck,
      title: 'Transport Routier',
      description: 'Solutions de transport terrestre pour toute l\'Afrique de l\'Ouest',
      features: ['Livraison porte-à-porte', 'Suivi GPS en temps réel', 'Camions sécurisés', 'Assurance marchandises']
    },
    {
      icon: Anchor,
      title: 'Fret Maritime',
      description: 'Transport maritime international pour vos gros volumes',
      features: ['Conteneurs FCL/LCL', 'Lignes régulières', 'Fret conventionnel', 'Manutention portuaire']
    },
    {
      icon: Plane,
      title: 'Fret Aérien',
      description: 'Solutions express pour vos livraisons urgentes',
      features: ['Express international', 'Marchandises sensibles', 'Température contrôlée', 'Livraison 24/48h']
    },
    {
      icon: Package,
      title: 'Entreposage',
      description: 'Plus de 5000 m² d\'espace de stockage sécurisé',
      features: ['Stockage climatisé', 'Gestion des stocks', 'Conditionnement', 'Distribution']
    }
  ];

  const advantages = [
    {
      icon: Clock,
      title: 'Rapidité',
      description: 'Délais optimisés grâce à notre réseau étendu'
    },
    {
      icon: Shield,
      title: 'Sécurité',
      description: 'Protection totale de vos marchandises'
    },
    {
      icon: CheckCircle,
      title: 'Fiabilité',
      description: 'Taux de livraison de 99.5% dans les délais'
    },
    {
      icon: Package,
      title: 'Flexibilité',
      description: 'Solutions adaptées à chaque type de marchandise'
    }
  ];

  const warehouseFeatures = [
    'Surface totale de 5000 m²',
    'Zones climatisées disponibles',
    'Système de sécurité 24h/24',
    'Équipements de manutention modernes',
    'Gestion informatisée des stocks',
    'Service de conditionnement',
    'Préparation de commandes',
    'Distribution multi-canal'
  ];

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-purple-700 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Logistique Transport</h1>
              <p className="text-xl text-purple-100 leading-relaxed mb-8">
                Solutions complètes de transport multimodal et d'entreposage. 
                De l'expédition à la livraison finale, nous gérons votre chaîne logistique 
                avec expertise et efficacité.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/devis"
                  className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Demander un devis
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 border border-white text-white hover:bg-white hover:text-purple-700 font-semibold rounded-xl transition-all"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Logistique Transport"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-purple-700 p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Package className="w-8 h-8" />
                  <div>
                    <div className="text-sm text-gray-600">Plus de</div>
                    <div className="font-bold">5000 m² d'entreposage</div>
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
            Nos solutions logistiques
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-3xl p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-6">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-700">
                            <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Warehouse Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nos installations d'entreposage
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Bénéficiez de nos entrepôts modernes et sécurisés pour le stockage 
                de vos marchandises. Nos installations répondent aux standards 
                internationaux les plus exigeants.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {warehouseFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Entrepôts ELITRANS-CI"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Pourquoi choisir nos solutions logistiques ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => {
              const IconComponent = advantage.icon;
              return (
                <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                    <IconComponent className="w-8 h-8 text-purple-700" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Levels */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Nos engagements de service
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="text-3xl font-bold text-green-600 mb-2">99.5%</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Taux de livraison</h3>
              <p className="text-gray-600">Respect des délais garantis</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">24h/24</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Suivi en temps réel</h3>
              <p className="text-gray-600">Visibilité complète sur vos expéditions</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="text-3xl font-bold text-purple-600 mb-2">0.1%</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Taux d'avarie</h3>
              <p className="text-gray-600">Protection maximale de vos marchandises</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-700 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Optimisez votre chaîne logistique
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Confiez-nous la gestion de vos flux logistiques pour plus d'efficacité
          </p>
          <Link
            to="/devis"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors transform hover:scale-105"
          >
            Analyser vos besoins
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LogisticsService;