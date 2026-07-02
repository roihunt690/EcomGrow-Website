import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';

export function PrivacyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy - EcomGrow"
        description="Privacy policy for EcomGrow. Learn how we collect, use, and protect your personal information."
        path="/privacy"
      />

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' }
        ]}
      />

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-[#0A0A0A] mb-6">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#6B7280] mb-12">
          Last Updated: February 21, 2026
        </p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">1. Introduction</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Welcome to EcomGrow ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              By using EcomGrow, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">2. Information We Collect</h2>

            <h3 className="text-xl font-semibold text-[#0A0A0A] mb-3 mt-6">2.1 Personal Information</h3>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We may collect personal information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li>Register for an account</li>
              <li>Fill out forms or calculators</li>
              <li>Contact us for support or inquiries</li>
              <li>Subscribe to our newsletter</li>
              <li>Request a consultation or audit</li>
            </ul>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              This information may include: name, email address, business name, phone number, and other contact details.
            </p>

            <h3 className="text-xl font-semibold text-[#0A0A0A] mb-3 mt-6">2.2 Calculator Data</h3>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              When you use our calculators, we may collect the data you input, including product prices, costs, fees, and other business metrics. This data helps us improve our tools and provide personalized recommendations.
            </p>

            <h3 className="text-xl font-semibold text-[#0A0A0A] mb-3 mt-6">2.3 Automatically Collected Information</h3>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We automatically collect certain information when you visit our Service:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li>IP address and location data</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited and time spent</li>
              <li>Referring website</li>
              <li>Clickstream data</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">3. How We Use Your Information</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We use the collected information for various purposes:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li>To provide and maintain our Service</li>
              <li>To process your calculations and save your results</li>
              <li>To notify you about changes to our Service</li>
              <li>To provide customer support</li>
              <li>To gather analysis or valuable information to improve our Service</li>
              <li>To monitor usage and detect technical issues</li>
              <li>To send you marketing communications (with your consent)</li>
              <li>To personalize your experience</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">4. Cookies and Tracking Technologies</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We use cookies and similar tracking technologies to track activity on our Service and store certain information. Cookies are small data files that may include an anonymous unique identifier.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Types of cookies we use:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li><strong>Essential Cookies:</strong> Required for the Service to function properly</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our Service</li>
              <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
              <li><strong>Marketing Cookies:</strong> Track your activity for advertising purposes</li>
            </ul>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">5. Data Sharing and Disclosure</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We may share your information in the following situations:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li><strong>Service Providers:</strong> We may share your information with third-party service providers who assist us in operating our Service</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>With Your Consent:</strong> We may share your information for any other purpose with your consent</li>
            </ul>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">6. Data Security</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Our security measures include:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security assessments</li>
              <li>Access controls and authentication</li>
              <li>Regular backups</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">7. Data Retention</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">8. Your Rights</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li><strong>Access:</strong> Request a copy of your personal information</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
              <li><strong>Data Portability:</strong> Request transfer of your data</li>
              <li><strong>Objection:</strong> Object to processing of your information</li>
            </ul>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              To exercise these rights, please contact us through our Contact page.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">9. Third-Party Services</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Our Service may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">10. Children's Privacy</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Our Service is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">11. International Data Transfers</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Your information may be transferred to and maintained on computers located outside of your jurisdiction where data protection laws may differ. We take steps to ensure your data is treated securely and in accordance with this Privacy Policy.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">12. Changes to This Privacy Policy</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">13. Contact Us</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, please contact us through our Contact page.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
