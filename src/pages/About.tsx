import React from 'react';
import { Award, Users, Globe, Shield, CheckCircle, Target, Eye, Heart } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import AnimatedCounter from '../components/AnimatedCounter';

const About = () => {
  const milestones = [
    { year: '2011', title: 'Création d\'ELITRANS-CI', description: 'Lancement de l\'activité de transit et logistique' },
    { year: '2014', title: 'Agrément douanier', description: 'Obtention du statut de commissionnaire agréé en douane' },
    { year: '2017', title: 'Extension des services', description: 'Développement des activités import-export' },
    { year: '2020', title: 'Certification qualité', description: 'Mise en place du système qualité ISO' },
    { year: '2023', title: 'Expansion régionale', description: 'Ouverture vers l\'Afrique de l\'Ouest' },
    { year: '2025', title: 'Innovation digitale', description: 'Lancement de la plateforme de tracking en temps réel' }
  ];

  const certifications = [
    {
      title: 'Commissionnaire Agréé en Douane',
      description: 'Habilitation officielle pour les opérations douanières',
      icon: Award
    },
    {
      title: 'ISO 9001:2015',
      description: 'Certification qualité internationale',
      icon: Shield
    },
    {
      title: 'IATA Cargo Agent',
      description: 'Agrément transport aérien international',
      icon: Globe
    },
    {
      title: 'Transitaire COTE',
      description: 'Membre de la Confédération des Organisations du Transport en Côte d\'Ivoire',
      icon: CheckCircle
    }
  ];

  const team = [
    {
      name: 'Jean-Baptiste KOUAME',
      role: 'Directeur Général',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      experience: '15 ans d\'expérience en logistique'
    },
    {
      name: 'Marie-Claire ASSI',
      role: 'Directrice des Opérations',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      experience: 'Experte en transit douanier'
    },
    {
      name: 'Amadou TRAORE',
      role: 'Responsable Import-Export',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      experience: '12 ans dans le commerce international'
    },
    {
      name: 'Fatou DIABATE',
      role: 'Responsable Qualité',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      experience: 'Spécialiste certifications ISO'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans tous nos services pour dépasser les attentes de nos clients.'
    },
    {
      icon: Shield,
      title: 'Intégrité',
      description: 'Transparence et honnêteté dans toutes nos relations d\'affaires et opérations.'
    },
    {
      icon: Users,
      title: 'Partenariat',
      description: 'Nous construisons des relations durables basées sur la confiance mutuelle.'
    },
    {
      icon: Heart,
      title: 'Engagement',
      description: 'Dévouement total pour la réussite des projets logistiques de nos clients.'
    }
  ];

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">À propos d'ELITRANS-CI</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Depuis 2011, ELITRANS-CI s'affirme comme un acteur majeur du transit, de la logistique 
              et de l'import-export en Côte d'Ivoire et en Afrique de l'Ouest.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900 mb-2">
                <AnimatedCounter end={14} />
              </div>
              <p className="text-gray-600">Années d'expérience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-700 mb-2">
                <AnimatedCounter end={500} suffix="+" />
              </div>
              <p className="text-gray-600">Clients satisfaits</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900 mb-2">
                <AnimatedCounter end={5000} suffix="+" />
              </div>
              <p className="text-gray-600">m² d'entreposage</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-700 mb-2">
                <AnimatedCounter end={25} suffix="+" />
              </div>
              <p className="text-gray-600">Collaborateurs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Notre histoire</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  ELITRANS-CI a été fondée en 2011 avec une vision claire : devenir le partenaire 
                  privilégié des entreprises pour leurs besoins en transport et logistique.
                </p>
                <p>
                  Dès nos débuts, nous avons misé sur l'expertise technique, la qualité de service 
                  et l'innovation pour nous démarquer dans un secteur hautement concurrentiel.
                </p>
                <p>
                  Aujourd'hui, avec plus de 5000 m² d'entrepôts sécurisés et une équipe de 
                  professionnels expérimentés, nous accompagnons nos clients dans leurs projets 
                  les plus ambitieux.
                </p>
                <p>
                  Notre engagement pour l'excellence nous a menés à obtenir de nombreuses 
                  certifications et agréments, témoignant de notre professionnalisme et de 
                  notre fiabilité.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4481258/pexels-photo-4481258.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="ELITRANS-CI Histoire"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-900 text-white p-6 rounded-xl">
                <div className="text-3xl font-bold">2011</div>
                <div className="text-sm">Année de création</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Les étapes clés de notre développement
          </h2>
          
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-green-600"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  <div className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:pl-8'
                  }`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 ml-8 md:ml-0">
                      <div className="text-2xl font-bold text-blue-900 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-br from-blue-600 to-green-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Vision */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                Devenir le leader incontournable de la logistique en Afrique de l'Ouest, 
                reconnu pour notre excellence opérationnelle et notre innovation.
              </p>
            </div>

            {/* Mission */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                Accompagner nos clients dans leur développement en fournissant des solutions 
                logistiques sur mesure, fiables et compétitives.
              </p>
            </div>

            {/* Values Preview */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Nos Valeurs</h3>
              <p className="text-gray-600 leading-relaxed">
                Excellence, intégrité, partenariat et engagement guident chacune de nos 
                actions et décisions au quotidien.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Detail */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Nos valeurs fondamentales
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                    <IconComponent className="w-8 h-8 text-blue-700" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Certifications & Agréments
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{cert.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{cert.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Notre équipe dirigeante
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;