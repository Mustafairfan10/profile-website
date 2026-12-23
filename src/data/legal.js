/**
 * The three legal pages. Plain-language drafts written for how this site
 * actually works (no accounts, no payments, no advertising cookies).
 * TODO: have Profile's legal adviser review before launch.
 */
import { CONTACT } from './site'

const UPDATED = '23 December 2026'
const OFFICE = `${CONTACT.addressLine}, ${CONTACT.addressCity}`

export const LEGAL = {
  privacy: {
    path: '/privacy',
    title: 'Privacy policy',
    lines: ['Privacy policy'],
    description: 'How Profile collects, uses and protects the details you share through this website.',
    updated: UPDATED,
    sections: [
      {
        h: 'Who we are',
        p: [
          `This website is run by Profile, a group of businesses founded in 1988, with its office at ${OFFICE}. When this policy says "we", it means Profile and its five divisions.`,
        ],
      },
      {
        h: 'What we collect',
        p: ['We only collect what you choose to send us:'],
        list: [
          'Your name, phone or WhatsApp number, email and company, when you fill in an enquiry or price request form.',
          'The details of your project and any file you upload with it.',
          'Which page you sent the enquiry from, and the campaign link you arrived by, if any.',
          'With your permission only: anonymous figures on which pages are visited and which buttons are used.',
        ],
      },
      {
        h: 'How we use it',
        p: [
          'We use your details to reply to your enquiry, prepare a quotation and deliver the work you ask for. We do not sell, rent or trade your details, and we do not use them for advertising by anyone else.',
        ],
      },
      {
        h: 'Who can see it',
        p: [
          'Only the Profile team handling your enquiry. Where a provider helps us run the site or store enquiries, they may process your details on our behalf and for no other purpose. We will share information if the law requires it.',
        ],
      },
      {
        h: 'How long we keep it',
        p: [
          'Enquiries are kept for as long as we need them to serve you and for our business records, and no longer than the law requires. Uploaded files that did not lead to work are deleted within twelve months.',
        ],
      },
      {
        h: 'How we protect it',
        p: [
          'The site is served over an encrypted connection and blocks scripts from other sources. Forms limit what can be sent, and access to enquiries is limited to the people who need it.',
        ],
      },
      {
        h: 'Your choices',
        p: [
          `You can ask to see, correct or delete the details we hold about you at any time. Write to ${CONTACT.email} or call ${CONTACT.phoneDisplay}, and we will reply within 30 days.`,
        ],
      },
      {
        h: 'Changes to this policy',
        p: ['If we change how we handle your details, we will update this page and the date at the top.'],
      },
    ],
  },

  terms: {
    path: '/terms',
    title: 'Terms of use',
    lines: ['Terms of use'],
    description: 'The terms that apply when you use the Profile website and send us an enquiry.',
    updated: UPDATED,
    sections: [
      {
        h: 'About these terms',
        p: [
          'By using this website you agree to these terms. If you do not agree, please do not use the site. Work we carry out for you is covered by the quotation and agreement we send you, not by these terms.',
        ],
      },
      {
        h: 'Information on this site',
        p: [
          'We describe our services, products and past work as accurately as we can. Photographs show typical results; colours, materials and finishes can vary. Prices, quantities and delivery times are confirmed only in a written quotation.',
        ],
      },
      {
        h: 'Enquiries and quotations',
        p: [
          'Sending a form or a message is a request for a quotation, not an order. An order begins only when you accept our quotation in writing.',
        ],
      },
      {
        h: 'Files you send us',
        p: [
          'When you upload artwork or documents, you confirm you have the right to use them and allow us to use them to prepare your quotation and your work. Please do not upload anything you are not permitted to share.',
        ],
      },
      {
        h: 'Our content',
        p: [
          'The Profile name, logo, text, photography and design of this site belong to Profile or are used with permission. You may share links to the site, but may not copy or reuse its content for commercial purposes without our written consent.',
        ],
      },
      {
        h: 'Acceptable use',
        list: [
          'Do not try to break, overload or gain unauthorised access to the site.',
          'Do not send spam, harmful code or false information through our forms.',
          'Do not use the site for anything unlawful.',
        ],
      },
      {
        h: 'Links to other sites',
        p: [
          'Links to WhatsApp, maps and social networks open services run by other companies. Their own terms and privacy policies apply there.',
        ],
      },
      {
        h: 'Liability',
        p: [
          'We work to keep the site available and correct, but we cannot promise it will always be uninterrupted or free of errors. To the extent the law allows, we are not responsible for losses arising from the use of this website.',
        ],
      },
      {
        h: 'Governing law',
        p: ['These terms are governed by the laws of Pakistan, and the courts of Islamabad have jurisdiction.'],
      },
    ],
  },

  cookies: {
    path: '/cookies',
    title: 'Cookie policy',
    lines: ['Cookie policy'],
    description: 'Which cookies and browser storage the Profile website uses, and how to change your choice.',
    updated: UPDATED,
    sections: [
      {
        h: 'The short version',
        p: [
          'We do not use advertising or tracking cookies. We keep a few small settings in your browser so the site works, and, only if you accept, we measure visits so we can improve it.',
        ],
      },
      {
        h: 'Essential',
        p: ['Always on, because the site needs them. They hold no personal details.'],
        list: [
          'Your cookie choice, so we do not ask again on every page.',
          'The campaign link you arrived by, for this visit only.',
          'A note that a page was reloaded after a dropped connection, for this visit only.',
        ],
      },
      {
        h: 'Measurement (optional)',
        p: [
          'Only after you accept: anonymous counts of page visits and of clicks on call and WhatsApp buttons. If you decline, nothing is recorded and anything recorded before is removed.',
        ],
      },
      {
        h: 'Other services',
        p: [
          'The map on our contact page is provided by Google, and fonts are loaded from Google Fonts. These services may receive your browser\u2019s address when they load. WhatsApp and social links take you to those companies\u2019 own sites.',
        ],
      },
      {
        h: 'Changing your choice',
        p: [
          'Use "Cookie settings" at the foot of any page to change your choice at any time. You can also clear this site\u2019s data in your browser settings.',
        ],
      },
    ],
  },
}
