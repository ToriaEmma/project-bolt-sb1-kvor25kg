import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'Toutes les catégories' },
    { id: 'transit', name: 'Transit Douanier' },
    { id: 'transport', name: 'Transport' },
    { id: 'import-export', name: 'Import-Export' },
    { id: 'pricing', name: 'Tarifs' },
    { id: 'general', name: 'Questions Générales' }
  ];

  const faqs = [
    {
      id: 1,
      category: 'transit',
      question: 'Quels documents sont nécessaires pour le dédouanement ?',
      answer: 'Pour procéder au dédouanement de vos marchandises, nous avons besoin des documents suivants : facture commerciale originale, liste de colisage (packing list), connaissement (B/L) ou lettre de transport aérien (AWB), certificat d\'origine selon les accords commerciaux, et selon le type de marchandises, des certificats spécifiques (sanitaire, phytosanitaire, de conformité, etc.). Notre équipe vous accompagnera pour vérifier que votre dossier est complet.'
    },
    {
      id: 2,
      category: 'transit',
      question: 'Combien de temps prend le processus de dédouanement ?',
      answer: 'Le délai de dédouanement varie selon plusieurs facteurs : la complexité du dossier, le type de marchandises, et la complétude des documents fournis. En moyenne, comptez 1 à 3 jours ouvrables pour un dossier complet et conforme. Pour les marchandises urgentes, nous proposons un service express qui peut réduire ce délai à 24 heures. Les contrôles douaniers peuvent prolonger ce délai de 1 à 2 jours supplémentaires.'
    },
    {
      id: 3,
      category: 'transport',
      question: 'Quels modes de transport proposez-vous ?',
      answer: 'ELITRANS-CI propose une gamme complète de solutions de transport : Transport routier pour l\'Afrique de l\'Ouest (Mali, Burkina Faso, Niger, Ghana), transport maritime pour les expéditions internationales (conteneurs FCL/LCL, fret conventionnel), transport aérien pour les urgences et marchandises de valeur, et des solutions multimodales combinant plusieurs modes selon vos besoins et contraintes.'
    },
    {
      id: 4,
      category: 'transport',
      question: 'Proposez-vous un service de suivi en temps réel ?',
      answer: 'Oui, nous avons lancé notre nouvelle plateforme de tracking qui vous permet de suivre vos expéditions 24h/24. Vous recevez des notifications automatiques aux étapes importantes : prise en charge, transit, contrôles douaniers, et livraison. Notre système utilise la géolocalisation GPS pour les transports routiers et s\'interface avec les systèmes des compagnies aériennes et maritimes pour un suivi complet.'
    },
    {
      id: 5,
      category: 'import-export',
      question: 'Accompagnez-vous les nouveaux exportateurs ?',
      answer: 'Absolument ! Nous proposons un service d\'accompagnement complet pour les entreprises qui débutent à l\'export : étude de faisabilité de vos projets, recherche et qualification de partenaires dans les pays cibles, formation aux procédures d\'exportation, aide à la mise en conformité de vos produits, et suivi personnalisé pendant les premiers mois. Notre équipe d\'experts vous guide à chaque étape.'
    },
    {
      id: 6,
      category: 'import-export',
      question: 'Quels sont vos principaux corridors commerciaux ?',
      answer: 'Nos principaux corridors incluent : Abidjan-Bamako (Mali), Abidjan-Ouagadougou (Burkina Faso), Abidjan-Niamey (Niger), liaisons maritimes vers l\'Europe (Le Havre, Anvers, Hambourg), connexions aériennes vers l\'Asie (Dubaï, Hong Kong, Shanghai), et routes vers l\'Amérique du Nord. Nous développons constamment notre réseau selon les besoins de nos clients.'
    },
    {
      id: 7,
      category: 'pricing',
      question: 'Comment sont calculés vos tarifs ?',
      answer: 'Nos tarifs sont calculés selon plusieurs critères : le type de service demandé (transit, transport, entreposage), le mode de transport choisi, la destination et la distance, le poids et le volume des marchandises, l\'urgence de la prestation, et les services additionnels (assurance, emballage, etc.). Nous proposons des tarifs dégressifs pour les clients réguliers et des contrats annuels avantageux.'
    },
    {
      id: 8,
      category: 'pricing',
      question: 'Proposez-vous des devis gratuits ?',
      answer: 'Oui, tous nos devis sont gratuits et sans engagement. Vous pouvez faire votre demande via notre formulaire en ligne, par téléphone, ou par email. Nous nous engageons à vous répondre dans les 2 heures ouvrables avec une proposition détaillée et transparente. Pour les projets complexes, nous organisons une rencontre pour mieux comprendre vos besoins spécifiques.'
    },
    {
      id: 9,
      category: 'general',
      question: 'Êtes-vous assurés pour les marchandises transportées ?',
      answer: 'Oui, nous disposons d\'une couverture d\'assurance professionnelle complète. De plus, nous proposons à nos clients une assurance marchandises optionnelle qui couvre la valeur totale de vos biens pendant toute la chaîne logistique. Cette assurance couvre les risques de perte, vol, avarie, et dommages pendant le transport, l\'entreposage, et les opérations de manutention.'
    },
    {
      id: 10,
      category: 'general',
      question: 'Quelles sont vos certifications et agréments ?',
      answer: 'ELITRANS-CI détient plusieurs certifications et agréments : Commissionnaire agréé en douane par l\'Administration des Douanes ivoiriennes, certification ISO 9001:2015 pour la qualité, agrément IATA pour le transport aérien, membre de la COTE (Confédération des Organisations du Transport), et diverses certifications sectorielles selon les types de marchandises (produits alimentaires, pharmaceutiques, etc.).'
    },
    {
      id: 11,
      category: 'general',
      question: 'Avez-vous des entrepôts sécurisés ?',
      answer: 'Oui, nous disposons de plus de 5000 m² d\'entrepôts modernes et sécurisés dans la zone industrielle de Vridi. Nos installations comprennent : zones de stockage climatisées, système de sécurité 24h/24 avec vidéosurveillance, équipements de manutention modernes, gestion informatisée des stocks, et services de conditionnement et préparation de commandes. Nous respectons les normes internationales de stockage.'
    },
    {
      id: 12,
      category: 'transport',
      question: 'Gérez-vous les marchandises dangereuses ?',
      answer: 'Oui, nous sommes habilités à transporter les marchandises dangereuses selon la réglementation ADR (route), IMDG (maritime), et IATA-DGR (aérien). Notre personnel est formé et certifié pour la manipulation de ces produits. Nous disposons d\'équipements spécialisés et respectons toutes les procédures de sécurité. Une déclaration préalable est nécessaire pour ce type de marchandises.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleQuestion = (id: number) => {
    setOpenQuestion(openQuestion === id ? null : id);
  };

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <HelpCircle className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h1 className="text-5xl font-bold mb-6">Questions Fréquentes</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Trouvez rapidement les réponses à vos questions sur nos services 
            de transport, logistique et transit douanier
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher dans les questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune question trouvée</h3>
              <p className="text-gray-600">
                Essayez de modifier vos critères de recherche ou contactez-nous directement.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <div key={faq.id} className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <button
                    onClick={() => toggleQuestion(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 rounded-2xl transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                        openQuestion === faq.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {openQuestion === faq.id && (
                    <div className="px-6 pb-6">
                      <div className="border-t border-gray-100 pt-4">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Vous ne trouvez pas la réponse à votre question ?
          </h2>
          <p className="text-blue-100 mb-8">
            Notre équipe d'experts est à votre disposition pour répondre à toutes vos questions spécifiques
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Nous contacter
            </a>
            <a
              href="tel:+22527202530400"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 transition-all"
            >
              Appeler maintenant
            </a>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Support Commercial</h4>
                <p className="text-blue-100">
                  Lun-Ven: 7h30-17h30<br />
                  +225 27 20 25 30 40
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Support Technique</h4>
                <p className="text-blue-100">
                  Lun-Ven: 8h00-17h00<br />
                  support@elitrans-ci.com
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Urgences</h4>
                <p className="text-blue-100">
                  24h/24 - 7j/7<br />
                  +225 07 07 89 90 91
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;