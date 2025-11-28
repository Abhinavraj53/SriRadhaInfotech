import React from 'react';
import { RefreshCw, CreditCard, Clock, CheckCircle, XCircle, Mail } from 'lucide-react';

const RefundPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-primary-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 p-4 rounded-full">
              <RefreshCw className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Refund Policy</h1>
          <p className="text-xl text-primary-100">
            Clear and transparent refund terms for our digital services.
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
                  <CreditCard className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Overview</h2>
              </div>
              <p className="text-secondary-700 leading-relaxed">
                At Sri Radha Infotech Pvt Ltd., we strive to deliver exceptional digital services that meet your expectations. This Refund Policy outlines the terms and conditions under which refunds may be requested for our services.
              </p>
            </div>

            {/* General Refund Terms */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Clock className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">General Refund Terms</h2>
              </div>
              
              <div className="bg-accent-50 border-l-4 border-accent-500 p-6 mb-6">
                <p className="text-accent-800 font-semibold">
                  Due to the custom nature of our digital services, all sales are generally considered final once work has commenced.
                </p>
              </div>

              <p className="text-secondary-700 mb-4">However, we understand that circumstances may arise that warrant consideration for a refund. We evaluate each request on a case-by-case basis.</p>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Refund Request Timeline</h3>
              <ul className="text-secondary-700 space-y-2">
                <li>• Refund requests must be submitted within <strong>7 days</strong> of service commencement</li>
                <li>• Requests submitted after project completion will not be considered</li>
                <li>• Emergency or rush projects have a <strong>48-hour</strong> refund request window</li>
              </ul>
            </div>

            {/* Service-Specific Policies */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Service-Specific Refund Policies</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Website Development */}
                <div className="border border-secondary-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-primary-900 mb-3">Website Development</h3>
                  <ul className="text-sm text-secondary-700 space-y-2">
                    <li>• Full refund available before initial design concepts</li>
                    <li>• 50% refund after design approval but before development</li>
                    <li>• No refund after development phase begins</li>
                  </ul>
                </div>

                {/* Design Services */}
                <div className="border border-secondary-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-primary-900 mb-3">Logo & Design Services</h3>
                  <ul className="text-sm text-secondary-700 space-y-2">
                    <li>• Full refund before initial concepts are delivered</li>
                    <li>• 25% refund after first revision round</li>
                    <li>• No refund after final files are delivered</li>
                  </ul>
                </div>

                {/* SEO Services */}
                {/* <div className="border border-secondary-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-primary-900 mb-3">SEO Services</h3>
                  <ul className="text-sm text-secondary-700 space-y-2">
                    <li>• Pro-rated refund based on unused service period</li>
                    <li>• Minimum 30-day commitment required</li>
                    <li>• No refund for completed optimization work</li>
                  </ul>
                </div> */}

                {/* Digital Marketing */}
                <div className="border border-secondary-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-primary-900 mb-3">Digital Marketing</h3>
                  <ul className="text-sm text-secondary-700 space-y-2">
                    <li>• Management fees: Pro-rated refund possible</li>
                    <li>• Ad spend: Non-refundable (paid to platforms)</li>
                    <li>• Campaign setup fees: Non-refundable after launch</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Eligible Refund Scenarios */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Eligible Refund Scenarios</h2>
              </div>
              <p className="text-secondary-700 mb-4">Refunds may be considered in the following situations:</p>
              <ul className="text-secondary-700 space-y-2">
                <li>• Service not delivered as specified in the contract</li>
                <li>• Technical issues preventing service delivery (on our end)</li>
                <li>• Duplicate payments or billing errors</li>
                <li>• Cancellation within the specified timeframe</li>
                <li>• Breach of service terms by Sri Radha Infotech Pvt Ltd.</li>
                <li>• Failure to meet agreed-upon project milestones</li>
              </ul>
            </div>

            {/* Non-Refundable Scenarios */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-100 p-2 rounded-lg">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Non-Refundable Scenarios</h2>
              </div>
              <p className="text-secondary-700 mb-4">Refunds will not be provided in the following cases:</p>
              <ul className="text-secondary-700 space-y-2">
                <li>• Change of mind after work has commenced</li>
                <li>• Dissatisfaction with completed work that meets specifications</li>
                <li>• Third-party costs (domain registrations, hosting, ad spend)</li>
                <li>• Services already delivered and approved</li>
                <li>• Requests made outside the specified timeframe</li>
                <li>• Breach of service terms by the client</li>
                <li>• Force majeure events beyond our control</li>
              </ul>
            </div>

            {/* Refund Process */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Refund Process</h2>
              
              <div className="bg-secondary-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-primary-900 mb-4">How to Request a Refund</h3>
                <ol className="text-secondary-700 space-y-3">
                  <li><strong>1. Contact Us:</strong> Email sriradhainfotech@gmail.com with your request</li>
                  <li><strong>2. Provide Details:</strong> Include your order number, reason for refund, and supporting documentation</li>
                  <li><strong>3. Review Process:</strong> We will review your request within 3-5 business days</li>
                  <li><strong>4. Decision:</strong> You will receive our decision via email with detailed explanation</li>
                  <li><strong>5. Processing:</strong> Approved refunds are processed within 7-10 business days</li>
                </ol>
              </div>

              <div className="mt-6 p-4 bg-accent-50 rounded-lg">
                <p className="text-accent-800 text-sm">
                  <strong>Note:</strong> Refunds will be issued to the original payment method. Bank processing times may vary (3-5 additional business days).
                </p>
              </div>
            </div>

            {/* Partial Refunds */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Partial Refunds</h2>
              <p className="text-secondary-700 mb-4">
                In certain circumstances, partial refunds may be offered:
              </p>
              <ul className="text-secondary-700 space-y-2">
                <li>• When significant work has been completed but project is cancelled</li>
                <li>• For subscription services based on unused time</li>
                <li>• When only portion of services were unsatisfactory</li>
                <li>• As a goodwill gesture for service interruptions</li>
              </ul>
            </div>

            {/* Chargebacks */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">Chargebacks and Disputes</h2>
              <div className="bg-red-50 border-l-4 border-red-400 p-6">
                <p className="text-red-800">
                  <strong>Important:</strong> Please contact us directly before initiating a chargeback with your bank. Chargebacks may result in suspension of services and additional fees. We prefer to resolve disputes amicably through direct communication.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-secondary-50 rounded-xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Mail className="h-6 w-6 text-primary-900" />
                </div>
                <h2 className="text-2xl font-bold text-primary-900 m-0">Contact Us</h2>
              </div>
              <p className="text-secondary-700 mb-4">
                For refund requests or questions about this policy:
              </p>
              <div className="space-y-2 text-secondary-700">
                <p><strong>Email:</strong> sriradhainfotech@gmail.com</p>
                <p><strong>Address:</strong> 2826 21 A Ave NW Edmonton Alberta Canada T6T 0K1</p>
                <p><strong>Contact Person:</strong> Shraddha Chougule</p>
                <p><strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM IST</p>
              </div>
              <p className="text-sm text-secondary-600 mt-6">
                We aim to respond to all refund requests within 24-48 hours during business days.
              </p>
            </div>

            {/* Policy Updates */}
            <div className="mt-12 text-center">
              <p className="text-secondary-600">
                This Refund Policy may be updated from time to time. Changes will be effective immediately upon posting on our website. Continued use of our services constitutes acceptance of any modifications.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;