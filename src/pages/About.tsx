import React from 'react';
import { 
  Users, 
  Target, 
  Award, 
  TrendingUp, 
  Zap, 
  Heart,
  Globe,
  CheckCircle,
  Star,
  Calendar,
  MapPin
} from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We are committed to helping businesses achieve their digital transformation goals through innovative solutions.'
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Every decision we make is centered around delivering exceptional value and results for our clients.'
    },
    {
      icon: TrendingUp,
      title: 'Growth-Focused',
      description: 'We measure our success by the growth and success we help our clients achieve in their markets.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of quality and professionalism in everything we deliver.'
    }
  ];

  const milestones = [
    { year: '2025', event: 'Company Founded', description: 'Started with a vision to transform digital presence' },
    { year: '2025', event: '300+ Happy Clients', description: 'Reached our first major milestone of satisfied clients' },
    { year: '2025', event: '500+ Projects Completed', description: 'Successfully completed over 500 digital projects' },
    { year: '2025', event: '98% Client Satisfaction', description: 'Achieved exceptional client satisfaction rate' },
    { year: '2025', event: 'Industry Recognition', description: 'Received awards for excellence in digital services' },
    { year: '2025', event: '2+ Years Experience', description: 'Celebrating our growing expertise and success stories' }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                About 
                <span className="text-accent-400"> Sri Radha Infotech Pvt Ltd.</span>
              </h1>
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                We are a passionate team of digital experts dedicated to transforming businesses through innovative digital solutions and strategic growth initiatives.
              </p>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">2+</div>
                  <div className="text-primary-200 text-sm">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">300+</div>
                  <div className="text-primary-200 text-sm">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">500+</div>
                  <div className="text-primary-200 text-sm">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">98%</div>
                  <div className="text-primary-200 text-sm">Client Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Team collaboration"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-accent-500 text-white p-4 rounded-xl shadow-lg">
                <Users className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-secondary-700 leading-relaxed">
                <p>
                  Founded in 2025, Sri Radha Infotech Pvt Ltd. emerged from a simple yet powerful vision: to bridge the gap between traditional businesses and the digital world. Our founders recognized that many businesses were struggling to establish a meaningful online presence and leverage digital tools for growth.
                </p>
                <p>
                  What started as a small team of passionate digital enthusiasts has grown into a comprehensive digital services company. We've helped over 1000 businesses transform their digital presence, from startups taking their first steps online to established companies looking to modernize their approach.
                </p>
                <p>
                  Today, we're proud to be a trusted partner for businesses across Canada and beyond, offering everything from website development and branding to comprehensive digital marketing strategies that drive real results.
                </p>
              </div>
              <div className="mt-8 flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-accent-500" />
                  <span className="text-secondary-600">Edmonton, Alberta, Canada</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-accent-500" />
                  <span className="text-secondary-600">Established 2025</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Digital workspace"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-primary-900 text-white p-4 rounded-xl shadow-lg">
                <Globe className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our relationships with clients and partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-secondary-200 hover:shadow-xl hover:border-primary-200 transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="bg-primary-900 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-secondary-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}


      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-900 mb-6">
                Why Businesses Choose Us
              </h2>
              <div className="space-y-6">
                <div className="flex space-x-4">
                  <div className="bg-accent-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">Proven Track Record</h3>
                    <p className="text-secondary-600">Over 1000 successful projects delivered with measurable results and client satisfaction.</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="bg-accent-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">Award-Winning Quality</h3>
                    <p className="text-secondary-600">Recognized for excellence in digital services and innovative solutions that drive business growth.</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="bg-accent-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">Cutting-Edge Technology</h3>
                    <p className="text-secondary-600">We stay ahead of digital trends to provide innovative solutions using the latest technologies.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Success metrics"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;