import React, { useState } from 'react';
import { Globe, MapPin, Zap, Users, Network, ExternalLink } from 'lucide-react';

const TechPartner: React.FC = () => {
  const [hoveredMap, setHoveredMap] = useState<'india' | 'canada' | null>(null);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            <Network className="h-4 w-4 text-primary-600" />
            <span className="text-sm font-semibold text-primary-700">Tech Partnership</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-900 mb-4">
            Our Technology Partner
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Proudly partnered with RareUs, our trusted technology partner from India
          </p>
        </div>

        {/* Main Content - Maps with Partner Info */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* India - Tech Partner */}
            <div 
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredMap('india')}
              onMouseLeave={() => setHoveredMap(null)}
            >
              <div className={`h-full bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 overflow-hidden ${
                hoveredMap === 'india' 
                  ? 'border-primary-500 shadow-2xl shadow-primary-500/20 scale-[1.02]' 
                  : 'border-secondary-200'
              }`}>
                {/* Header */}
                <div className="p-6 border-b border-secondary-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                        hoveredMap === 'india' 
                          ? 'bg-primary-600 text-white shadow-lg' 
                          : 'bg-primary-50 text-primary-600'
                      }`}>
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary-900">India</h3>
                        <p className="text-sm text-secondary-500">Our Tech Partner</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Container */}
                <div className="relative h-64 bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37494223.23970892!2d68.176645!3d20.593684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  ></iframe>
                  
                  {/* Partner Info Overlay */}
                  <div className={`absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 border transition-all ${
                    hoveredMap === 'india' ? 'border-primary-300 shadow-lg' : 'border-secondary-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-primary-900 text-sm">RareUs</p>
                        <p className="text-xs text-secondary-500 mt-0.5">Greater Noida, India</p>
                      </div>
                      <a 
                        href="https://rareus.in/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-xs font-semibold transition-colors"
                      >
                        <span>Visit</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Animated Connection Line */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
              <div className="relative flex items-center">
                <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  hoveredMap === 'india' || hoveredMap === 'canada'
                    ? 'bg-accent-500 shadow-lg shadow-accent-500/50 animate-pulse'
                    : 'bg-primary-400'
                }`}></div>
                <div className={`w-24 h-1 mx-2 transition-all duration-500 ${
                  hoveredMap === 'india' || hoveredMap === 'canada'
                    ? 'bg-gradient-to-r from-accent-500 to-accent-400'
                    : 'bg-gradient-to-r from-primary-400 to-primary-300'
                }`}></div>
                <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  hoveredMap === 'india' || hoveredMap === 'canada'
                    ? 'bg-accent-500 shadow-lg shadow-accent-500/50 animate-pulse'
                    : 'bg-primary-400'
                }`}></div>
              </div>
            </div>

            {/* Canada - Headquarters */}
            <div 
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredMap('canada')}
              onMouseLeave={() => setHoveredMap(null)}
            >
              <div className={`h-full bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 overflow-hidden ${
                hoveredMap === 'canada' 
                  ? 'border-primary-500 shadow-2xl shadow-primary-500/20 scale-[1.02]' 
                  : 'border-secondary-200'
              }`}>
                {/* Header */}
                <div className="p-6 border-b border-secondary-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                        hoveredMap === 'canada' 
                          ? 'bg-primary-600 text-white shadow-lg' 
                          : 'bg-primary-50 text-primary-600'
                      }`}>
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary-900">Canada</h3>
                        <p className="text-sm text-secondary-500">Our Headquarters</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Container */}
                <div className="relative h-64 bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2800000!2d-106.346771!3d53.5461245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53a0224580deff23%3A0x411fa00c4af6155d!2sEdmonton%2C%20AB%2C%20Canada!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  ></iframe>
                  
                  {/* Company Info Overlay */}
                  <div className={`absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 border transition-all ${
                    hoveredMap === 'canada' ? 'border-primary-300 shadow-lg' : 'border-secondary-200'
                  }`}>
                    <div>
                      <p className="font-bold text-primary-900 text-sm">Sri Radha Infotech</p>
                      <p className="text-xs text-secondary-500 mt-0.5">Edmonton, Alberta, Canada</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Connection Line */}
          <div className="lg:hidden flex justify-center my-8">
            <div className="relative flex flex-col items-center">
              <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
                hoveredMap === 'india' || hoveredMap === 'canada'
                  ? 'bg-accent-500 shadow-lg shadow-accent-500/50 animate-pulse'
                  : 'bg-primary-400'
              }`}></div>
              <div className={`w-1 h-16 my-2 transition-all duration-500 ${
                hoveredMap === 'india' || hoveredMap === 'canada'
                  ? 'bg-gradient-to-b from-accent-500 to-accent-400'
                  : 'bg-gradient-to-b from-primary-400 to-primary-300'
              }`}></div>
              <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
                hoveredMap === 'india' || hoveredMap === 'canada'
                  ? 'bg-accent-500 shadow-lg shadow-accent-500/50 animate-pulse'
                  : 'bg-primary-400'
              }`}></div>
            </div>
          </div>
        </div>

        {/* Partnership Benefits - Simplified */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-secondary-200 hover:border-primary-300 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Globe className="h-6 w-6 text-primary-600" />
            </div>
            <h4 className="font-bold text-primary-900 mb-2">Global Expertise</h4>
            <p className="text-sm text-secondary-600">Combining Indian tech innovation with Canadian market insights</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-secondary-200 hover:border-primary-300 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-primary-600" />
            </div>
            <h4 className="font-bold text-primary-900 mb-2">Innovation First</h4>
            <p className="text-sm text-secondary-600">Cutting-edge solutions powered by RareUs technology</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-secondary-200 hover:border-primary-300 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-primary-600" />
            </div>
            <h4 className="font-bold text-primary-900 mb-2">24/7 Support</h4>
            <p className="text-sm text-secondary-600">Round-the-clock support across time zones</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechPartner;
