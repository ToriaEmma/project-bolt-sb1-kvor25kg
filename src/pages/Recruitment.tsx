import React, { useState } from 'react';
import { MapPin, Clock, Briefcase, Users, Send, CheckCircle, Download } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const Recruitment = () => {
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [applicationForm, setApplicationForm] = useState({
    jobId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    experience: '',
    motivation: '',
    cv: null as File | null
  });
  const [isApplicationSent, setIsApplicationSent] = useState(false);

  const jobs = [
    {
      id: 1,
      title: 'Responsable Transit Douanier',
      department: 'Opérations',
      location: 'Abidjan, Zone Portuaire',
      type: 'CDI',
      experience: '3-5 ans',
      posted: '2024-01-15',
      description: 'Nous recherchons un Responsable Transit Douanier expérimenté pour superviser nos opérations de dédouanement.',
      requirements: [
        'Formation en commerce international ou équivalent',
        'Minimum 3 ans d\'expérience en transit douanier',
        'Maîtrise des procédures douanières ivoiriennes',
        'Connaissance des logiciels douaniers (SYDAM, etc.)',
        'Excellent relationnel avec les services douaniers',
        'Anglais courant souhaité'
      ],
      missions: [
        'Superviser les opérations de dédouanement',
        'Gérer les relations avec les services douaniers',
        'Former et encadrer l\'équipe transit',
        'Optimiser les procédures internes',
        'Assurer la conformité réglementaire'
      ],
      benefits: [
        'Salaire attractif selon expérience',
        'Primes de performance',
        'Formation continue',
        'Assurance santé',
        'Transport entreprise'
      ]
    },
    {
      id: 2,
      title: 'Commercial Export',
      department: 'Commercial',
      location: 'Abidjan, Plateau',
      type: 'CDI',
      experience: '2-4 ans',
      posted: '2024-01-10',
      description: 'Rejoignez notre équipe commerciale pour développer nos activités d\'export en Afrique de l\'Ouest.',
      requirements: [
        'Formation commerciale ou équivalent',
        'Expérience en vente B2B',
        'Connaissance du marché export',
        'Maîtrise de l\'anglais et/ou autres langues régionales',
        'Permis de conduire valide',
        'Capacité à voyager'
      ],
      missions: [
        'Développer le portefeuille clients export',
        'Prospecter de nouveaux marchés',
        'Négocier les contrats commerciaux',
        'Assurer le suivi clientèle',
        'Participer aux salons professionnels'
      ],
      benefits: [
        'Fixe + commissions attractives',
        'Véhicule de fonction',
        'Frais de mission pris en charge',
        'Mutuelle famille',
        'Évolution de carrière'
      ]
    },
    {
      id: 3,
      title: 'Chauffeur Routier International',
      department: 'Transport',
      location: 'Abidjan, Base Logistique',
      type: 'CDI',
      experience: '5+ ans',
      posted: '2024-01-08',
      description: 'Chauffeur expérimenté pour nos lignes internationales vers l\'Afrique de l\'Ouest.',
      requirements: [
        'Permis poids lourd (C ou E)',
        'Minimum 5 ans d\'expérience transport international',
        'Connaissance des routes Afrique de l\'Ouest',
        'Maîtrise des documents de transport',
        'Bonne condition physique',
        'Casier judiciaire vierge'
      ],
      missions: [
        'Conduire sur les lignes internationales',
        'Assurer la sécurité des marchandises',
        'Respecter les délais de livraison',
        'Gérer les formalités frontalières',
        'Maintenir le véhicule en bon état'
      ],
      benefits: [
        'Salaire fixe + primes de trajet',
        'Prise en charge hébergement/repas',
        'Assurance accident',
        'Formation sécurité routière',
        'Congés rotatifs'
      ]
    },
    {
      id: 4,
      title: 'Assistant Administratif',
      department: 'Administration',
      location: 'Abidjan, Siège Social',
      type: 'CDD (6 mois renouvelable)',
      experience: '1-2 ans',
      posted: '2024-01-05',
      description: 'Assistant(e) administratif(ve) pour soutenir nos équipes opérationnelles.',
      requirements: [
        'BTS/DUT en administration',
        'Maîtrise parfaite du français',
        'Connaissance des outils bureautiques',
        'Rigueur et organisation',
        'Sens du service client',
        'Anglais de base souhaité'
      ],
      missions: [
        'Gestion du courrier et appels téléphoniques',
        'Saisie de données et classement',
        'Accueil des visiteurs',
        'Support aux équipes opérationnelles',
        'Gestion des stocks bureau'
      ],
      benefits: [
        'Salaire selon grille convention',
        'Tickets restaurant',
        'Mutuelle santé',
        'Formation en poste',
        'Possibilité de CDI'
      ]
    }
  ];

  const handleJobSelect = (jobId: number) => {
    setSelectedJob(selectedJob === jobId ? null : jobId);
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Application submitted:', applicationForm);
    setIsApplicationSent(true);
    setTimeout(() => {
      setIsApplicationSent(false);
      setApplicationForm({
        jobId: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        experience: '',
        motivation: '',
        cv: null
      });
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setApplicationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setApplicationForm(prev => ({
        ...prev,
        cv: e.target.files![0]
      }));
    }
  };

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Rejoignez notre équipe</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Construisez votre carrière avec ELITRANS-CI, leader de la logistique en Côte d'Ivoire. 
            Nous recherchons des talents motivés pour accompagner notre croissance.
          </p>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Pourquoi nous rejoindre ?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Environnement stimulant</h3>
                    <p className="text-gray-600">Travaillez dans un secteur dynamique avec des défis variés au quotidien</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Formation continue</h3>
                    <p className="text-gray-600">Développez vos compétences grâce à nos programmes de formation</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Évolution de carrière</h3>
                    <p className="text-gray-600">Progressez au sein d'une entreprise en forte croissance</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Avantages sociaux</h3>
                    <p className="text-gray-600">Profitez d'une couverture sociale complète et d'avantages attractifs</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Équipe ELITRANS-CI"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Offres d'emploi
          </h2>
          
          <div className="space-y-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                <div 
                  className="p-8 cursor-pointer"
                  onClick={() => handleJobSelect(job.id)}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {job.department}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-4">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-2" />
                          {job.type}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2" />
                          {job.experience}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2" />
                          Publié le {new Date(job.posted).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      
                      <p className="text-gray-700 leading-relaxed">{job.description}</p>
                    </div>
                    
                    <div className="lg:ml-8 mt-4 lg:mt-0">
                      <button className="w-full lg:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
                        {selectedJob === job.id ? 'Fermer' : 'Voir le détail'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Job Details */}
                {selectedJob === job.id && (
                  <div className="border-t border-gray-200 p-8 bg-gray-50">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Missions principales</h4>
                        <ul className="space-y-2">
                          {job.missions.map((mission, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                              <span className="text-gray-700">{mission}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Profil recherché</h4>
                        <ul className="space-y-2">
                          {job.requirements.map((requirement, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                              <span className="text-gray-700">{requirement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Avantages</h4>
                        <ul className="space-y-2 mb-6">
                          {job.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                              <span className="text-gray-700">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <button
                          onClick={() => {
                            setApplicationForm(prev => ({ ...prev, jobId: job.id.toString() }));
                            document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors flex items-center justify-center"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Postuler maintenant
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Postulez à une offre
            </h2>
            <p className="text-xl text-gray-600">
              Remplissez le formulaire ci-dessous pour candidater
            </p>
          </div>

          {isApplicationSent ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Candidature envoyée !</h3>
              <p className="text-gray-600">
                Votre candidature a été transmise à notre équipe RH. 
                Nous vous recontacterons si votre profil correspond à nos besoins.
              </p>
            </div>
          ) : (
            <form onSubmit={handleApplicationSubmit} className="bg-gray-50 rounded-3xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Poste souhaité *
                  </label>
                  <select
                    name="jobId"
                    value={applicationForm.jobId}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Sélectionnez un poste</option>
                    {jobs.map((job) => (
                      <option key={job.id} value={job.id.toString()}>
                        {job.title} - {job.location}
                      </option>
                    ))}
                  </select>
                </div>
                <div></div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={applicationForm.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Votre prénom"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={applicationForm.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Votre nom"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={applicationForm.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="votre@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={applicationForm.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="+225 XX XX XX XX"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Années d'expérience *
                </label>
                <select
                  name="experience"
                  value={applicationForm.experience}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Sélectionnez votre niveau</option>
                  <option value="0-1">Débutant (0-1 an)</option>
                  <option value="2-3">Junior (2-3 ans)</option>
                  <option value="4-6">Confirmé (4-6 ans)</option>
                  <option value="7-10">Senior (7-10 ans)</option>
                  <option value="10+">Expert (10+ ans)</option>
                </select>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lettre de motivation *
                </label>
                <textarea
                  name="motivation"
                  value={applicationForm.motivation}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  placeholder="Expliquez-nous pourquoi vous souhaitez rejoindre ELITRANS-CI..."
                />
              </div>
              
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CV (PDF uniquement) *
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white font-semibold py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2" />
                Envoyer ma candidature
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact HR */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Une question sur nos offres ?
          </h2>
          <p className="text-blue-100 mb-8">
            Notre équipe RH est à votre disposition pour répondre à toutes vos questions
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-2">Service Ressources Humaines</h3>
              <p className="text-blue-100">
                Email: rh@elitrans-ci.com<br />
                Téléphone: +225 27 20 25 30 42
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Candidatures spontanées</h3>
              <p className="text-blue-100">
                Email: candidatures@elitrans-ci.com<br />
                Nous étudions toutes les candidatures
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recruitment;