import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const NewsArticle = () => {
  const { slug } = useParams();

  // Mock data - in a real app, this would come from an API or database
  const articles: { [key: string]: any } = {
    'certification-iso-9001-2015': {
      title: 'ELITRANS-CI obtient la certification ISO 9001:2015',
      excerpt: 'Une nouvelle étape franchie dans notre engagement pour l\'excellence',
      image: 'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
      date: '15 janvier 2025',
      author: 'Direction Qualité ELITRANS-CI',
      readTime: '3 min',
      category: 'Entreprise',
      content: `
        <p>ELITRANS-CI est fière d'annoncer l'obtention de la certification ISO 9001:2015, marquant une étape importante dans notre démarche d'amélioration continue et notre engagement envers l'excellence opérationnelle.</p>
        
        <h3>Un engagement de longue date</h3>
        <p>Cette certification, reconnue internationalement, vient récompenser nos efforts constants pour offrir des services de qualité supérieure à nos clients. Elle témoigne de notre capacité à maîtriser nos processus et à garantir la satisfaction de nos partenaires.</p>
        
        <h3>Impact sur nos services</h3>
        <p>La certification ISO 9001:2015 nous permet de :</p>
        <ul>
          <li>Garantir une qualité de service constante et mesurable</li>
          <li>Améliorer continuellement nos processus opérationnels</li>
          <li>Renforcer la satisfaction de nos clients</li>
          <li>Optimiser notre gestion des risques</li>
        </ul>
        
        <h3>Perspectives d'avenir</h3>
        <p>Cette certification s'inscrit dans notre stratégie de développement à long terme. Elle renforce notre position sur le marché et notre capacité à accompagner nos clients dans leurs projets les plus ambitieux.</p>
        
        <p>Nous remercions toutes nos équipes pour leur engagement et leur professionnalisme qui ont rendu possible cette réussite.</p>
      `
    },
    'expansion-afrique-ouest': {
      title: 'ELITRANS-CI étend ses services vers l\'Afrique de l\'Ouest',
      excerpt: 'Nouvelles lignes de transport vers le Mali et le Burkina Faso',
      image: 'https://images.pexels.com/photos/4481243/pexels-photo-4481243.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
      date: '10 janvier 2025',
      author: 'Direction Commerciale',
      readTime: '4 min',
      category: 'Transport',
      content: `
        <p>Dans le cadre de notre stratégie d'expansion régionale, ELITRANS-CI annonce l'ouverture de nouvelles lignes de transport vers le Mali et le Burkina Faso, répondant ainsi à la demande croissante de nos clients.</p>
        
        <h3>Un marché en forte croissance</h3>
        <p>L'Afrique de l'Ouest connaît un développement économique soutenu, générant des besoins importants en matière de transport et de logistique. Cette expansion nous permet de répondre aux attentes de nos clients actuels et d'en conquérir de nouveaux.</p>
        
        <h3>Services proposés</h3>
        <p>Nos nouvelles lignes comprennent :</p>
        <ul>
          <li>Transport routier régulier Abidjan-Bamako</li>
          <li>Liaisons hebdomadaires vers Ouagadougou</li>
          <li>Services de groupage pour optimiser les coûts</li>
          <li>Accompagnement douanier spécialisé</li>
        </ul>
        
        <h3>Partenaires locaux</h3>
        <p>Pour garantir la qualité de nos services, nous avons établi des partenariats avec des opérateurs locaux reconnus, nous permettant d'offrir un service porte-à-porte efficace et sécurisé.</p>
        
        <p>Cette expansion marque une nouvelle étape dans le développement d'ELITRANS-CI et renforce notre position d'acteur incontournable de la logistique en Afrique de l'Ouest.</p>
      `
    }
  };

  const article = articles[slug || ''] || {
    title: 'Article non trouvé',
    content: '<p>L\'article demandé n\'existe pas ou a été supprimé.</p>',
    date: '',
    author: '',
    image: '',
    readTime: '',
    category: ''
  };

  const relatedArticles = [
    {
      title: 'Nouveau système de tracking en temps réel',
      slug: 'systeme-tracking-temps-reel',
      image: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      date: '5 janvier 2025'
    },
    {
      title: 'Partenariat stratégique avec le Port d\'Abidjan',
      slug: 'partenariat-port-abidjan',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      date: '20 décembre 2024'
    },
    {
      title: 'L\'impact de l\'e-commerce sur la logistique',
      slug: 'impact-ecommerce-logistique',
      image: 'https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      date: '15 décembre 2024'
    }
  ];

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Back to News */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/actualites"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux actualités
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <section className="py-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {article.category && (
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-4">
              {article.category}
            </span>
          )}
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center space-x-6 text-gray-600 mb-8">
            {article.date && (
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {article.date}
              </div>
            )}
            {article.author && (
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                {article.author}
              </div>
            )}
            {article.readTime && (
              <div className="text-sm">
                {article.readTime} de lecture
              </div>
            )}
          </div>

          {/* Social Share */}
          <div className="flex items-center space-x-4 mb-8">
            <span className="text-gray-600 font-medium">Partager :</span>
            <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
              <Facebook className="w-4 h-4" />
            </button>
            <button className="p-2 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors">
              <Twitter className="w-4 h-4" />
            </button>
            <button className="p-2 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-colors">
              <Linkedin className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {article.image && (
        <section className="mb-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="py-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-ul:text-gray-700 prose-li:text-gray-700"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Articles connexes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((relatedArticle, index) => (
              <Link
                key={index}
                to={`/actualites/${relatedArticle.slug}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 group"
              >
                <img
                  src={relatedArticle.image}
                  alt={relatedArticle.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {relatedArticle.date}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                    {relatedArticle.title}
                  </h3>
                  <div className="flex items-center text-blue-600 group-hover:text-blue-700 transition-colors mt-4">
                    <span className="text-sm font-medium mr-1">Lire l'article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Intéressé par nos services ?
          </h2>
          <p className="text-blue-100 mb-8">
            Découvrez comment ELITRANS-CI peut vous accompagner dans vos projets
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/services"
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Nos services
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 border border-white text-white hover:bg-white hover:text-blue-600 font-semibold rounded-xl transition-all"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsArticle;