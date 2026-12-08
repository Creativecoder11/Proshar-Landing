import Link from 'next/link';
import type { Metadata } from 'next';
import { ContactBlock, LegalPage, type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Proshar',
  description:
    'The terms that govern use of Proshar, the B2B pharmacy management and distribution platform for retailers and wholesalers in Bangladesh.',
};

const sections: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    blocks: [
      {
        type: 'p',
        text: 'By creating an account, accessing or using the Proshar website or apps, you agree to these Terms and Conditions. If you are using Proshar on behalf of a business, you confirm that you are authorised to accept these terms for that business. If you do not agree, please do not use Proshar.',
      },
    ],
  },
  {
    id: 'about-proshar',
    title: 'About Proshar',
    blocks: [
      {
        type: 'p',
        text: 'Proshar is an independent B2B pharmacy management and distribution platform operating within the broader MediGo ecosystem in Bangladesh. Proshar connects retailers directly with wholesalers and provides tools for order workflows, pharmacy inventory management and financial tracking.',
      },
      {
        type: 'p',
        text: 'Proshar is a separate service from the MediGo medicine supply marketplace. Use of MediGo is governed by MediGo’s own terms.',
      },
    ],
  },
  {
    id: 'eligibility',
    title: 'Eligibility & Accounts',
    blocks: [
      {
        type: 'list',
        items: [
          { text: 'Proshar is available only to businesses, such as licensed pharmacies, medicine retailers, wholesalers, distributors and healthcare institutions. It is not intended for individual consumers.' },
          { text: 'You must provide accurate business details, including valid trade and drug licences where required by law, and keep them up to date.' },
          { text: 'You are responsible for keeping your login credentials secure and for all activity under your account, including activity by staff you give access to.' },
          { text: 'We may verify the information you provide and may refuse, suspend or close accounts that cannot be verified.' },
        ],
      },
    ],
  },
  {
    id: 'orders',
    title: 'Orders & Pricing',
    blocks: [
      {
        type: 'list',
        items: [
          { text: 'Product listings, prices and availability are provided by wholesalers and may change at any time before an order is confirmed.' },
          { text: 'An order becomes binding once it is confirmed by the wholesaler. Wholesalers may decline or partially fulfil orders based on stock availability.' },
          { text: 'The sale contract for products is between the retailer and the wholesaler. Proshar facilitates the order but is not the seller unless clearly stated.' },
          { text: 'Orders may also be placed with the help of the Proshar team; such orders are subject to the same terms.' },
        ],
      },
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery',
    blocks: [
      {
        type: 'p',
        text: 'Delivery timelines shown in the app are estimates and may vary depending on location, wholesaler and product availability. Please check products on delivery and report any missing, damaged, expired or incorrect items as soon as possible, and in any case within 48 hours of delivery.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    blocks: [
      {
        type: 'list',
        items: [
          { text: 'Payment methods available for an order, including cash on delivery or agreed credit terms, are shown at the time of ordering.' },
          { text: 'Where credit or due balances are offered by a wholesaler, you agree to settle them within the agreed period.' },
          { text: 'Payment status, dues and transaction amounts are recorded in Proshar for accounting and tracking purposes.' },
        ],
      },
    ],
  },
  {
    id: 'returns',
    title: 'Returns & Refunds',
    blocks: [
      {
        type: 'p',
        text: 'Returns, replacements and refunds are handled according to the policy of the relevant wholesaler and applicable law. Proshar will help coordinate claims for incorrect, damaged or expired products reported within the time stated above.',
      },
    ],
  },
  {
    id: 'regulatory',
    title: 'Regulatory Compliance',
    blocks: [
      {
        type: 'list',
        items: [
          { text: 'All users must comply with the laws of Bangladesh and the regulations of the Directorate General of Drug Administration (DGDA).' },
          { text: 'Prescription and controlled medicines must be stored, sold and dispensed only in accordance with applicable law.' },
          { text: 'Wholesalers are responsible for ensuring the products they list are genuine, properly licensed, correctly stored and within their expiry date.' },
        ],
      },
    ],
  },
  {
    id: 'management-tools',
    title: 'Inventory & Financial Tools',
    blocks: [
      {
        type: 'p',
        text: 'Proshar’s inventory management, ledger and reporting tools are provided to help you run your business. You remain responsible for the accuracy of the data you enter and for decisions made using it. Reports are not a substitute for professional accounting, tax or legal advice.',
      },
    ],
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable Use',
    blocks: [
      { type: 'p', text: 'You agree not to:' },
      {
        type: 'list',
        items: [
          { text: 'Use Proshar for any unlawful purpose, including trading counterfeit, unregistered or illegally sourced medicines.' },
          { text: 'Provide false business, licence or contact information.' },
          { text: 'Interfere with, copy, reverse engineer or attempt to gain unauthorised access to the platform.' },
          { text: 'Misuse other users’ information obtained through the platform.' },
        ],
      },
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    blocks: [
      {
        type: 'p',
        text: 'The Proshar name, logo, software, design and content are owned by Proshar or its licensors. You may not use them without our prior written permission. You keep ownership of the business data you enter into Proshar.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    blocks: [
      {
        type: 'p',
        text: (
          <>
            Our collection and use of your information is described in our{' '}
            <Link href="/privacy-policy" className="text-[#FF5E32] hover:underline">
              Privacy Policy
            </Link>
            , which forms part of these Terms.
          </>
        ),
      },
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of Liability',
    blocks: [
      {
        type: 'p',
        text: 'Proshar is provided on an “as is” and “as available” basis. To the extent permitted by law, Proshar is not liable for indirect or consequential losses, loss of profits, or losses arising from the products supplied by wholesalers, service interruptions, or data entered incorrectly by users.',
      },
    ],
  },
  {
    id: 'termination',
    title: 'Suspension & Termination',
    blocks: [
      {
        type: 'p',
        text: 'We may suspend or terminate your access to Proshar if you breach these Terms, fail to settle dues, or if required by law. You may close your account at any time by contacting us. Outstanding orders and dues remain payable after termination.',
      },
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing Law',
    blocks: [
      {
        type: 'p',
        text: 'These Terms are governed by the laws of Bangladesh. Any disputes will be subject to the jurisdiction of the courts of Dhaka, Bangladesh.',
      },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to These Terms',
    blocks: [
      {
        type: 'p',
        text: 'We may update these Terms from time to time. Updates will be posted on our app and website with a new effective date. Continued use of Proshar after an update means you accept the revised Terms.',
      },
    ],
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    blocks: [
      {
        type: 'p',
        text: (
          <>
            If you have questions about these Terms and Conditions, please contact:
            <ContactBlock />
          </>
        ),
      },
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms and Conditions"
      effectiveDate="December 8, 2026"
      intro="These Terms and Conditions govern your use of Proshar, the B2B platform that connects pharmacies and retailers with wholesalers in Bangladesh."
      sections={sections}
      otherPage={{ href: '/privacy-policy', label: 'Privacy Policy' }}
    />
  );
}
