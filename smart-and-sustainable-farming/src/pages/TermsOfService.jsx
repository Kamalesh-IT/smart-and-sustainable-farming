import React from 'react';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">📜 Terms of Service</h1>
          <p className="text-gray-600 mb-8">Last updated: October 14, 2025</p>

          <div className="space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
              <p className="text-gray-700">
                By accessing and using Smart & Sustainable Farming platform, you accept and agree to be bound 
                by these Terms of Service. If you do not agree, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">2. Use of Services</h2>
              <p className="text-gray-700 mb-3">You agree to:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Provide accurate and complete information</li>
                <li>Use the platform for lawful purposes only</li>
                <li>Not share your account credentials</li>
                <li>Respect intellectual property rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">3. Content and Information</h2>
              <p className="text-gray-700">
                The information provided on this platform is for educational purposes. While we strive for 
                accuracy, we do not guarantee the completeness or reliability of any information. Always 
                consult with agricultural experts for specific advice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">4. User-Generated Content</h2>
              <p className="text-gray-700">
                By posting content on our platform, you grant us a non-exclusive license to use, modify, and 
                display your content. You are responsible for the content you post.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">5. Limitation of Liability</h2>
              <p className="text-gray-700">
                We are not liable for any damages arising from the use of our platform, including crop losses, 
                financial losses, or other damages. Use the information at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">6. Termination</h2>
              <p className="text-gray-700">
                We reserve the right to terminate or suspend your account at any time for violation of these 
                terms or for any other reason.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">7. Changes to Terms</h2>
              <p className="text-gray-700">
                We may update these Terms of Service from time to time. Continued use of the platform after 
                changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">8. Contact Information</h2>
              <p className="text-gray-700 mb-3">
                For questions about these Terms of Service, contact us at:
              </p>
              <div className="bg-primary-50 rounded-lg p-4">
                <p className="text-gray-900">📧 Email: legal@smartfarming.com</p>
                <p className="text-gray-900">📱 Phone: 1800-180-1551</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
