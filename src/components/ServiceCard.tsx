import React from 'react';
import { DivideIcon as LucideIcon, ArrowRight, CheckCircle } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  price?: string;
  popular?: boolean;
  onLearnMore?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon: Icon,
  title,
  description,
  features,
  price,
  popular = false,
  onLearnMore
}) => {
  return (
    <div className={`relative group bg-white rounded-2xl p-8 shadow-lg border transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${
      popular 
        ? 'border-accent-300 shadow-accent-500/20 ring-2 ring-accent-500/20' 
        : 'border-secondary-200 hover:border-primary-300 hover:shadow-primary-500/10'
    }`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <span className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-5 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-accent-500/30">
            Most Popular
          </span>
        </div>
      )}
      
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
        popular 
          ? 'bg-gradient-to-br from-accent-500 to-accent-600 shadow-lg shadow-accent-500/30' 
          : 'bg-gradient-to-br from-primary-600 to-primary-700 group-hover:from-accent-500 group-hover:to-accent-600 shadow-md'
      }`}>
        <Icon className="h-7 w-7 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold text-primary-900 mb-3">
        {title}
      </h3>
      
      <p className="text-secondary-600 mb-6 text-base leading-relaxed">
        {description}
      </p>
      
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-3 text-sm">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent-100 flex items-center justify-center">
              <CheckCircle className="h-3.5 w-3.5 text-accent-600" />
            </div>
            <span className="text-secondary-700 font-medium">{feature}</span>
          </li>
        ))}
      </ul>
      
      <div className="flex items-center justify-end pt-4 border-t border-secondary-100">
        <button
          onClick={onLearnMore}
          className={`flex items-center space-x-2 text-sm font-semibold transition-all group-hover:space-x-3 ${
            popular 
              ? 'text-accent-600 hover:text-accent-700' 
              : 'text-primary-600 hover:text-accent-600'
          }`}
        >
          <span>Learn More</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;