import React, { useState } from 'react';
import { 
  Globe, 
  Palette, 
  Package, 
  Search, 
  Mail, 
  MousePointer, 
  PenTool,
  ArrowRight,
  Users,
  Zap,
  Award,
  Clock,
  Shield,
  Smartphone,
  Monitor,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Building2,
  Lightbulb,
  Rocket
} from 'lucide-react';
import TestimonialSlider from '../components/TestimonialSlider';
import StatsCounter from '../components/StatsCounter';
import ServiceCard from '../components/ServiceCard';
import TechPartner from '../components/TechPartner';

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Modern, responsive websites that drive conversions and enhance your online presence.',
      features: ['Custom Design', 'Mobile Responsive', 'SEO Optimized']
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
      features: ['iOS & Android', 'Native & Cross-Platform', 'App Store Optimization'],
      popular: true
    },
    {
      icon: Palette,
      title: 'Logo Design',
      description: 'Distinctive brand identities that capture your essence and resonate with your audience.',
      features: ['Brand Strategy', 'Vector Graphics', 'Multiple Formats']
    },
    {
      icon: Monitor,
      title: 'UI/UX Design',
      description: 'User-centered design solutions that create intuitive and engaging digital experiences.',
      features: ['User Research', 'Wireframing', 'Prototyping']
    },
    {
      icon: Package,
      title: 'Packaging Design',
      description: 'Eye-catching packaging that stands out on shelves and tells your brand story.',
      features: ['Market Research', '3D Mockups', 'Print Ready']
    },
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Comprehensive SEO strategies to improve search rankings and increase organic traffic.',
      features: ['Keyword Research', 'Technical SEO', 'Link Building']
    },
    {
      icon: MousePointer,
      title: 'Google Ads',
      description: 'Strategic Google advertising campaigns that maximize your ROI.',
      features: ['Keyword Strategy', 'Ad Copy', 'Conversion Tracking']
    },
    {
      icon: PenTool,
      title: 'Graphics Design',
      description: 'Stunning visual content that communicates your message effectively.',
      features: ['Social Media Graphics', 'Print Design', 'Brand Materials']
    }
  ];

  const stats = [
    { number: '300+', label: 'Happy Clients' },
    { number: '500+', label: 'Projects Completed' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '2`2q+', label: 'Years Experience' }
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: 'Award-Winning Quality',
      description: 'Recognized for excellence in digital services and innovative solutions that drive business growth.'
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: 'We respect your deadlines and consistently deliver projects on time without compromising quality.'
    },
    {
      icon: Shield,
      title: '100% Satisfaction Guarantee',
      description: 'We stand behind our work with a satisfaction guarantee and unlimited revisions until you\'re happy.'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: 'Our team provides ongoing support and maintenance to ensure your digital assets perform optimally.'
    }
  ];

  const faqs = [
    {
      question: 'What services does Sri Radha Infotech Pvt Ltd. offer?',
      answer: 'We offer comprehensive digital solutions including website development, mobile app development, UI/UX design, graphic design, logo design, packaging design, SEO optimization, Google Ads, social media management, email marketing, and much more. We provide end-to-end digital services to help businesses grow online.'
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on scope and complexity. Website development typically takes 2-6 weeks, mobile app development takes 4-12 weeks, while logo design takes 1-2 weeks. We provide detailed timelines during consultation and keep you updated throughout the project.'
    },
    {
      question: 'Do you provide ongoing support after project completion?',
      answer: 'Yes, we offer comprehensive support packages including maintenance, updates, and technical assistance. Our team ensures your digital assets continue performing optimally with regular monitoring, updates, and 24/7 support availability.'
    },
    {
      question: 'Can you work with our existing brand guidelines?',
      answer: 'Absolutely! We can work within your existing brand framework or help develop new guidelines that align with your vision and business objectives. Our design team ensures consistency across all digital touchpoints.'
    },
    {
      question: 'What is your development process?',
      answer: 'Our process includes discovery & strategy, planning & design, development & creation, testing & optimization, and launch & support. We follow an agile methodology, keeping you involved at every stage with regular updates and feedback sessions.'
    },
    {
      question: 'Do you work with businesses of all sizes?',
      answer: 'Yes, we work with startups, small businesses, medium enterprises, and large corporations. We tailor our services to meet the specific needs and budgets of each client, ensuring scalable solutions that grow with your business.'
    },
    {
      question: 'What technologies do you use?',
      answer: 'We use modern, industry-standard technologies including React, Next.js, Node.js, React Native, Flutter, WordPress, Shopify, and various design tools like Figma, Adobe Creative Suite. We choose the best technology stack based on your project requirements.'
    },
    {
      question: 'How do I get started with a project?',
      answer: 'Getting started is easy! Simply contact us through our contact form, email, or phone. We\'ll schedule a free consultation to discuss your project requirements, goals, and timeline. After understanding your needs, we\'ll provide a detailed proposal and quote.'
    }
  ];

  const companyHighlights = [
    {
      icon: Building2,
      title: 'Established Expertise',
      description: 'With years of experience in the digital industry, we\'ve helped hundreds of businesses transform their online presence and achieve their digital goals.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Driven',
      description: 'We stay ahead of digital trends and leverage cutting-edge technologies to provide innovative solutions that give your business a competitive edge.'
    },
    {
      icon: Rocket,
      title: 'Growth Focused',
      description: 'Every solution we deliver is designed to drive measurable growth. We measure our success by the success and growth we help our clients achieve.'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/50 to-transparent"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMzAiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
                Grow Your Business with 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300"> Digital Excellence</span>
              </h1>
              <p className="text-xl lg:text-2xl text-primary-100 mb-10 leading-relaxed">
                From stunning websites to powerful marketing campaigns, we provide comprehensive digital solutions that drive growth and success for businesses across Canada and beyond.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-primary-900 hover:bg-primary-50 px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-xl shadow-primary-900/20">
                  <span>Get Started Today</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="border-2 border-white/40 hover:border-white/80 bg-white/5 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold transition-all hover:bg-white/10">
                  View Our Work
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Digital marketing team working"
                className="rounded-2xl shadow-2xl animate-bounce-subtle"
              />
              <div className="absolute -top-4 -left-4 bg-accent-500 text-white p-4 rounded-xl shadow-lg">
                <Zap className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-white to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StatsCounter stats={stats} />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-primary-900 mb-6">
              Our Digital Services
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
              We offer comprehensive digital solutions to help your business thrive in the modern marketplace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                popular={service.popular}
                onLearnMore={() => console.log(`Learn more about ${service.title}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-b from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-primary-900 mb-10">
                Why Choose Sri Radha Infotech Pvt Ltd.?
              </h2>
              <div className="space-y-8">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex space-x-5 group">
                    <div className="bg-gradient-to-br from-accent-500 to-accent-600 w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-accent-500/30 group-hover:scale-110 transition-transform">
                      <item.icon className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary-900 mb-2">{item.title}</h3>
                      <p className="text-secondary-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/3184435/pexels-photo-3184435.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Team collaboration"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Partner Section */}
      <TechPartner />

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-secondary-600">
              Don't just take our word for it - hear from our satisfied clients.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* Company Highlights Section */}
      <section className="py-24 bg-gradient-to-b from-white to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-primary-900 mb-6">
              About Sri Radha Infotech Pvt Ltd.
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
              We are a trusted digital solutions partner committed to helping businesses succeed in the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyHighlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-10 shadow-lg border border-secondary-200 hover:shadow-2xl hover:border-primary-300 transition-all duration-300 transform hover:-translate-y-3 text-center group"
              >
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 group-hover:from-accent-500 group-hover:to-accent-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg shadow-primary-500/30 transition-all group-hover:scale-110">
                  <highlight.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary-900 mb-4">
                  {highlight.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed text-base">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-secondary-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-primary-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-secondary-700 leading-relaxed mb-6">
                  At Sri Radha Infotech Pvt Ltd., our mission is to empower businesses with cutting-edge digital solutions that drive growth and success. We believe in building long-term partnerships with our clients, understanding their unique needs, and delivering solutions that exceed expectations.
                </p>
                <p className="text-secondary-700 leading-relaxed">
                  Located in Edmonton, Alberta, Canada, we serve clients across North America and beyond, helping them establish a strong digital presence and achieve their business objectives through innovative technology and creative solutions.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-primary-50 rounded-xl">
                  <div className="text-3xl font-bold text-primary-900 mb-2">500+</div>
                  <div className="text-secondary-600 text-sm">Projects Completed</div>
                </div>
                <div className="text-center p-6 bg-accent-50 rounded-xl">
                  <div className="text-3xl font-bold text-accent-600 mb-2">300+</div>
                  <div className="text-secondary-600 text-sm">Happy Clients</div>
                </div>
                <div className="text-center p-6 bg-primary-50 rounded-xl">
                  <div className="text-3xl font-bold text-primary-900 mb-2">98%</div>
                  <div className="text-secondary-600 text-sm">Client Satisfaction</div>
                </div>
                <div className="text-center p-6 bg-accent-50 rounded-xl">
                  <div className="text-3xl font-bold text-accent-600 mb-2">2+</div>
                  <div className="text-secondary-600 text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 p-5 rounded-2xl shadow-lg">
                <HelpCircle className="h-14 w-14 text-primary-700" />
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-primary-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-secondary-600 leading-relaxed">
              Got questions? We've got answers. Here are some common questions about our services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border-2 border-secondary-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-primary-300 transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gradient-to-r hover:from-primary-50 hover:to-transparent transition-all"
                >
                  <span className="font-bold text-lg text-primary-900 pr-4">
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    openFaq === index ? 'bg-primary-600 text-white' : 'bg-secondary-100 text-primary-600'
                  }`}>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 pt-2 border-t border-secondary-100">
                    <p className="text-secondary-700 leading-relaxed text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-secondary-600 mb-6 text-lg">
              Still have questions? We're here to help!
            </p>
            <button className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30 inline-flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMzAiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl lg:text-2xl text-primary-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Let's transform your digital presence and drive meaningful results together. Get in touch today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-900 hover:bg-primary-50 px-10 py-5 rounded-xl font-bold transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-2xl shadow-primary-900/30">
              <Mail className="h-5 w-5" />
              <span>Contact Us Today</span>
            </button>
            <button className="border-2 border-white/40 hover:border-white/80 bg-white/5 backdrop-blur-sm text-white px-10 py-5 rounded-xl font-bold transition-all hover:bg-white/10">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;