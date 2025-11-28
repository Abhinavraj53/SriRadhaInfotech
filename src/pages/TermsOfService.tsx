import React from 'react';
import { FileText, Scale, Shield, AlertTriangle, Users, Mail } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-primary-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 p-4 rounded-full">
              <FileText className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-primary-100">
            The terms and conditions governing the use of our digital services.
          </p>
          <p className="text-primary-200 mt-4">Last updated: December 2024</p>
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
                  <Scale className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Agreement to Terms</h2>
              </div>
              <p className="text-secondary-700 leading-relaxed">
                Welcome to Sri Radha Infotech Pvt Ltd. These Terms of Service ("Terms") govern your use of our website and services. By accessing our services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our services.
              </p>
            </div>

            {/* Services Description */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Our Services</h2>
              <p className="text-secondary-700 mb-4">
                Sri Radha Infotech Pvt Ltd. provides comprehensive digital services including:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <ul className="text-secondary-700 space-y-2">
                  <li>• Website Development</li>
                  <li>• Logo Design</li>
                  <li>• Packaging Design</li>
                  <li>• SEO Services</li>
                </ul>
                <ul className="text-secondary-700 space-y-2">
                  <li>• Email Marketing</li>
                  <li>• Meta Advertising</li>
                  <li>• Google Ads Management</li>
                  <li>• Graphics Design</li>
                </ul>
              </div>
              <p className="text-secondary-700">
                All services are provided subject to these Terms and any specific service agreements.
              </p>
            </div>

            {/* User Responsibilities */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Users className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">User Responsibilities</h2>
              </div>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-4">You agree to:</h3>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• Provide accurate and complete information</li>
                <li>• Maintain the confidentiality of your account credentials</li>
                <li>• Use our services only for lawful purposes</li>
                <li>• Respect intellectual property rights</li>
                <li>• Cooperate with project requirements and timelines</li>
                <li>• Provide timely feedback and approvals</li>
                <li>• Pay all fees when due</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">You agree NOT to:</h3>
              <ul className="text-secondary-700 space-y-2">
                <li>• Use our services for illegal or harmful activities</li>
                <li>• Infringe on third-party rights</li>
                <li>• Attempt to gain unauthorized access to our systems</li>
                <li>• Distribute malware or harmful code</li>
                <li>• Violate any applicable laws or regulations</li>
                <li>• Interfere with other users' experience</li>
              </ul>
            </div>

            {/* Payment Terms */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Payment Terms</h2>
              
              <div className="bg-accent-50 border-l-4 border-accent-500 p-6 mb-6">
                <h3 className="text-lg font-semibold text-accent-800 mb-2">Payment Schedule</h3>
                <p className="text-accent-700">
                  Payment terms vary by service type and project scope. Specific payment schedules will be outlined in your service agreement.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">General Payment Terms:</h3>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• 50% deposit required to commence most projects</li>
                <li>• Final payment due upon project completion</li>
                <li>• Monthly services billed in advance</li>
                <li>• Late fees may apply for overdue payments</li>
                <li>• Pricing will be discussed and agreed upon during consultation</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">Accepted Payment Methods:</h3>
              <ul className="text-secondary-700 space-y-2">
                <li>• Bank transfer (NEFT/RTGS/IMPS)</li>
                <li>• UPI payments</li>
                <li>• Credit/Debit cards</li>
                <li>• Digital wallets</li>
              </ul>
            </div>

            {/* Intellectual Property */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Shield className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Intellectual Property Rights</h2>
              </div>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Client Ownership:</h3>
              <p className="text-secondary-700 mb-4">
                Upon full payment, clients receive ownership rights to final deliverables created specifically for their project, including:
              </p>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• Custom website designs and code</li>
                <li>• Logo designs and brand materials</li>
                <li>• Custom graphics and artwork</li>
                <li>• Written content created for the project</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">Sri Radha Infotech Pvt Ltd. Retention:</h3>
              <p className="text-secondary-700 mb-4">We retain rights to:</p>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• Display completed work in our portfolio</li>
                <li>• Reusable code frameworks and templates</li>
                <li>• General methodologies and processes</li>
                <li>• Knowledge and experience gained</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">Third-Party Materials:</h3>
              <p className="text-secondary-700">
                Any third-party materials (stock photos, fonts, plugins) remain subject to their respective licenses and may require separate licensing fees.
              </p>
            </div>

            {/* Project Timeline and Delivery */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Project Timeline and Delivery</h2>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Timeline Estimates:</h3>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• All timelines are estimates based on project scope</li>
                <li>• Actual delivery may vary due to project complexity</li>
                <li>• Client feedback and approval times affect overall timeline</li>
                <li>• Force majeure events may cause delays</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">Revision Policy:</h3>
              <div className="bg-secondary-50 rounded-lg p-6">
                <ul className="text-secondary-700 space-y-2">
                  <li>• Standard projects include 2-3 revision rounds</li>
                  <li>• Additional revisions may incur extra charges</li>
                  <li>• Major scope changes require new agreements</li>
                  <li>• Revisions must be requested within 7 days of delivery</li>
                </ul>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-yellow-100 p-2 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-yellow-600" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Limitation of Liability</h2>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-6">
                <p className="text-yellow-800 font-semibold mb-2">Important Legal Notice:</p>
                <p className="text-yellow-700 text-sm">
                  Our liability is limited to the amount paid for services. We are not liable for indirect, consequential, or punitive damages.
                </p>
              </div>

              <p className="text-secondary-700 mb-4">Specific limitations include:</p>
              <ul className="text-secondary-700 space-y-2">
                <li>• Loss of profits or business opportunities</li>
                <li>• Data loss or corruption (clients responsible for backups)</li>
                <li>• Third-party service failures</li>
                <li>• Website downtime or hosting issues</li>
                <li>• Search engine ranking changes</li>
                <li>• Marketing campaign performance variations</li>
              </ul>
            </div>

            {/* Termination */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Termination</h2>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Termination by Client:</h3>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• 7-day written notice required</li>
                <li>• Payment due for all completed work</li>
                <li>• Refund policy applies to unused services</li>
                <li>• Client receives work completed to date</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">Termination by Sri Radha Infotech Pvt Ltd.:</h3>
              <ul className="text-secondary-700 space-y-2">
                <li>• Non-payment of fees</li>
                <li>• Breach of these Terms</li>
                <li>• Abusive or inappropriate behavior</li>
                <li>• Illegal use of our services</li>
              </ul>
            </div>

            {/* Warranties and Disclaimers */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Warranties and Disclaimers</h2>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Our Warranties:</h3>
              <ul className="text-secondary-700 space-y-2 mb-6">
                <li>• Services performed with professional skill and care</li>
                <li>• Original work (not copied from others)</li>
                <li>• Compliance with agreed specifications</li>
                <li>• 30-day warranty on technical issues</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary-900 mb-4">Disclaimers:</h3>
              <div className="bg-red-50 border-l-4 border-red-400 p-6">
                <ul className="text-red-700 space-y-2 text-sm">
                  <li>• No guarantee of specific business results</li>
                  <li>• SEO and marketing results may vary</li>
                  <li>• Third-party platform changes beyond our control</li>
                  <li>• Technology compatibility subject to change</li>
                </ul>
              </div>
            </div>

            {/* Governing Law */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Governing Law and Jurisdiction</h2>
              <p className="text-secondary-700 mb-4">
                These Terms are governed by the laws of Alberta, Canada. Any disputes will be subject to the exclusive jurisdiction of the courts in Edmonton, Alberta, Canada.
              </p>
              <p className="text-secondary-700">
                We encourage resolution of disputes through direct communication before pursuing legal action.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-secondary-50 rounded-xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Mail className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Contact Information</h2>
              </div>
              <p className="text-secondary-700 mb-4">
                For questions about these Terms of Service:
              </p>
              <div className="space-y-2 text-secondary-700">
                <p><strong>Email:</strong> sriradhainfotech@gmail.com</p>
                <p><strong>Address:</strong> 2826 21 A Ave NW Edmonton Alberta Canada T6T 0K1</p>
                <p><strong>Contact Person:</strong> Shraddha Chougule</p>
                <p><strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM IST</p>
              </div>
            </div>

            {/* Updates to Terms */}
            <div className="mt-12 text-center">
              <h2 className="text-2xl font-bold text-primary-900 mb-4">Changes to Terms</h2>
              <p className="text-secondary-600">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Continued use of our services constitutes acceptance of modified Terms. We will notify users of significant changes via email or website notice.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;