import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Zap, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <img src="/src/assets/logo.png" alt="Sri Radha Infotech" className="h-12 w-auto" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
                  Sri Radha
                </span>
                <span className="text-base font-bold text-white tracking-wider">
                  INFOTECH
                </span>
              </div>
            </Link>
            <p className="text-primary-200 text-sm">
              Empowering businesses with cutting-edge digital solutions. From web development to digital marketing, we drive growth through innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="text-primary-200 hover:text-white transition-colors block text-sm">
                Home
              </Link>
              <Link to="/privacy-policy" className="text-primary-200 hover:text-white transition-colors block text-sm">
                Privacy Policy
              </Link>
              <Link to="/refund-policy" className="text-primary-200 hover:text-white transition-colors block text-sm">
                Refund Policy
              </Link>
              <Link to="/terms-of-service" className="text-primary-200 hover:text-white transition-colors block text-sm">
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <div className="space-y-2 text-sm text-primary-200">
              <p>Website Development</p>
              <p>Logo Design</p>
              {/* <p>SEO Services</p> */}
              <p>Digital Marketing</p>
              <p>Graphics Design</p>
              {/* <p>Email Marketing</p> */}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-primary-200">
                <Mail className="h-4 w-4" />
                <span>sriradhainfotech@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-primary-200">
                <MapPin className="h-4 w-4" />
                <span>2826 21 A Ave NW Edmonton Alberta Canada T6T 0K1</span>
              </div>
            </div>

            {/* Social Links */}
            {/* <div className="flex space-x-4 pt-4">
              <a href="#" className="text-primary-200 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-200 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-200 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-200 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div> */}
          </div>
        </div>

        <div className="border-t border-primary-800 mt-12 pt-8 text-center">
          <p className="text-primary-200 text-sm">
            © 2025 Sri Radha Infotech Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;