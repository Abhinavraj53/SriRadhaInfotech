import React, { useState } from 'react';
import { 
  Globe, 
  Palette, 
  Package, 
  Search, 
  Mail, 
  Target, 
  MousePointer, 
  PenTool,
  ArrowRight,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
  Smartphone,
  Monitor,
  Megaphone,
  Bot,
  Puzzle,
  Plug,
  Workflow,
  Cloud,
  Layers,
  Video,
  ShoppingCart,
  Wrench,
  Zap,
  MessageSquare,
  MapPin,
  FileText
} from 'lucide-react';

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const services = [
    // DEVELOPMENT
    {
      category: 'Development',
      icon: Globe,
      title: 'Website Development',
      shortDesc: 'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
      fullDesc: 'We create stunning, high-performance websites that not only look great but also deliver exceptional user experiences. Our development process focuses on responsive design, fast loading times, SEO optimization, and conversion-focused layouts.',
      features: ['Custom Design', 'Mobile Responsive', 'SEO Optimized', 'Fast Loading', 'CMS Integration', 'E-commerce Ready'],
      technologies: ['React', 'Next.js', 'WordPress', 'Shopify', 'Node.js', 'PHP'],
      timeline: '2-6 weeks'
    },
    {
      category: 'Development',
      icon: Smartphone,
      title: 'Mobile App Development',
      shortDesc: 'Native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
      fullDesc: 'We develop high-quality mobile applications for both iOS and Android platforms. Our apps are built with native and cross-platform technologies, ensuring optimal performance, user experience, and scalability.',
      features: ['Native & Cross-Platform', 'iOS & Android', 'App Store Optimization', 'Push Notifications', 'API Integration', 'Maintenance & Updates'],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Xcode', 'Android Studio'],
      timeline: '4-12 weeks'
    },
    {
      category: 'Development',
      icon: Bot,
      title: 'AI Agent Development',
      shortDesc: 'Intelligent AI agents and chatbots to automate customer service and business processes.',
      fullDesc: 'Build intelligent AI agents and chatbots that automate customer service, streamline business processes, and enhance user interactions. Our AI solutions leverage machine learning and natural language processing.',
      features: ['Natural Language Processing', 'Machine Learning', '24/7 Availability', 'Multi-language Support', 'Integration APIs', 'Analytics Dashboard'],
      technologies: ['OpenAI', 'TensorFlow', 'Dialogflow', 'Rasa', 'Python', 'Node.js'],
      timeline: '3-8 weeks'
    },
    {
      category: 'Development',
      icon: Puzzle,
      title: 'Browser Extensions',
      shortDesc: 'Custom browser extensions for Chrome, Firefox, and other browsers to enhance user productivity.',
      fullDesc: 'We develop custom browser extensions that enhance productivity and functionality. Our extensions work seamlessly across Chrome, Firefox, Edge, and Safari, providing users with powerful tools.',
      features: ['Cross-Browser Support', 'Chrome & Firefox', 'User-Friendly Interface', 'Secure & Fast', 'Auto-Updates', 'Analytics Integration'],
      technologies: ['JavaScript', 'Chrome APIs', 'WebExtensions API', 'HTML5', 'CSS3'],
      timeline: '2-4 weeks'
    },
    {
      category: 'Development',
      icon: Plug,
      title: 'API Integration',
      shortDesc: 'Seamless integration of third-party APIs and services to enhance your application functionality.',
      fullDesc: 'We integrate third-party APIs and services seamlessly into your applications. Our integration services ensure secure, reliable, and efficient connections between different systems and platforms.',
      features: ['REST & GraphQL APIs', 'Webhook Integration', 'Data Synchronization', 'Error Handling', 'Documentation', 'Testing & Monitoring'],
      technologies: ['REST APIs', 'GraphQL', 'Webhooks', 'OAuth', 'Node.js', 'Python'],
      timeline: '1-3 weeks'
    },
    {
      category: 'Development',
      icon: Workflow,
      title: 'Business Automation',
      shortDesc: 'Automate repetitive tasks and workflows to increase efficiency and reduce operational costs.',
      fullDesc: 'Automate your business processes and workflows to save time and reduce costs. We create custom automation solutions that streamline operations, improve efficiency, and eliminate manual errors.',
      features: ['Workflow Automation', 'Task Scheduling', 'Data Processing', 'Email Automation', 'Report Generation', 'System Integration'],
      technologies: ['Zapier', 'Make', 'Python', 'Node.js', 'RPA Tools', 'APIs'],
      timeline: '2-6 weeks'
    },
    {
      category: 'Development',
      icon: Cloud,
      title: 'SaaS Development',
      shortDesc: 'Complete Software-as-a-Service platforms with subscription management and scalable architecture.',
      fullDesc: 'Build scalable SaaS platforms with subscription management, user authentication, payment processing, and multi-tenancy. Our SaaS solutions are designed for growth and can handle thousands of users.',
      features: ['Subscription Management', 'User Authentication', 'Payment Processing', 'Multi-tenancy', 'Scalable Architecture', 'Admin Dashboard'],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS', 'Docker'],
      timeline: '8-16 weeks'
    },
    // DESIGN
    {
      category: 'Design',
      icon: PenTool,
      title: 'Graphic Design',
      shortDesc: 'Creative graphic design solutions for print and digital media to enhance your brand presence.',
      fullDesc: 'From social media graphics to marketing materials, we create visually compelling designs that capture attention and communicate your brand message effectively across all platforms.',
      features: ['Social Media Graphics', 'Print Design', 'Brand Materials', 'Infographics', 'Presentations', 'Digital Assets'],
      technologies: ['Adobe Creative Suite', 'Canva Pro', 'Figma'],
      timeline: '3-7 days'
    },
    {
      category: 'Design',
      icon: Monitor,
      title: 'UI/UX Design',
      shortDesc: 'User-centered design solutions that create intuitive and engaging digital experiences.',
      fullDesc: 'We create user-centered designs that prioritize usability and user experience. Our UI/UX design process includes user research, wireframing, prototyping, and testing to ensure optimal user satisfaction.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems', 'Responsive Design'],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle'],
      timeline: '2-4 weeks'
    },
    {
      category: 'Design',
      icon: Package,
      title: 'Packaging Design',
      shortDesc: 'Eye-catching packaging designs that make your products stand out on shelves and online.',
      fullDesc: 'We design packaging that not only protects your product but also serves as a powerful marketing tool. Our designs consider shelf appeal, brand consistency, and consumer psychology to maximize impact.',
      features: ['Market Research', '3D Mockups', 'Print Ready', 'Material Guidance', 'Structural Design', 'Brand Integration'],
      technologies: ['Adobe Creative Suite', '3D Modeling', 'Print Production'],
      timeline: '2-4 weeks'
    },
    {
      category: 'Design',
      icon: Layers,
      title: 'Brand Identity',
      shortDesc: 'Complete brand identity packages including logos, guidelines, and brand assets.',
      fullDesc: 'We create comprehensive brand identity packages that establish a strong visual presence. Our brand identity services include logo design, color palettes, typography, brand guidelines, and all necessary brand assets.',
      features: ['Logo Design', 'Color Palette', 'Typography', 'Brand Guidelines', 'Asset Library', 'Style Guide'],
      technologies: ['Adobe Illustrator', 'Figma', 'Photoshop', 'InDesign'],
      timeline: '3-6 weeks'
    },
    {
      category: 'Design',
      icon: Palette,
      title: 'Logo Design',
      shortDesc: 'Professional logo design that captures your brand essence and creates lasting impressions.',
      fullDesc: 'Our logo design service creates memorable brand identities that communicate your values and connect with your target audience. We provide comprehensive brand packages including logo variations, color palettes, and brand guidelines.',
      features: ['Brand Strategy', 'Vector Graphics', 'Multiple Formats', 'Color Variations', 'Brand Guidelines', 'Unlimited Revisions'],
      technologies: ['Adobe Illustrator', 'Figma', 'Photoshop', 'InDesign'],
      timeline: '1-2 weeks'
    },
    {
      category: 'Design',
      icon: Video,
      title: 'Motion Graphics',
      shortDesc: 'Dynamic motion graphics and animations for videos, presentations, and digital content.',
      fullDesc: 'Create engaging motion graphics and animations that bring your brand to life. Our motion graphics services include video animations, explainer videos, social media animations, and presentation graphics.',
      features: ['Video Animations', 'Explainer Videos', 'Social Media Animations', 'Presentation Graphics', '2D & 3D Animation', 'Sound Design'],
      technologies: ['After Effects', 'Premiere Pro', 'Cinema 4D', 'Blender'],
      timeline: '2-4 weeks'
    },
    // MARKETING
    {
      category: 'Marketing',
      icon: Search,
      title: 'SEO Optimization',
      shortDesc: 'Comprehensive SEO strategies to improve search rankings and increase organic traffic.',
      fullDesc: 'Our comprehensive SEO services help your website rank higher in search results, driving more qualified traffic to your business. We use white-hat techniques and data-driven strategies for sustainable growth.',
      features: ['Keyword Research', 'Technical SEO', 'Link Building', 'Content Optimization', 'Local SEO', 'Analytics & Reporting'],
      technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs'],
      timeline: '3-6 months'
    },
    {
      category: 'Marketing',
      icon: MousePointer,
      title: 'Google Ads',
      shortDesc: 'Professional Google Ads management to maximize ROI and drive targeted traffic.',
      fullDesc: 'Drive immediate traffic and leads with expertly managed Google Ads campaigns. We optimize for maximum ROI through strategic keyword selection, compelling ad copy, and continuous performance monitoring.',
      features: ['Keyword Strategy', 'Ad Copy', 'Conversion Tracking', 'Landing Page Optimization', 'Bid Management', 'Performance Reports'],
      technologies: ['Google Ads', 'Google Analytics', 'Google Tag Manager'],
      timeline: '1 week setup'
    },
    {
      category: 'Marketing',
      icon: Megaphone,
      title: 'Social Media Management',
      shortDesc: 'Complete social media management including content creation and community engagement.',
      fullDesc: 'Manage your social media presence effectively with our comprehensive management services. We create engaging content, manage your accounts, engage with your audience, and track performance across all platforms.',
      features: ['Content Creation', 'Post Scheduling', 'Community Management', 'Analytics & Reporting', 'Crisis Management', 'Influencer Outreach'],
      technologies: ['Hootsuite', 'Buffer', 'Canva', 'Adobe Creative Suite'],
      timeline: '1 week setup'
    },
    {
      category: 'Marketing',
      icon: Mail,
      title: 'Email Marketing',
      shortDesc: 'Targeted email campaigns that nurture leads and drive conversions for your business.',
      fullDesc: 'Build stronger relationships with your customers through strategic email marketing campaigns. We create engaging content, design beautiful templates, and optimize for maximum open rates and conversions.',
      features: ['Campaign Design', 'Automation', 'Analytics', 'A/B Testing', 'List Management', 'Personalization'],
      technologies: ['Mailchimp', 'Constant Contact', 'SendGrid', 'HubSpot'],
      timeline: '1-2 weeks setup'
    },
    {
      category: 'Marketing',
      icon: TrendingUp,
      title: 'Lead Generation',
      shortDesc: 'Strategic lead generation campaigns to attract and convert qualified prospects.',
      fullDesc: 'Generate high-quality leads for your business with our strategic lead generation services. We use multiple channels and tactics to attract, capture, and nurture leads until they are ready to convert.',
      features: ['Multi-Channel Strategy', 'Landing Pages', 'Lead Magnets', 'Email Nurturing', 'CRM Integration', 'Conversion Tracking'],
      technologies: ['HubSpot', 'Salesforce', 'Google Ads', 'Facebook Ads'],
      timeline: '2-4 weeks'
    },
    {
      category: 'Marketing',
      icon: MapPin,
      title: 'Geo-Targeting',
      shortDesc: 'Location-based marketing campaigns to reach customers in specific geographic areas.',
      fullDesc: 'Target customers in specific geographic locations with our geo-targeting marketing services. We create location-based campaigns that reach the right audience in the right place at the right time.',
      features: ['Location-Based Ads', 'Local SEO', 'Geofencing', 'Location Analytics', 'Multi-Location Management', 'Local Content'],
      technologies: ['Google Ads', 'Facebook Ads', 'Google My Business', 'Local SEO Tools'],
      timeline: '1-2 weeks'
    },
    {
      category: 'Marketing',
      icon: FileText,
      title: 'Content Strategy',
      shortDesc: 'Strategic content planning and creation to engage your audience and build brand authority.',
      fullDesc: 'Develop a comprehensive content strategy that engages your audience and builds brand authority. We create content plans, produce high-quality content, and distribute it across the right channels for maximum impact.',
      features: ['Content Planning', 'Content Creation', 'SEO Optimization', 'Content Calendar', 'Performance Analysis', 'Content Distribution'],
      technologies: ['WordPress', 'CMS Platforms', 'SEO Tools', 'Analytics'],
      timeline: '2-4 weeks'
    },
    {
      category: 'Marketing',
      icon: Target,
      title: 'Meta Ads',
      shortDesc: 'Facebook and Instagram advertising campaigns to reach your target audience effectively.',
      fullDesc: 'Leverage the power of Facebook and Instagram advertising to reach your target audience with precision. Our Meta ads specialists create compelling campaigns that drive engagement, leads, and sales.',
      features: ['Audience Targeting', 'Creative Design', 'Performance Tracking', 'A/B Testing', 'Retargeting', 'ROI Optimization'],
      technologies: ['Meta Business Manager', 'Facebook Ads', 'Instagram Ads'],
      timeline: '1 week setup'
    },
    // TECHNOLOGY
    {
      category: 'Technology',
      icon: Zap,
      title: 'AR/VR Solutions',
      shortDesc: 'Immersive augmented and virtual reality experiences for training, marketing, and entertainment.',
      fullDesc: 'Create immersive AR/VR experiences that engage users and provide unique value. Our AR/VR solutions are used for training, marketing, product visualization, and entertainment applications.',
      features: ['3D Modeling', 'Interactive Experiences', 'Multi-Platform Support', 'Real-time Rendering', 'User Testing', 'Performance Optimization'],
      technologies: ['Unity', 'Unreal Engine', 'ARCore', 'ARKit', 'WebXR'],
      timeline: '6-12 weeks'
    },
    {
      category: 'Technology',
      icon: MessageSquare,
      title: 'Chatbot Development',
      shortDesc: 'Intelligent chatbots for customer support, lead generation, and automated interactions.',
      fullDesc: 'Develop intelligent chatbots that handle customer inquiries, generate leads, and automate business processes. Our chatbots use AI and natural language processing to provide human-like interactions.',
      features: ['AI-Powered', 'Multi-Channel', 'Natural Language Processing', 'Integration APIs', 'Analytics Dashboard', 'Custom Training'],
      technologies: ['Dialogflow', 'Rasa', 'OpenAI', 'Microsoft Bot Framework', 'Python'],
      timeline: '3-6 weeks'
    },
    {
      category: 'Technology',
      icon: ShoppingCart,
      title: 'E-commerce Solutions',
      shortDesc: 'Complete e-commerce platforms with payment processing, inventory management, and analytics.',
      fullDesc: 'Build comprehensive e-commerce platforms with all the features you need to sell online. Our e-commerce solutions include product management, shopping cart, payment processing, order management, and analytics.',
      features: ['Product Management', 'Shopping Cart', 'Payment Gateway', 'Order Management', 'Inventory Tracking', 'Analytics Dashboard'],
      technologies: ['Shopify', 'WooCommerce', 'Magento', 'React', 'Node.js'],
      timeline: '4-10 weeks'
    },
    {
      category: 'Technology',
      icon: Wrench,
      title: 'Website Maintenance',
      shortDesc: 'Ongoing website maintenance, updates, and technical support to keep your site running smoothly.',
      fullDesc: 'Keep your website running smoothly with our comprehensive maintenance services. We handle updates, backups, security monitoring, performance optimization, and technical support to ensure your site is always up-to-date and secure.',
      features: ['Regular Updates', 'Security Monitoring', 'Backup & Recovery', 'Performance Optimization', 'Technical Support', 'Content Updates'],
      technologies: ['WordPress', 'CMS Platforms', 'Server Management', 'Monitoring Tools'],
      timeline: 'Ongoing'
    },
    {
      category: 'Technology',
      icon: Workflow,
      title: 'Automation',
      shortDesc: 'Automate business processes and workflows to increase efficiency and reduce costs.',
      fullDesc: 'Automate your business processes with our comprehensive automation services. We identify repetitive tasks, create automated workflows, and integrate systems to streamline operations and reduce manual work.',
      features: ['Process Automation', 'Workflow Design', 'System Integration', 'Task Scheduling', 'Error Handling', 'Monitoring & Alerts'],
      technologies: ['Zapier', 'Make', 'Python', 'Node.js', 'RPA Tools'],
      timeline: '2-6 weeks'
    }
  ];

  const categories = ['All', 'Development', 'Design', 'Marketing', 'Technology'];
  
  const filteredServices = selectedCategory === 'All' 
    ? services 
    : services.filter(service => service.category === selectedCategory);


  const process = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'We start by understanding your business goals, target audience, and project requirements through detailed consultation.'
    },
    {
      step: '02',
      title: 'Planning & Design',
      description: 'Our team creates detailed project plans, wireframes, and designs that align with your vision and objectives.'
    },
    {
      step: '03',
      title: 'Development & Creation',
      description: 'We bring your project to life using the latest technologies and best practices, keeping you updated throughout.'
    },
    {
      step: '04',
      title: 'Testing & Optimization',
      description: 'Rigorous testing ensures everything works perfectly before launch, with optimization for performance and user experience.'
    },
    {
      step: '05',
      title: 'Launch & Support',
      description: 'We handle the launch process and provide ongoing support to ensure your continued success.'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-slide-up">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Our Digital 
              <span className="text-accent-400"> Services</span>
            </h1>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Comprehensive digital solutions designed to accelerate your business growth and establish a powerful online presence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
                <span>View All Services</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-lg font-semibold transition-all hover:bg-white/10">
                Get Custom Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto mb-8">
              Comprehensive digital solutions to transform your business and accelerate growth in the digital landscape.
            </p>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveService(0);
                  }}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-primary-900 text-white shadow-lg'
                      : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Service Cards */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredServices.map((service, index) => {
                const globalIndex = services.indexOf(service);
                return (
                <div 
                  key={index}
                  className={`group cursor-pointer bg-white rounded-xl p-6 shadow-sm border-2 transition-all duration-300 transform hover:-translate-y-2 ${
                    activeService === globalIndex 
                      ? 'border-primary-500 shadow-xl' 
                      : 'border-secondary-200 hover:border-primary-200 hover:shadow-xl'
                  }`}
                  onClick={() => setActiveService(globalIndex)}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${
                    activeService === globalIndex 
                      ? 'bg-primary-900' 
                      : 'bg-primary-900 group-hover:bg-accent-500'
                  }`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-secondary-600 text-sm leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                  <div className="flex items-center justify-end">
                    <ArrowRight className={`h-4 w-4 transition-colors ${
                      activeService === globalIndex ? 'text-primary-900' : 'text-secondary-400'
                    }`} />
                  </div>
                </div>
              );
              })}
            </div>

            {/* Service Details */}
            <div className="bg-secondary-50 rounded-xl p-8 sticky top-24 h-fit">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-900 w-12 h-12 rounded-lg flex items-center justify-center">
                  {React.createElement(services[activeService].icon, { className: "h-6 w-6 text-white" })}
                </div>
                <h3 className="text-2xl font-bold text-primary-900">
                  {services[activeService].title}
                </h3>
              </div>
              
              <p className="text-secondary-700 mb-6 leading-relaxed">
                {services[activeService].fullDesc}
              </p>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-primary-900 mb-3">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {services[activeService].features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-accent-500 flex-shrink-0" />
                        <span className="text-sm text-secondary-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="h-4 w-4 text-accent-500" />
                      <span className="font-semibold text-primary-900 text-sm">Timeline</span>
                    </div>
                    <p className="text-secondary-600 text-sm">{services[activeService].timeline}</p>
                </div>

                <button className="w-full bg-primary-900 hover:bg-primary-800 text-white py-3 rounded-lg font-semibold transition-colors">
                  Get Quote for {services[activeService].title}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery every time.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-primary-200 transform -translate-y-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {process.map((step, index) => (
                <div key={index} className="relative text-center">
                  <div className="bg-primary-900 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 relative z-10">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-primary-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-secondary-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Let's discuss your project requirements and create a customized solution that drives results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Schedule Consultation</span>
            </button>
            <button className="border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-lg font-semibold transition-all hover:bg-white/10">
              Get Custom Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;