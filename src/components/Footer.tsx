import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Phone, Mail, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">ELITRANS-CI</h3>
                <p className="text-sm text-blue-100">Transit & Logistique</p>
              </div>
            </div>
            <p className="text-blue-100 leading-relaxed">
              Votre partenaire de confiance pour le transit, l'import-export et la logistique mondiale depuis 2011.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Nos Services</h4>
            <div className="space-y-2">
              <Link to="/services/transit-douanier" className="block text-blue-100 hover:text-white transition-colors">
                Transit Douanier
              </Link>
              <Link to="/services/import-export" className="block text-blue-100 hover:text-white transition-colors">
                Import-Export
              </Link>
              <Link to="/services/logistique-transport" className="block text-blue-100 hover:text-white transition-colors">
                Logistique Transport
              </Link>
              <Link to="/services/conseil-assistance" className="block text-blue-100 hover:text-white transition-colors">
                Conseil & Assistance
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Liens Rapides</h4>
            <div className="space-y-2">
              <Link to="/a-propos" className="block text-blue-100 hover:text-white transition-colors">
                À propos
              </Link>
              <Link to="/actualites" className="block text-blue-100 hover:text-white transition-colors">
                Actualités
              </Link>
              <Link to="/recrutement" className="block text-blue-100 hover:text-white transition-colors">
                Recrutement
              </Link>
              <Link to="/contact" className="block text-blue-100 hover:text-white transition-colors">
                Contact
              </Link>
              <Link to="/devis" className="block text-blue-100 hover:text-white transition-colors">
                Demander un devis
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-200" />
                <span className="text-blue-100">+225 27 20 25 30 40</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-200" />
                <span className="text-blue-100">contact@elitrans-ci.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-200 mt-1" />
                <span className="text-blue-100">
                  Zone Industrielle de Vridi<br />
                  Abidjan, Côte d'Ivoire
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-blue-100 text-sm">
              © 2025 ELITRANS-CI. Tous droits réservés.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/mentions-legales" className="text-blue-100 hover:text-white transition-colors">
                Mentions légales
              </Link>
              <Link to="/politique-confidentialite" className="text-blue-100 hover:text-white transition-colors">
                Politique de confidentialité
              </Link>
              <Link to="/faq" className="text-blue-100 hover:text-white transition-colors">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;