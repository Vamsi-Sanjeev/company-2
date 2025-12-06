import { Cpu, Wifi, Brain, Globe, Award, Users, Target, ArrowRight, TrendingUp, BookOpen, Zap, CheckCircle, Code, Lightbulb, Rocket, Star } from 'lucide-react';
import { useState } from 'react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [selectedDomain, setSelectedDomain] = useState('all');

  const services = [
    { icon: Cpu, name: 'Embedded Systems', description: 'Master microcontrollers and real-time systems' },
    { icon: Wifi, name: 'IoT Solutions', description: 'Build connected smart devices and applications' },
    { icon: Brain, name: 'AI/ML Projects', description: 'Develop intelligent systems with machine learning' },
    { icon: Globe, name: 'Web Development', description: 'Create modern responsive web applications' },
    { icon: Rocket, name: 'Robotics', description: 'Develop autonomous systems and robotics applications' },
    { icon: Code, name: 'Cloud & DevOps', description: 'Build scalable cloud-native applications' },
  ];

  const domains = [
    { id: 'all', name: 'All', icon: Zap },
    { id: 'embedded', name: 'Embedded', icon: Cpu },
    { id: 'iot', name: 'IoT', icon: Wifi },
    { id: 'ai', name: 'AI/ML', icon: Brain },
    { id: 'web', name: 'Web', icon: Globe },
    { id: 'cloud', name: 'Cloud', icon: Code },
    { id: 'robotics', name: 'Robotics', icon: Rocket },
    { id: 'vlsi', name: 'VLSI', icon: Lightbulb },
  ];

  const whyChooseFeatures = [
    { icon: Code, title: 'Real-time Projects', description: 'Industry-standard projects that match real-world scenarios' },
    { icon: BookOpen, title: 'Source Code + Explanation', description: 'Complete code with detailed documentation and walkthrough' },
    { icon: Users, title: 'Review Support', description: 'Expert code review and optimization guidance' },
    { icon: Award, title: 'One-to-One Guidance', description: 'Personalized mentorship from experienced professionals' },
  ];

  const processSteps = [
    { number: '01', icon: Target, title: 'Choose Domain', description: 'Select from our wide range of technology domains' },
    { number: '02', icon: Lightbulb, title: 'Discuss Requirements', description: 'Work with our team to define project specifications' },
    { number: '03', icon: Code, title: 'Development & Explanation', description: 'Build your project with detailed code walkthroughs' },
    { number: '04', icon: CheckCircle, title: 'Final Delivery & Support', description: 'Get complete project delivery with ongoing support' },
  ];

  const testimonials = [
    { name: 'Raj Kumar', college: 'IIT Delhi', feedback: 'Dekhnix helped me complete my embedded systems project. The guidance was exceptional and the code quality was outstanding.', rating: 5 },
    { name: 'Priya Sharma', college: 'NIT Bangalore', feedback: 'The AI/ML projects provided by Dekhnix gave me hands-on experience and helped me secure an internship at a leading tech company.', rating: 5 },
    { name: 'Arjun Verma', college: 'IIT Bombay', feedback: 'Outstanding support and mentorship throughout the project development. Highly recommended for anyone looking for quality academic projects.', rating: 5 },
  ];

  const stats = [
    { number: '500+', label: 'Projects Delivered', icon: BookOpen },
    { number: '3000+', label: 'Students Guided', icon: Users },
    { number: '10+', label: 'Years Experience', icon: Award },
  ];

  return (
    <div>
      <section className="relative section-gradient overflow-hidden pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-[#2563EB]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#8B5CF6]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h1 className="font-poppins text-5xl md:text-6xl font-bold text-[#0F172A] mb-6 leading-tight">
                End-to-End Academic Projects & Training for Engineering Students
              </h1>
              <p className="text-lg md:text-xl text-[#6B7280] mb-8 leading-relaxed font-inter max-w-xl">
                Build industry-ready skills with our comprehensive projects, courses, and internship programs. Learn from experts and launch your engineering career.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={() => onNavigate('projects')}
                  className="btn-primary"
                >
                  View Projects
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="btn-secondary"
                >
                  Contact Now
                </button>
              </div>
            </div>

            <div className="relative h-96 hidden lg:flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-2xl opacity-10 blur-3xl"></div>
              <div className="relative w-full h-full flex items-center justify-center rounded-2xl border border-[#2563EB]/20 bg-white/50 backdrop-blur-sm overflow-hidden"
                style={{
                  animation: 'float 6s ease-in-out infinite'
                }}>
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Rocket className="text-white" size={48} />
                  </div>
                  <p className="font-poppins font-semibold text-[#0F172A]">Tech Innovation</p>
                </div>
              </div>
              <style>{`
                @keyframes float {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-20px); }
                }
              `}</style>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center card-hover"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center">
                    <stat.icon className="text-white" size={28} />
                  </div>
                </div>
                <div className="font-poppins text-4xl font-bold text-[#0F172A]">{stat.number}</div>
                <div className="text-[#6B7280] font-medium mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Our Services
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto font-inter">
              Comprehensive solutions across multiple technology domains
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl shadow-sm border border-gray-100 p-8 card-hover text-center hover:border-[#2563EB]/30 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center mb-5 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="font-poppins text-xl font-semibold text-[#0F172A] mb-3">{service.name}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed font-inter">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F9FAFB]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Domains We Cover
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto font-inter">
              Explore our extensive range of technology domains and specializations
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {domains.map((domain) => (
              <button
                key={domain.id}
                onClick={() => setSelectedDomain(domain.id)}
                className={`px-5 py-2.5 rounded-full font-inter font-medium transition-all duration-200 flex items-center gap-2 ${
                  selectedDomain === domain.id
                    ? 'bg-[#2563EB] text-white shadow-md'
                    : 'bg-white text-[#6B7280] border border-gray-200 hover:border-[#2563EB]'
                }`}
              >
                <domain.icon size={18} />
                {domain.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {domains
              .filter(d => selectedDomain === 'all' || d.id === selectedDomain)
              .slice(1)
              .map((domain) => (
                <div
                  key={domain.id}
                  className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 card-hover text-center"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <domain.icon className="text-white" size={28} />
                  </div>
                  <h3 className="font-poppins font-semibold text-[#0F172A]">{domain.name}</h3>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Why Choose Dekhnix
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto font-inter">
              The complete platform for engineering excellence
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-[#6B7280] leading-relaxed font-inter mb-6">
                We provide comprehensive academic solutions that bridge the gap between theoretical learning and industry requirements. Our expert team ensures you gain practical experience through real-world projects, detailed code explanations, and personalized guidance.
              </p>
              <p className="text-lg text-[#6B7280] leading-relaxed font-inter">
                Join thousands of engineering students who have successfully launched their careers with Dekhnix Technologies.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {whyChooseFeatures.map((feature, index) => (
                <div key={index} className="bg-gradient-to-br from-[#EFF6FF] to-[#FAF5FF] rounded-xl p-6 border border-[#2563EB]/10">
                  <div className="w-12 h-12 bg-white border border-[#2563EB]/20 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="text-[#2563EB]" size={24} />
                  </div>
                  <h3 className="font-poppins font-semibold text-[#0F172A] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#6B7280] font-inter">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F9FAFB]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              How It Works
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto font-inter">
              Our simple four-step process to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 h-full card-hover">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="text-white" size={24} />
                  </div>
                  <h3 className="font-poppins text-2xl font-bold text-[#2563EB] mb-3">{step.number}</h3>
                  <h4 className="font-poppins font-semibold text-[#0F172A] mb-2">{step.title}</h4>
                  <p className="text-[#6B7280] text-sm font-inter">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              Student Success Stories
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto font-inter">
              Hear from students who have achieved their goals with Dekhnix
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] rounded-full flex items-center justify-center">
                    <Users className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-poppins font-semibold text-[#0F172A]">{testimonial.name}</h3>
                    <p className="text-sm text-[#6B7280] font-inter">{testimonial.college}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <Star key={i} size={16} className="fill-[#2563EB] text-[#2563EB]" />
                  ))}
                </div>
                <p className="text-[#6B7280] font-inter italic">{testimonial.feedback}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-[#8B5CF6] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Zap className="absolute top-8 right-12 text-white" size={40} />
          <TrendingUp className="absolute bottom-8 left-12 text-white" size={40} />
        </div>

        <div className="container-custom text-center relative z-10">
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mb-6">
            Need Help With Your Academic Project or Internship?
          </h2>
          <p className="text-lg text-blue-100 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
            Get in touch with our expert team today and start building your dream career with industry-ready projects
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white text-[#2563EB] px-8 py-3 rounded-xl font-poppins font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg inline-flex items-center gap-2"
          >
            Talk to Us
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
