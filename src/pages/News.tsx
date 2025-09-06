import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight, Filter } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Toutes les actualités' },
    { id: 'douane', name: 'Douane' },
    { id: 'transport', name: 'Transport' },
    { id: 'commerce', name: 'Commerce International' },
    { id: 'entreprise', name: 'Entreprise' }
  ];

  const articles = [
    {
      id: 1,
      title: 'Nouvelle certification ISO 9001:2015 obtenue',
      excerpt: 'ELITRANS-CI franchit une nouvelle étape avec l\'obtention de la certification qualité internationale ISO 9001:2015, témoignant de notre engagement pour l\'excellence.',
      image: 'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      date: '15 janvier 2025',
      category: 'entreprise',
      slug: 'certification-iso-9001-2015',
      readTime: '3 min'
    },
    {
      id: 2,
      title: 'Expansion vers l\'Afrique de l\'Ouest',
      excerpt: 'Ouverture de nouvelles lignes de transport vers le Mali et le Burkina Faso pour répondre à la demande croissante de nos clients dans la sous-région.',
      image: 'https://images.pexels.com/photos/4481243/pexels-photo-4481243.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      date: '10 janvier 2025',
      category: 'transport',
      slug: 'expansion-afrique-ouest',
      readTime: '4 min'
    },
    {
      id: 3,
      title: 'Nouveau système de tracking en temps réel',
      excerpt: 'Lancement de notre plateforme digitale permettant un suivi 24h/24 de vos expéditions avec notifications automatiques et géolocalisation précise.',
      image: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      date: '5 janvier 2025',
      category: 'entreprise',
      slug: 'systeme-tracking-temps-reel',
      readTime: '2 min'
    },
    {
      id: 4,
      title: 'Nouvelles réglementations douanières 2025',
      excerpt: 'Mise à jour importante des procédures douanières en Côte d\'Ivoire. Découvrez les changements qui impactent vos importations et exportations.',
      image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      date: '28 décembre 2024',
      category: 'douane',
      slug: 'nouvelles-reglementations-douanieres-2025',
      readTime: '5 min'
    },
    {
      id: 5,
      title: 'Partenariat stratégique avec le Port d\'Abidjan',
      excerpt: 'Signature d\'un accord de partenariat exclusif avec le Port Autonome d\'Abidjan pour optimiser les opérations portuaires de nos clients.',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      date: '20 décembre 2024',
      category: 'entreprise',
      slug: 'partenariat-port-abidjan',
      readTime: '3 min'
    },
    {
      id: 6,
      title: 'L\'impact de l\'e-commerce sur la logistique',
      excerpt: 'Analyse des tendances du commerce électronique en Afrique de l\'Ouest et son influence sur les besoins logistiques des entreprises.',
      image: 'https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      date: '15 décembre 2024',
      category: 'commerce',
      slug: 'impact-ecommerce-logistique',
      readTime: '6 min'
    }
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      douane: 'bg-blue-100 text-blue-700',
      transport: 'bg-green-100 text-green-700',
      commerce: 'bg-purple-100 text-purple-700',
      entreprise: 'bg-orange-100 text-orange-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Actualités</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Restez informé des dernières nouvelles d'ELITRANS-CI et des évolutions 
            du secteur de la logistique et du transport
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 overflow-x-auto">
            <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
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
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(article.category)}`}>
                      {categories.find(cat => cat.id === article.category)?.name}
                    </span>
                    <span className="text-xs text-gray-500">{article.readTime}</span>
                  </div>
                  
                  <h2 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors">
                    {article.title}
                  </h2>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {article.date}
                    </div>
                    <div className="flex items-center text-blue-600 group-hover:text-blue-700 transition-colors">
                      <span className="text-sm font-medium mr-1">Lire plus</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucun article trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ne manquez aucune actualité
          </h2>
          <p className="text-blue-100 mb-8">
            Inscrivez-vous à notre newsletter pour recevoir nos dernières nouvelles
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 flex-1"
            />
            <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
              S'inscrire
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;