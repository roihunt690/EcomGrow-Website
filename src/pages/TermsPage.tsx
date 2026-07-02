import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';

export function TermsPage() {
  return (
    <>
      <SEOHead
        title="Terms and Conditions - EcomGrow"
        description="Terms and conditions for using EcomGrow's ecommerce profitability tools and services."
        path="/terms"
      />

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Terms and Conditions' }
        ]}
      />

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-[#0A0A0A] mb-6">
          Terms and Conditions
        </h1>
        <p className="text-sm text-[#6B7280] mb-12">
          Last Updated: February 21, 2026
        </p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">1. Acceptance of Terms</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              By accessing and using EcomGrow ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms and Conditions, please do not use the Service.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">2. Use of Service</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              EcomGrow provides ecommerce profitability calculators, tools, and consulting services. You agree to use the Service only for lawful purposes and in accordance with these Terms.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              You agree not to:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li>Use the Service in any way that violates any applicable law or regulation</li>
              <li>Attempt to gain unauthorized access to any portion of the Service</li>
              <li>Use the Service to transmit any harmful code or malware</li>
              <li>Scrape, copy, or duplicate content without permission</li>
              <li>Interfere with or disrupt the Service or servers</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">3. Calculator Tools and Results</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              The calculators and tools provided on EcomGrow are for informational and estimation purposes only. While we strive for accuracy, the results should not be considered as financial, legal, or professional advice.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              You acknowledge that:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li>Calculator results are estimates based on the data you provide</li>
              <li>Actual fees, profits, and costs may vary</li>
              <li>Platform policies and fee structures may change</li>
              <li>You should verify all calculations independently</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">4. Intellectual Property</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              The Service and its original content, features, and functionality are owned by EcomGrow and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">5. User Accounts</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              When you create an account with us, you must provide accurate, complete, and current information. You are responsible for safeguarding your account credentials and for any activities or actions under your account.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">6. Disclaimer of Warranties</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              The Service is provided on an "AS IS" and "AS AVAILABLE" basis. EcomGrow makes no warranties, expressed or implied, regarding the Service's operation or the information, content, or materials included on the Service.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We do not warrant that:
            </p>
            <ul className="list-disc pl-6 text-[#4B5563] space-y-2 mb-4">
              <li>The Service will be uninterrupted or error-free</li>
              <li>Defects will be corrected</li>
              <li>The Service is free of viruses or harmful components</li>
              <li>Results from using the Service will be accurate or reliable</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">7. Limitation of Liability</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              In no event shall EcomGrow, its directors, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Service.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">8. Third-Party Links</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Our Service may contain links to third-party websites or services that are not owned or controlled by EcomGrow. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">9. Changes to Terms</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We reserve the right to modify or replace these Terms at any time. We will provide notice of any material changes by posting the new Terms on this page and updating the "Last Updated" date.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">10. Termination</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              We may terminate or suspend your account and access to the Service immediately, without prior notice, for any reason, including if you breach these Terms.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">11. Governing Law</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              These Terms shall be governed by and construed in accordance with applicable laws, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">12. Contact Information</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              If you have any questions about these Terms, please contact us through our Contact page.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
