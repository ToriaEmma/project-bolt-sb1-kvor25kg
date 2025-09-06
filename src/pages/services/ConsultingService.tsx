import React from 'react';
import { Link } from 'react-router-dom';
import { HeadphonesIcon, Users, BookOpen, TrendingUp, CheckCircle, Lightbulb, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';

const ConsultingService = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Veille Réglementaire',
      description: 'Information continue sur les évolutions des réglementations douanières et commerciales'
    },
    {
      icon: Lightbulb,
      title: 'Conseil Stratégique',
      description: 'Accompagnement dans vos décisions logistiques et d\'optimisation des coûts'
    },
    {
      icon: BookOpen,
      title: 'Formation',
      description: 'Formation de vos équipes aux procédures douanières et logistiques'
    },
    {
      icon: Users,
      title: 'Support Technique',
      description: 'Assistance technique et résolution de problèmes opérationnels'
    }
  ];

  const consultingAreas = [
    {
      title: 'Optimisation Douanière',
      topics: [
        'Analyse des régimes douaniers',
        'Optimisation fiscale',
        'Mise en conformité',
        'Audit des procédures'
      ]
    },
    {
      title: 'Stratégie Logistique',
      topics: [
        'Analyse des flux',
        'Optimisation des coûts',
        'Choix des modes de transport',
        'Implantation d\'entrepôts'
      ]
    },
    {
      title: 'Commerce International',
      topics: [
        'Étude de marchés',
        'Stratégies d\'expansion',
        'Gestion des risques',
        'Négociation commerciale'
      ]
    }
  ];

  const trainingModules = [
    'Procédures douanières de base',
    'Incoterms et contrats internationaux',
    'Documentation import-export',
    'Gestion des risques logistiques',
    'Optimisation des coûts de transport',
    'Réglementation du commerce international'
  ];

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Conseil & Assistance</h1>
              <p className="text-xl text-orange-100 leading-relaxed mb-8">
                Bénéficiez de notre expertise pour optimiser vos opérations logistiques. 
                Nos consultants vous accompagnent dans toutes vos démarches pour 
                améliorer votre performance et réduire vos coûts.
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
                  className="inline-flex items-center px-6 py-3 border border-white text-white hover:bg-white hover:text-orange-600 font-semibold rounded-xl transition-all"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Conseil & Assistance"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-orange-600 p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8" />
                  <div>
                    <div className="text-sm text-gray-600">Experts</div>
                    <div className="font-bold">Certifiés</div>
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
            Nos services de conseil
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="text-center bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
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

      {/* Consulting Areas */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Domaines d'expertise
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {consultingAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{area.title}</h3>
                <ul className="space-y-4">
                  {area.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0" />
                      <span className="text-gray-700">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Formation de vos équipes
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Développez les compétences de vos équipes avec nos modules de formation 
                sur mesure. Nos formateurs expérimentés transmettent leur savoir-faire 
                pour améliorer l'efficacité de vos opérations.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainingModules.map((module, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <BookOpen className="w-5 h-5 text-orange-600 flex-shrink-0" />
                    <span className="text-gray-700">{module}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Programmer une formation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Formation équipes"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Les bénéfices de notre accompagnement
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Optimisation des coûts</h3>
                  <p className="text-gray-600">Réduction moyenne de 15-20% des coûts logistiques</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Amélioration des délais</h3>
                  <p className="text-gray-600">Processus plus fluides et délais réduits</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Conformité renforcée</h3>
                  <p className="text-gray-600">Mise en conformité totale avec les réglementations</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Expertise continue</h3>
                  <p className="text-gray-600">Veille permanente et conseils proactifs</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Bénéfices conseil"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Besoin d'expertise pour votre projet ?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Nos consultants analysent votre situation et vous proposent des solutions personnalisées
          </p>
          <Link
            to="/devis"
            className="inline-flex items-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors transform hover:scale-105"
          >
            Demander un audit gratuit
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ConsultingService;