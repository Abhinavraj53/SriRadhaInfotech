import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

const TestimonialSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      company: 'Tech Solutions Ltd',
      role: 'CEO',
      text: 'Sri Radha Infotech Pvt Ltd. transformed our online presence completely. Their web development team delivered beyond our expectations, and our conversion rates increased by 150%.',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      company: 'Fashion Boutique',
      role: 'Founder',
      text: 'The logo design perfectly captured our brand essence. We\'ve seen a 40% increase in brand recognition since the rebrand. Absolutely professional service!',
      rating: 5,
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      name: 'Amit Patel',
      company: 'E-commerce Store',
      role: 'Marketing Director',
      text: 'Their SEO services doubled our organic traffic in just 6 months. The team is knowledgeable, responsive, and delivers real results. Highly recommended!',
      rating: 5,
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'Sneha Gupta',
      company: 'Healthcare Clinic',
      role: 'Practice Manager',
      text: 'The website they built for our clinic is beautiful and functional. Patient bookings have increased by 200% since launch. Excellent work!',
      rating: 5,
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      company: 'Manufacturing Co.',
      role: 'Operations Head',
      text: 'Their digital marketing campaigns generated quality leads that converted into actual sales. ROI exceeded our expectations by 300%.',
      rating: 5,
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-secondary-50 rounded-2xl p-8 overflow-hidden">
      <div className="absolute top-4 left-4 text-primary-200">
        <Quote className="h-12 w-12" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex space-x-1">
            {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-accent-500 fill-current" />
            ))}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <ChevronLeft className="h-4 w-4 text-primary-900" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <ChevronRight className="h-4 w-4 text-primary-900" />
            </button>
          </div>
        </div>

        <div className="min-h-[200px]">
          <p className="text-secondary-700 text-lg leading-relaxed mb-6 italic">
            "{testimonials[currentSlide].text}"
          </p>
          
          <div className="flex items-center space-x-4">
            <img
              src={testimonials[currentSlide].image}
              alt={testimonials[currentSlide].name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <div className="font-semibold text-primary-900">
                {testimonials[currentSlide].name}
              </div>
              <div className="text-sm text-secondary-600">
                {testimonials[currentSlide].role}, {testimonials[currentSlide].company}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-2 mt-6">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-primary-900' : 'bg-secondary-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;