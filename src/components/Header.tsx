import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Truck, Anchor, Plane, HeadphonesIcon } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/services') {
      return location.pathname.startsWith('/services');
    }
    return location.pathname === path;
  };

  const services = [
    { name: 'Transit Douanier', path: '/services/transit-douanier', icon: Truck },
    { name: 'Import-Export', path: '/services/import-export', icon: Anchor },
    { name: 'Logistique Transport', path: '/services/logistique-transport', icon: Plane },
    { name: 'Conseil & Assistance', path: '/services/conseil-assistance', icon: HeadphonesIcon },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
              <Truck className="w-7 h-7 text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-green-700 bg-clip-text text-transparent">
                ELITRANS-CI
              </h1>
              <p className="text-xs text-gray-600 -mt-1">Transit & Logistique</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className={`font-medium transition-colors hover:text-blue-700 ${
              isActive('/') ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-gray-700'
            }`}>
              Accueil
            </Link>
            <Link to="/a-propos" className={`font-medium transition-colors hover:text-blue-700 ${
              isActive('/a-propos') ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-gray-700'
            }`}>
              À propos
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative"
                 onMouseEnter={() => setServicesOpen(true)}
                 onMouseLeave={() => setServicesOpen(false)}>
              <button className={`font-medium transition-colors hover:text-blue-700 flex items-center space-x-1 ${
                isActive('/services') ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-gray-700'
              }`}>
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                  <Link to="/services" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Tous nos services
                  </Link>
                  <div className="border-t border-gray-100 my-1"></div>
                  {services.map((service) => {
                    const IconComponent = service.icon;
                    return (
                      <Link key={service.path} to={service.path} 
                            className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                        <IconComponent className="w-4 h-4 mr-3" />
                        {service.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link to="/actualites" className={`font-medium transition-colors hover:text-blue-700 ${
              isActive('/actualites') ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-gray-700'
            }`}>
              Actualités
            </Link>
            <Link to="/recrutement" className={`font-medium transition-colors hover:text-blue-700 ${
              isActive('/recrutement') ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-gray-700'
            }`}>
              Recrutement
            </Link>
            <Link to="/contact" className={`font-medium transition-colors hover:text-blue-700 ${
              isActive('/contact') ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-gray-700'
            }`}>
              Contact
            </Link>
            <Link to="/devis" 
                  className="bg-gradient-to-r from-blue-700 to-blue-900 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Demander un devis
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-blue-700">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 py-4">
            <div className="space-y-4">
              <Link to="/" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>
                Accueil
              </Link>
              <Link to="/a-propos" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>
                À propos
              </Link>
              <Link to="/services" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>
                Services
              </Link>
              <Link to="/actualites" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>
                Actualités
              </Link>
              <Link to="/recrutement" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>
                Recrutement
              </Link>
              <Link to="/contact" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
              <Link to="/devis" 
                    className="block bg-blue-700 text-white px-4 py-2 rounded-lg font-medium w-fit"
                    onClick={() => setIsOpen(false)}>
                Demander un devis
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;