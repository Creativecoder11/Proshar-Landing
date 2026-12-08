import type { Metadata } from 'next';
import { ContactBlock, LEGAL_CONTACT, LegalPage, type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | Proshar',
  description:
    'How Proshar collects, uses, shares and protects information from pharmacies, retailers and wholesalers using our platform.',
};

const sections: LegalSection[] = [
  {
    id: 'about-proshar',
    title: 'About Proshar',
    blocks: [
      {
        type: 'p',
        text: 'Proshar is an independent B2B pharmacy management and distribution platform operating within the broader MediGo ecosystem in Bangladesh. Proshar connects retailers and pharmacies directly with wholesalers, and provides tools for order workflows, pharmacy inventory management and financial tracking.',
      },
      {
        type: 'p',
        text: 'While MediGo operates primarily as a B2B digital medicine supply marketplace, Proshar is a separate platform. This Privacy Policy applies only to Proshar’s website, apps and services.',
      },
    ],
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    blocks: [
      { type: 'p', text: 'We may collect the following types of information:' },
      {
        type: 'list',
        items: [
          {
            label: 'Account & Business Information',
            text: 'Name, phone number, email, business name, shop or warehouse address, trade or drug licence details, and other information you provide when registering a pharmacy, retailer or wholesaler account.',
          },
          {
            label: 'Order & Transaction Data',
            text: 'Purchase orders, products and quantities, delivery addresses, invoices, payment status and transaction records between retailers and wholesalers.',
          },
          {
            label: 'Inventory & Financial Data',
            text: 'Stock levels, product batches and expiry dates, sales entries, ledgers, dues and other records you store using Proshar’s pharmacy management tools.',
          },
          {
            label: 'Device & Usage Data',
            text: 'IP address, device ID, browser type, operating system and usage statistics when you use the Proshar app or website.',
          },
          {
            label: 'Location Data',
            text: 'Business and delivery location, used to route orders, coordinate deliveries and improve service quality.',
          },
          {
            label: 'Communication Data',
            text: 'Chat messages, customer support interactions and emails exchanged with Proshar.',
          },
        ],
      },
    ],
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    blocks: [
      { type: 'p', text: 'We use the information we collect to:' },
      {
        type: 'list',
        items: [
          { text: 'Create and manage your account and verify licensed pharmacies, retailers and wholesalers.' },
          { text: 'Process orders between retailers and wholesalers and coordinate delivery.' },
          { text: 'Provide inventory management, reporting and financial tracking features.' },
          { text: 'Prevent fraud, misuse and unauthorised access.' },
          { text: 'Send order updates, service announcements and, where permitted, promotional messages.' },
          { text: 'Improve app performance, security and user experience.' },
          { text: 'Comply with legal obligations and resolve disputes.' },
        ],
      },
    ],
  },
  {
    id: 'information-sharing',
    title: 'Information Sharing',
    blocks: [
      { type: 'p', text: 'We do not sell or rent your personal data. We may share your data with:' },
      {
        type: 'list',
        items: [
          {
            label: 'Trading partners',
            text: 'The wholesaler or retailer on the other side of an order receives only the details needed to fulfil it, such as business name, contact number, delivery address and order contents.',
          },
          {
            label: 'Delivery personnel',
            text: 'Only the details required to deliver the order and collect payment.',
          },
          {
            label: 'Service providers',
            text: 'Providers of hosting, analytics, SMS/email and delivery tracking services, who process data on our behalf.',
          },
          {
            label: 'MediGo ecosystem',
            text: 'Where you choose to use connected MediGo services, only the information necessary to provide those services.',
          },
          {
            label: 'Legal authorities',
            text: 'If required by law, including requests from the Directorate General of Drug Administration (DGDA), or to protect our rights.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    blocks: [
      {
        type: 'p',
        text: 'We keep your information for as long as your account is active or as needed to provide our services. Transaction, invoice and accounting records may be retained for longer where required by Bangladesh tax, accounting or drug regulation laws, or to resolve disputes. When information is no longer needed, we delete or anonymise it.',
      },
    ],
  },
  {
    id: 'data-security',
    title: 'Data Security',
    blocks: [
      {
        type: 'p',
        text: 'We implement strict technical and organisational measures to protect your data from unauthorised access, alteration or loss, including encrypted connections and role-based access to business records. However, no method of transmission over the Internet is 100% secure.',
      },
    ],
  },
  {
    id: 'payment-information',
    title: 'Payment Information',
    blocks: [
      {
        type: 'list',
        items: [
          { text: 'Proshar does not store full bank card details.' },
          { text: 'Payments, dues and settlements between retailers and wholesalers are recorded for order tracking and accounting purposes.' },
          { text: 'Where cash on delivery is used, payment confirmation is recorded as “paid” or “unpaid” status.' },
        ],
      },
    ],
  },
  {
    id: 'medicine-information',
    title: 'Medicine & Regulatory Information',
    blocks: [
      {
        type: 'list',
        items: [
          { text: 'Licence and regulatory documents are collected and verified as required by Bangladesh law.' },
          { text: 'Purchase and inventory history is treated as confidential business information.' },
          { text: 'We comply with Directorate General of Drug Administration (DGDA) regulations.' },
        ],
      },
    ],
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    blocks: [
      { type: 'p', text: 'Depending on your location, you may have the right to:' },
      {
        type: 'list',
        items: [
          { text: 'Access, update or delete your personal data.' },
          { text: 'Withdraw consent for data processing.' },
          { text: 'Request a copy of your stored information.' },
        ],
      },
      {
        type: 'p',
        text: (
          <>
            To exercise these rights, contact us at{' '}
            <a href={`mailto:${LEGAL_CONTACT.email}`} className="text-[#FF5E32] hover:underline">
              {LEGAL_CONTACT.email}
            </a>
            .
          </>
        ),
      },
    ],
  },
  {
    id: 'childrens-privacy',
    title: 'Children’s Privacy',
    blocks: [
      {
        type: 'p',
        text: 'Proshar is a business platform and is not intended for individuals under 18. We do not knowingly collect personal data from children.',
      },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this Privacy Policy from time to time. Updates will be posted on our app and website with a new effective date.',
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
            If you have questions about this Privacy Policy or our practices, please contact:
            <ContactBlock />
          </>
        ),
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      effectiveDate="December 8, 2026"
      intro="This Privacy Policy explains how Proshar collects, uses, shares and protects information when pharmacies, retailers and wholesalers use our website and apps."
      sections={sections}
      otherPage={{ href: '/terms-and-conditions', label: 'Terms and Conditions' }}
    />
  );
}
