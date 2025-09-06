import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, CheckCircle, Clock, Shield, FileText, Users, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';

const TransitService = () => {
  const services = [
    {
      icon: FileText,
      title: 'Déclaration en douane',
      description: 'Établissement et dépôt de toutes vos déclarations douanières'
    },
    {
      icon: CheckCircle,
      title: 'Dédouanement complet',
      description: 'Prise en charge de toutes les formalités de dédouanement'
    },
    {
      icon: Shield,
      title: 'Conformité réglementaire',
      description: 'Respect de toutes les réglementations douanières en vigueur'
    },
    {
      icon: Users,
      title: 'Accompagnement personnalisé',
      description: 'Conseils experts et suivi dédié pour chaque dossier'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Réception des documents',
      description: 'Nous recevons vos documents d\'importation ou d\'exportation'
    },
    {
      number: '02',
      title: 'Analyse et vérification',
      description: 'Contrôle de la conformité et de la complétude du dossier'
    },
    {
      number: '03',
      title: 'Déclaration douanière',
      description: 'Établissement et dépôt de la déclaration en douane'
    },
    {
      number: '04',
      title: 'Suivi et enlèvement',
      description: 'Suivi du processus et récupération de vos marchandises'
    }
  ];

  const faqs = [
    {
      question: 'Quels documents sont nécessaires pour le dédouanement ?',
      answer: 'Les documents requis incluent généralement : facture commerciale, liste de colisage, connaissement, certificat d\'origine, et selon les produits, des certificats spécifiques (sanitaire, phytosanitaire, etc.).'
    },
    {
      question: 'Combien de temps prend le processus de dédouanement ?',
      answer: 'Le délai varie selon la complexité du dossier et le type de marchandises. En moyenne, comptez 1 à 3 jours ouvrables pour un dossier complet et conforme.'
    },
    {
      question: 'Gérez-vous les contrôles douaniers ?',
      answer: 'Oui, nous nous occupons de tous les contrôles douaniers éventuels et restons présents durant toute la procédure pour défendre vos intérêts.'
    },
    {
      question: 'Quels sont vos tarifs pour le transit douanier ?',
      answer: 'Nos tarifs varient selon le type de marchandises, leur valeur et la complexité du dossier. Nous proposons des devis gratuits et transparents.'
    }
  ];

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Transit Douanier</h1>
              <p className="text-xl text-blue-100 leading-relaxed mb-8">
                Confiez-nous vos formalités douanières. Notre expertise et nos agréments 
                vous garantissent un dédouanement rapide et sécurisé.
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
                  className="inline-flex items-center px-6 py-3 border border-white text-white hover:bg-white hover:text-blue-900 font-semibold rounded-xl transition-all"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4481258/pexels-photo-4481258.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Transit Douanier"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-blue-900 p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Truck className="w-8 h-8" />
                  <div>
                    <div className="text-sm text-gray-600">Agréé</div>
                    <div className="font-bold">Commissionnaire en douane</div>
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
            Nos prestations de transit douanier
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="text-center bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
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

      {/* Process Steps */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Notre processus de dédouanement
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-4">{step.number}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-blue-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Pourquoi choisir notre service de transit douanier ?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Expertise reconnue</h3>
                    <p className="text-gray-600">Plus de 14 ans d'expérience dans le dédouanement</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Rapidité d'exécution</h3>
                    <p className="text-gray-600">Dédouanement express pour vos urgences</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Shield className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Sécurité garantie</h3>
                    <p className="text-gray-600">Conformité totale aux réglementations en vigueur</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Accompagnement personnalisé</h3>
                    <p className="text-gray-600">Conseiller dédié pour chaque client</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4481243/pexels-photo-4481243.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Avantages transit douanier"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Questions fréquentes
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à simplifier vos formalités douanières ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contactez-nous pour un devis personnalisé et gratuit
          </p>
          <Link
            to="/devis"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors transform hover:scale-105"
          >
            Obtenir un devis gratuit
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default TransitService;