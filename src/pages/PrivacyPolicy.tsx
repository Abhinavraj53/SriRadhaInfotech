import React from 'react';
import { Shield, Eye, Lock, Database, Users, Mail } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-primary-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 p-4 rounded-full">
              <Shield className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-primary-100">
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
          <p className="text-primary-200 mt-4">Last updated: July 2025</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Eye className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Introduction</h2>
              </div>
              <p className="text-secondary-700 leading-relaxed">
                At Sri Radha Infotech Pvt Ltd. ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Database className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Information We Collect</h2>
              </div>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Personal Information</h3>
              <p className="text-secondary-700 mb-4">We may collect the following personal information:</p>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• Name and contact information (email address, phone number, mailing address)</li>
                <li>• Business information (company name, job title, industry)</li>
                <li>• Payment information (billing address, payment method details)</li>
                <li>• Communication preferences and marketing opt-ins</li>
                <li>• Any information you provide when contacting us or using our services</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">Technical Information</h3>
              <p className="text-secondary-700 mb-4">We automatically collect certain technical information:</p>
              <ul className="text-secondary-700 space-y-2">
                <li>• IP address and location data</li>
                <li>• Browser type and version</li>
                <li>• Device information and operating system</li>
                <li>• Website usage data and navigation patterns</li>
                <li>• Cookies and similar tracking technologies</li>
              </ul>
            </div>

            {/* How We Use Information */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Users className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">How We Use Your Information</h2>
              </div>
              <p className="text-secondary-700 mb-4">We use your information for the following purposes:</p>
              <ul className="text-secondary-700 space-y-2">
                <li>• Providing and improving our digital marketing and web development services</li>
                <li>• Processing payments and managing your account</li>
                <li>• Communicating with you about our services and responding to inquiries</li>
                <li>• Sending marketing communications (with your consent)</li>
                <li>• Analyzing website usage to improve user experience</li>
                <li>• Complying with legal obligations and protecting our rights</li>
                <li>• Detecting and preventing fraud or security breaches</li>
              </ul>
            </div>

            {/* Information Sharing */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Lock className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Information Sharing</h2>
              </div>
              <p className="text-secondary-700 mb-4">We may share your information in the following circumstances:</p>
              <ul className="text-secondary-700 space-y-2">
                <li>• With service providers who help us operate our business (hosting, payment processing, analytics)</li>
                <li>• With your explicit consent for specific purposes</li>
                <li>• To comply with legal requirements or respond to lawful requests</li>
                <li>• To protect our rights, property, or safety, or that of others</li>
                <li>• In connection with a business transfer or merger</li>
              </ul>
              <p className="text-secondary-700 mt-4">
                <strong>We do not sell your personal information to third parties.</strong>
              </p>
            </div>

            {/* Data Security */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Shield className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Data Security</h2>
              </div>
              <p className="text-secondary-700 mb-4">
                We implement appropriate technical and organizational security measures to protect your personal information, including:
              </p>
              <ul className="text-secondary-700 space-y-2">
                <li>• SSL encryption for data transmission</li>
                <li>• Secure servers and databases</li>
                <li>• Access controls and authentication</li>
                <li>• Regular security assessments and updates</li>
                <li>• Employee training on data protection</li>
              </ul>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Your Rights</h2>
              <p className="text-secondary-700 mb-4">You have the following rights regarding your personal information:</p>
              <ul className="text-secondary-700 space-y-2">
                <li>• <strong>Access:</strong> Request access to your personal information</li>
                <li>• <strong>Correction:</strong> Request correction of inaccurate information</li>
                <li>• <strong>Deletion:</strong> Request deletion of your personal information</li>
                <li>• <strong>Portability:</strong> Request transfer of your data to another service</li>
                <li>• <strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                <li>• <strong>Restrict Processing:</strong> Request limitation of how we use your data</li>
              </ul>
            </div>

            {/* Cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Cookies and Tracking</h2>
              <p className="text-secondary-700 mb-4">
                We use cookies and similar technologies to enhance your experience on our website. You can manage your cookie preferences through your browser settings.
              </p>
              <p className="text-secondary-700">
                Types of cookies we use include essential cookies, analytics cookies, and marketing cookies (with your consent).
              </p>
            </div>

            {/* Contact */}
            <div className="bg-secondary-50 rounded-xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Mail className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Contact Us</h2>
              </div>
              <p className="text-secondary-700 mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-secondary-700">
                <p><strong>Email:</strong> sriradhainfotech@gmail.com</p>
                <p><strong>Address:</strong> 2826 21 A Ave NW Edmonton Alberta Canada T6T 0K1</p>
                <p><strong>Contact Person:</strong> Shraddha Chougule</p>
              </div>
              <p className="text-sm text-secondary-600 mt-6">
                We will respond to your inquiry within 30 days.
              </p>
            </div>

            {/* Updates */}
            <div className="mt-12 text-center">
              <p className="text-secondary-600">
                This Privacy Policy may be updated from time to time. We will notify you of any significant changes by posting the new policy on our website.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;