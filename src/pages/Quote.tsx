import React, { useState } from 'react';
import { CheckCircle, Package, Truck, Calculator } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const Quote = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    // Step 1: Client Info
    company: '',
    name: '',
    email: '',
    phone: '',
    
    // Step 2: Service Type
    serviceType: '',
    
    // Step 3: Shipment Details
    origin: '',
    destination: '',
    transportMode: '',
    
    // Step 4: Cargo Details
    cargoType: '',
    weight: '',
    volume: '',
    dimensions: '',
    value: '',
    
    // Step 5: Additional Info
    urgency: '',
    insurance: false,
    additionalServices: [],
    specialRequirements: '',
    
    // Step 6: Timeline
    preferredDate: '',
    deadline: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: target.checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleCheckboxChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      additionalServices: prev.additionalServices.includes(service)
        ? prev.additionalServices.filter(s => s !== service)
        : [...prev.additionalServices, service]
    }));
  };

  const nextStep = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Quote submitted:', formData);
    setIsSubmitted(true);
  };

  const serviceTypes = [
    { id: 'transit', name: 'Transit Douanier', description: 'Dédouanement et formalités' },
    { id: 'import-export', name: 'Import-Export', description: 'Commerce international' },
    { id: 'transport', name: 'Transport & Logistique', description: 'Transport multimodal' },
    { id: 'warehousing', name: 'Entreposage', description: 'Stockage sécurisé' },
    { id: 'consulting', name: 'Conseil', description: 'Expertise et accompagnement' }
  ];

  const transportModes = [
    { id: 'road', name: 'Routier', icon: '🚛' },
    { id: 'sea', name: 'Maritime', icon: '🚢' },
    { id: 'air', name: 'Aérien', icon: '✈️' },
    { id: 'multimodal', name: 'Multimodal', icon: '🚛🚢✈️' }
  ];

  const additionalServicesList = [
    'Assurance marchandises',
    'Emballage spécialisé',
    'Manutention spéciale',
    'Stockage temporaire',
    'Distribution finale',
    'Suivi GPS temps réel',
    'Gestion documentaire',
    'Formation équipes'
  ];

  if (isSubmitted) {
    return (
      <div className="pt-20">
        <Breadcrumbs />
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-16">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                Demande de devis envoyée !
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Merci pour votre demande. Notre équipe commerciale va analyser vos besoins 
                et vous recontacter dans les <strong>2 heures ouvrables</strong> avec une proposition personnalisée.
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                <h3 className="font-semibold text-gray-900 mb-2">Prochaines étapes :</h3>
                <ul className="text-left space-y-2 text-gray-700">
                  <li>✓ Analyse de votre demande par nos experts</li>
                  <li>✓ Calcul des coûts et délais optimaux</li>
                  <li>✓ Préparation d'une proposition détaillée</li>
                  <li>✓ Prise de contact par téléphone ou email</li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setCurrentStep(1);
                    setFormData({
                      company: '', name: '', email: '', phone: '', serviceType: '', origin: '', 
                      destination: '', transportMode: '', cargoType: '', weight: '', volume: '', 
                      dimensions: '', value: '', urgency: '', insurance: false, additionalServices: [], 
                      specialRequirements: '', preferredDate: '', deadline: ''
                    });
                  }}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Nouvelle demande
                </button>
                <a
                  href="/services"
                  className="px-6 py-3 border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold rounded-xl transition-colors"
                >
                  Voir nos services
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Obtenir un devis</h1>
          <p className="text-xl text-blue-100">
            Décrivez votre projet en quelques étapes et recevez une proposition personnalisée
          </p>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 6 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <p className="text-gray-600">
              Étape {currentStep} sur 6
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit}>
            <div className="bg-white rounded-3xl shadow-sm p-8">
              
              {/* Step 1: Client Info */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Vos informations</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Entreprise *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Nom de votre entreprise"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Votre nom complet"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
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
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="+225 XX XX XX XX"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Service Type */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Type de service</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {serviceTypes.map((service) => (
                      <label
                        key={service.id}
                        className={`p-6 border-2 rounded-2xl cursor-pointer transition-all hover:shadow-md ${
                          formData.serviceType === service.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="serviceType"
                          value={service.id}
                          checked={formData.serviceType === service.id}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <h3 className="font-semibold text-gray-900 mb-2">{service.name}</h3>
                        <p className="text-gray-600 text-sm">{service.description}</p>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Origin/Destination */}
              {currentStep === 3 && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Itinéraire & Transport</h2>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Origine *
                        </label>
                        <input
                          type="text"
                          name="origin"
                          value={formData.origin}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Ville/Port d'origine"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Destination *
                        </label>
                        <input
                          type="text"
                          name="destination"
                          value={formData.destination}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Ville/Port de destination"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        Mode de transport préféré *
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {transportModes.map((mode) => (
                          <label
                            key={mode.id}
                            className={`p-4 border-2 rounded-xl cursor-pointer text-center transition-all hover:shadow-md ${
                              formData.transportMode === mode.id
                                ? 'border-blue-600 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="transportMode"
                              value={mode.id}
                              checked={formData.transportMode === mode.id}
                              onChange={handleInputChange}
                              className="sr-only"
                            />
                            <div className="text-2xl mb-2">{mode.icon}</div>
                            <div className="font-medium text-gray-900">{mode.name}</div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Cargo Details */}
              {currentStep === 4 && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Détails de la marchandise</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Type de marchandise *
                      </label>
                      <select
                        name="cargoType"
                        value={formData.cargoType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Sélectionnez le type</option>
                        <option value="general">Marchandise générale</option>
                        <option value="food">Produits alimentaires</option>
                        <option value="chemicals">Produits chimiques</option>
                        <option value="machinery">Machines et équipements</option>
                        <option value="textiles">Textiles</option>
                        <option value="vehicles">Véhicules</option>
                        <option value="dangerous">Matières dangereuses</option>
                        <option value="other">Autre</option>
                      </select>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Poids (kg) *
                        </label>
                        <input
                          type="number"
                          name="weight"
                          value={formData.weight}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="1000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Volume (m³)
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          name="volume"
                          value={formData.volume}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="5.5"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Valeur (FCFA)
                        </label>
                        <input
                          type="number"
                          name="value"
                          value={formData.value}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="1000000"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dimensions (L x l x h en cm)
                      </label>
                      <input
                        type="text"
                        name="dimensions"
                        value={formData.dimensions}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="ex: 100 x 50 x 30"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Additional Services */}
              {currentStep === 5 && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Services additionnels</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Urgence *
                      </label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Niveau d'urgence</option>
                        <option value="standard">Standard (7-14 jours)</option>
                        <option value="express">Express (3-5 jours)</option>
                        <option value="urgent">Urgent (24-48h)</option>
                        <option value="emergency">Urgence absolue</option>
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          name="insurance"
                          checked={formData.insurance}
                          onChange={handleInputChange}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="font-medium text-gray-700">Assurance marchandises</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        Services complémentaires
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {additionalServicesList.map((service) => (
                          <label key={service} className="flex items-center space-x-3">
                            <input
                              type="checkbox"
                              checked={formData.additionalServices.includes(service)}
                              onChange={() => handleCheckboxChange(service)}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-gray-700">{service}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Exigences spéciales
                      </label>
                      <textarea
                        name="specialRequirements"
                        value={formData.specialRequirements}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        placeholder="Décrivez toute exigence particulière..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Timeline */}
              {currentStep === 6 && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Dates & Délais</h2>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date d'expédition souhaitée
                        </label>
                        <input
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date limite de livraison
                        </label>
                        <input
                          type="date"
                          name="deadline"
                          value={formData.deadline}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-blue-50 rounded-2xl p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Résumé de votre demande</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p><strong>Entreprise:</strong> {formData.company}</p>
                          <p><strong>Contact:</strong> {formData.name}</p>
                          <p><strong>Service:</strong> {serviceTypes.find(s => s.id === formData.serviceType)?.name}</p>
                          <p><strong>Transport:</strong> {transportModes.find(t => t.id === formData.transportMode)?.name}</p>
                        </div>
                        <div>
                          <p><strong>Trajet:</strong> {formData.origin} → {formData.destination}</p>
                          <p><strong>Poids:</strong> {formData.weight} kg</p>
                          <p><strong>Urgence:</strong> {formData.urgency}</p>
                          <p><strong>Assurance:</strong> {formData.insurance ? 'Oui' : 'Non'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-12">
                <button
                  type="button"
                  onClick={prevStep}
                  className={`px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl transition-colors ${
                    currentStep === 1 
                      ? 'opacity-50 cursor-not-allowed' 
                      : 'hover:bg-gray-50'
                  }`}
                  disabled={currentStep === 1}
                >
                  Précédent
                </button>

                {currentStep < 6 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
                  >
                    Suivant
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all transform hover:scale-105 flex items-center"
                  >
                    <Calculator className="w-5 h-5 mr-2" />
                    Envoyer la demande
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Quote;