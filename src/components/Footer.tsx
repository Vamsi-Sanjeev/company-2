import { Mail, Phone, MapPin, Linkedin, Instagram, Youtube, Cpu, Wifi, Brain, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { name: 'Home', path: 'home' },
    { name: 'Projects', path: 'projects' },
    { name: 'Courses', path: 'courses' },
    { name: 'Internships', path: 'internships' },
    { name: 'About', path: 'about' },
    { name: 'Contact', path: 'contact' },
  ];

  const services = [
    { icon: Cpu, name: 'Embedded Systems' },
    { icon: Wifi, name: 'IoT Solutions' },
    { icon: Brain, name: 'AI/ML' },
    { icon: Globe, name: 'Web Development' },
  ];

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ];

  return (
    <footer className="bg-[#0F172A] text-gray-300">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-11 h-11 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-poppins font-bold text-xl">D</span>
              </div>
              <span className="text-xl font-poppins font-bold text-white">
                Dekhnix
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed font-inter max-w-xs">
              Empowering engineering students with industry-ready projects, courses, and internships.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 hover:bg-[#2563EB] rounded-lg flex items-center justify-center transition-all duration-200"
                >
                  <social.icon size={18} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-poppins font-semibold mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => onNavigate(item.path)}
                    className="text-sm text-gray-400 hover:text-[#2563EB] transition-colors duration-200 font-inter"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-poppins font-semibold mb-6 text-lg">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="flex items-center gap-2">
                  <service.icon size={16} className="text-[#8B5CF6]" />
                  <span className="text-sm text-gray-400 font-inter">{service.name}</span>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => onNavigate('internships')}
                  className="text-sm text-gray-400 hover:text-[#2563EB] transition-colors duration-200 font-inter"
                >
                  Internships
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-poppins font-semibold mb-6 text-lg">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 font-inter mb-1">Email</p>
                  <a
                    href="mailto:info@dekhnix.com"
                    className="text-sm text-gray-300 hover:text-[#2563EB] transition-colors duration-200 font-inter"
                  >
                    info@dekhnix.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 font-inter mb-1">Phone</p>
                  <a
                    href="tel:+919876543210"
                    className="text-sm text-gray-300 hover:text-[#2563EB] transition-colors duration-200 font-inter"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 font-inter mb-1">Location</p>
                  <p className="text-sm text-gray-300 font-inter">Bangalore, India</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 py-6">
          <p className="text-center text-sm text-gray-500 font-inter">
            © {new Date().getFullYear()} Dekhnix Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
