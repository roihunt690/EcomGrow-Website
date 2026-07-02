import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';

export function CancellationRefundPage() {
  return (
    <>
      <SEOHead
        title="Cancellation & Refund Policy | EcomGrow Pvt Ltd"
        description="Read the official Cancellation and Refund Policy of EcomGrow Pvt Ltd outlining service termination, refund eligibility, project cancellation, and contractual terms."
        canonical="https://ecomgrow.in/cancellation-refund-policy"
        keywords="cancellation policy, refund policy, EcomGrow refund, service termination, ecommerce consulting refund"
      />

      <div className="bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <Breadcrumb
            items={[
              { label: 'Legal', href: '/cancellation-refund-policy' },
              { label: 'Cancellation & Refund Policy', href: '/cancellation-refund-policy' },
            ]}
          />

          <div className="mt-8 mb-12 pb-8 border-b border-[#E6ECF2]">
            <h1 className="text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Cancellation and Refund Policy
            </h1>
            <p className="text-sm text-[#6B7280]">Last Updated: January 2026</p>
          </div>

          <div className="space-y-10">
            <p className="text-[#4B5563] leading-relaxed text-base">
              This policy governs cancellation, termination, and refund terms for all services offered by EcomGrow Pvt Ltd. By engaging our services, you acknowledge and agree to the terms outlined below.
            </p>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                1. Service Engagement and Commitment
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-3">
                All services provided by EcomGrow are strategic and resource-intensive engagements. Upon acceptance of a proposal or agreement, dedicated internal resources are allocated to your account.
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                Engagements become binding once payment is received and work has commenced.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                2. Five-Day Limited Refund Window
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                Clients are eligible for a limited refund review period of five calendar days from the date of payment, subject to the following conditions:
              </p>
              <ul className="space-y-2 mb-4 pl-4">
                {[
                  'A written refund request must be submitted within five days of payment.',
                  'No strategic, technical, campaign, or account setup work must have commenced.',
                  'Administrative and transaction charges may be deducted before processing any refund.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#4B5563] leading-relaxed">
                    <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#8CA9C0]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-[#4B5563] leading-relaxed mb-3">
                If execution, planning, research, or configuration work has started, charges will apply proportionate to the work completed.
              </p>
              <p className="text-[#4B5563] leading-relaxed font-600">
                After five days from payment, all fees become non-refundable.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                3. Retainer Service Termination
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                For ongoing monthly or contractual services, termination requires a minimum thirty-day written notice.
              </p>
              <p className="text-[#4B5563] leading-relaxed mb-2">
                Notice must be sent to:
              </p>
              <p className="text-[#0B1F33] font-600 mb-4">
                hello@ecomgrow.in
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                The notice period begins only after written acknowledgment from EcomGrow.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                4. Early Termination Liability
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                If termination occurs before completion of the agreed contract term:
              </p>
              <div className="border border-[#E6ECF2] rounded-xl overflow-hidden mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F2F4F8]">
                      <th className="text-left px-5 py-3 font-700 text-[#0B1F33]">Notice Period</th>
                      <th className="text-left px-5 py-3 font-700 text-[#0B1F33]">Liability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6ECF2]">
                    <tr>
                      <td className="px-5 py-3 text-[#4B5563]">30 days or more notice</td>
                      <td className="px-5 py-3 text-[#4B5563]">No penalty</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 text-[#4B5563]">15 to 29 days notice</td>
                      <td className="px-5 py-3 text-[#4B5563]">25% of remaining contract value payable</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 text-[#4B5563]">Less than 15 days notice</td>
                      <td className="px-5 py-3 text-[#4B5563]">50% of remaining contract value payable</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[#4B5563] leading-relaxed">
                These charges compensate for allocated team bandwidth, reserved capacity, and strategic commitments.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                5. Project-Based Services
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                For fixed scope services including website development, marketplace onboarding, consulting, creative production, and related services:
              </p>
              <ul className="space-y-2 pl-4">
                {[
                  'Cancellation before work commencement may qualify for a refund minus administrative and transaction charges.',
                  'Cancellation after work has started will be billed proportionate to work completed.',
                  'Completed milestones are strictly non-refundable.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#4B5563] leading-relaxed">
                    <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#8CA9C0]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                6. Outstanding Payments
              </h2>
              <p className="text-[#4B5563] leading-relaxed">
                All outstanding invoices, third-party tool charges, advertising spends, and operational expenses must be cleared before service closure or account transition.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                7. Intellectual Property
              </h2>
              <p className="text-[#4B5563] leading-relaxed">
                All strategies, campaign structures, creative concepts, documents, frameworks, and proprietary methodologies developed by EcomGrow remain the intellectual property of EcomGrow unless explicitly transferred in writing after full payment.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                8. Data and Transition
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-3">
                Upon completion of contractual obligations and settlement of dues:
              </p>
              <ul className="space-y-2 pl-4">
                {[
                  'Account access credentials will be handed over within seven business days.',
                  'Summary documentation may be provided upon request.',
                  'Additional transition support will be billed separately.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#4B5563] leading-relaxed">
                    <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#8CA9C0]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                9. Non-Circumvention
              </h2>
              <p className="text-[#4B5563] leading-relaxed">
                Clients agree not to directly solicit or hire any employee or contractor of EcomGrow during engagement and for twelve months thereafter without written consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                10. Governing Law
              </h2>
              <p className="text-[#4B5563] leading-relaxed">
                This policy is governed by the laws of India. Any disputes shall fall under the jurisdiction of courts in Noida, Uttar Pradesh.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-4 pb-2 border-b border-[#E6ECF2]">
                11. Contact Information
              </h2>
              <div className="bg-[#F2F4F8] rounded-xl p-6 border border-[#E6ECF2]">
                <p className="font-700 text-[#0B1F33] mb-3">EcomGrow Pvt Ltd</p>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-1">A-64, A Block, Second Floor</p>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-1">Sector 63, Noida</p>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-4">Uttar Pradesh 201309</p>
                <p className="text-[#4B5563] text-sm mb-1">
                  Email:{' '}
                  <a href="mailto:hello@ecomgrow.in" className="text-[#0B1F33] font-600 hover:underline">
                    hello@ecomgrow.in
                  </a>
                </p>
                <p className="text-[#4B5563] text-sm">
                  Phone:{' '}
                  <a href="tel:+919999358933" className="text-[#0B1F33] font-600 hover:underline">
                    +91 99993 58933
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
