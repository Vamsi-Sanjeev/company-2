import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: 'home' },
    { name: 'Projects', path: 'projects' },
    { name: 'Courses', path: 'courses' },
    { name: 'Internships', path: 'internships' },
    { name: 'About', path: 'about' },
    { name: 'Contact', path: 'contact' },
  ];

  const handleNavigation = (path: string) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`bg-white/95 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          <div
            className="flex items-center cursor-pointer hover:opacity-90 transition-opacity duration-200"
            onClick={() => handleNavigation('home')}
          >
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center shadow-sm">
                <span className="text-white font-poppins font-bold text-xl">D</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-poppins font-bold text-[#0F172A]">
                  Dekhnix
                </span>
                <span className="text-xl font-poppins font-bold text-[#2563EB] ml-1">
                  Technologies
                </span>
              </div>
              <span className="text-xl font-poppins font-bold text-[#2563EB] sm:hidden">
                Dekhnix
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`px-4 py-2 rounded-lg font-inter font-medium transition-all duration-200 relative group ${
                  currentPage === item.path
                    ? 'text-[#2563EB]'
                    : 'text-[#6B7280] hover:text-[#2563EB]'
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-[#2563EB] rounded-full transition-all duration-200 ${
                    currentPage === item.path ? 'w-6' : 'w-0 group-hover:w-6'
                  }`}
                />
              </button>
            ))}
            <button
              onClick={() => handleNavigation('contact')}
              className="ml-4 btn-primary"
            >
              Enquire Now
            </button>
          </div>

          <button
            className="lg:hidden text-[#6B7280] hover:text-[#2563EB] transition-colors duration-200 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg">
          <div className="container-custom py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`block w-full text-left px-4 py-3 rounded-xl font-inter font-medium transition-all duration-200 ${
                  currentPage === item.path
                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                    : 'text-[#6B7280] hover:bg-gray-50 hover:text-[#2563EB]'
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="pt-2">
              <button
                onClick={() => handleNavigation('contact')}
                className="w-full btn-primary"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
