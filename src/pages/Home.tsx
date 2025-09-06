import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Truck, 
  Anchor, 
  Plane, 
  Shield, 
  Clock, 
  Award,
  Users,
  Package,
  Globe,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: 'https://images.pexels.com/photos/4481258/pexels-photo-4481258.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Transport Aérien',
      subtitle: 'Solutions rapides et sécurisées'
    },
    {
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Transport Maritime',
      subtitle: 'Logistique internationale de grande envergure'
    },
    {
      image: 'https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Transport Routier',
      subtitle: 'Livraisons terrestres efficaces'
    },
    {
      image: 'https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Entreposage',
      subtitle: 'Plus de 5000 m² de stockage sécurisé'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const stats = [
    { number: 500, label: 'Clients satisfaits', suffix: '+' },
    { number: 14, label: 'Années d\'expérience' },
    { number: 10000, label: 'Expéditions réussies', suffix: '+' },
    { number: 5000, label: 'm² d\'entreposage', suffix: '+' }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Fiabilité',
      description: 'Respect des délais et sécurité des marchandises garantis'
    },
    {
      icon: Clock,
      title: 'Rapidité',
      description: 'Solutions express adaptées à vos besoins urgents'
    },
    {
      icon: Award,
      title: 'Qualité',
      description: 'Certifications internationales et normes de qualité'
    },
    {
      icon: Users,
      title: 'Expertise',
      description: 'Équipe expérimentée et conseil personnalisé'
    }
  ];

  const services = [
    {
      icon: Truck,
      title: 'Transit Douanier',
      description: 'Dédouanement et formalités administratives',
      link: '/services/transit-douanier'
    },
    {
      icon: Globe,
      title: 'Import-Export',
      description: 'Accompagnement complet pour vos échanges internationaux',
      link: '/services/import-export'
    },
    {
      icon: Package,
      title: 'Logistique Transport',
      description: 'Solutions multimodales terre, mer et air',
      link: '/services/logistique-transport'
    },
    {
      icon: Users,
      title: 'Conseil & Assistance',
      description: 'Expertise et accompagnement personnalisé',
      link: '/services/conseil-assistance'
    }
  ];

  const news = [
    {
      title: 'Nouvelle certification ISO 9001:2015',
      excerpt: 'ELITRANS-CI obtient la certification qualité internationale...',
      date: '15 janvier 2025',
      image: 'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      slug: 'certification-iso-9001-2015'
    },
    {
      title: 'Expansion vers l\'Afrique de l\'Ouest',
      excerpt: 'Ouverture de nouvelles lignes de transport vers le Mali et le Burkina Faso...',
      date: '10 janvier 2025',
      image: 'https://images.pexels.com/photos/4481243/pexels-photo-4481243.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      slug: 'expansion-afrique-ouest'
    },
    {
      title: 'Nouveau système de tracking en temps réel',
      excerpt: 'Suivez vos expéditions 24h/24 grâce à notre nouvelle plateforme...',
      date: '5 janvier 2025',
      image: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      slug: 'systeme-tracking-temps-reel'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/70 to-transparent" />
            </div>
          ))}
        </div>
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Votre partenaire de{' '}
                <span className="bg-gradient-to-r from-green-400 to-blue-300 bg-clip-text text-transparent">
                  confiance
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
                Pour le transit, l'import-export et la logistique mondiale
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <Link
                  to="/devis"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                >
                  Demander un devis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold rounded-xl transition-all duration-300 border border-white/30"
                >
                  Découvrir nos services
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix || ''} 
                  />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos atouts clés
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Depuis 2011, ELITRANS-CI s'engage à vous offrir des services de qualité supérieure
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                    <IconComponent className="w-8 h-8 text-blue-700" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solutions complètes pour tous vos besoins en transport et logistique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Link
                  key={index}
                  to={service.link}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <div className="flex items-center text-blue-600 font-medium group-hover:text-green-600 transition-colors">
                    En savoir plus
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* News Teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Actualités
              </h2>
              <p className="text-xl text-gray-600">
                Restez informé de nos dernières nouvelles
              </p>
            </div>
            <Link
              to="/actualites"
              className="hidden md:inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
            >
              Voir toutes les actualités
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((article, index) => (
              <Link
                key={index}
                to={`/actualites/${article.slug}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm text-blue-600 font-medium mb-2">{article.date}</p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/actualites"
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
            >
              Voir toutes les actualités
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à optimiser votre logistique ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Contactez nos experts pour une solution personnalisée adaptée à vos besoins
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/devis"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors transform hover:scale-105"
            >
              Demander un devis gratuit
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-900 transition-all"
            >
              Nous contacter
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;