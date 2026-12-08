import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Tvlio”, “we”, “us”)` : 'Tvlio (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Tvlio Terms of Service: Orders, Screens, Refunds',
    metaDescription: 'Tvlio terms of service in plain English: how orders and activation work, the screen limit, household use, refunds and support, all before you subscribe.',
    description: 'The rules that apply when you browse this website or buy a Tvlio plan.',
    sections: [
      { h: '1. Who these terms are for', p: [`These terms apply to every visitor of ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you are buying', p: ['Tvlio gives you access to an internet television service. Once your order is confirmed we send login details that you type into a compatible player app made by someone else. We do not build, sell or control those apps.', 'Channels and VOD titles change over time. If a particular channel matters to you, ask the [team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which merely prepare that message. This website does not take payments.', facts.paymentMethods.length ? `Accepted payment options: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options available to you in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan allows a fixed number of screens to play at the same moment. The player may be installed on more devices, but only that number can stream together.', 'Your login belongs to your household. Sharing it outside your home, reselling it or posting it online is not allowed and the line may be suspended. Reselling is possible only through the official [reseller programme](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service for anything unlawful, not to interfere with it, not to record or pass on streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, yet your experience also depends on your internet line, your device and third-party apps, none of which we control. We cannot promise access without interruption.'] },
      { h: '8. Copyright', p: ['We respect the owners of content. Our [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, Tvlio is not responsible for indirect or consequential loss connected with the service. Your statutory consumer rights stay as they are.'] },
      { h: '10. Changes to these terms', p: ['We may revise these terms from time to time. The date at the top of the page shows the version in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms follow the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Tvlio Privacy Policy: Data, Cookies, WhatsApp',
    metaDescription: 'Tvlio privacy policy: no accounts and no tracking cookies, forms that only open WhatsApp, the subscription data we keep and how to use your data rights.',
    description: 'What this website and the Tvlio team collect, why we collect it and the choices you have.',
    sections: [
      { h: '1. Who is responsible for your data', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not store what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and the pages requested, in order to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. The site keeps one session flag in your browser so that the WhatsApp tip stays closed once you dismiss it. If that changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages, and we use them to reply, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and to meet legal duties, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['We never sell personal data. We pass it on only to providers who are needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['We may amend this policy. The “last updated” date shows which version applies.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Tvlio Refund Policy: 5-Day Window for Faults',
    metaDescription: 'Tvlio refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for your money back. Steps and conditions inside.',
    description: 'When a Tvlio plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be repaired in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is a connection slower than recommended, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us a chance to fix it', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds return by the original payment method where possible, and the timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not reduce any right you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Tvlio DMCA & Copyright Policy for Rights Holders',
    metaDescription: 'Tvlio DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with Tvlio, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['Tvlio respects the owners of content and expects its customers to do the same. We look at every copyright notice and act on valid ones, which can mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described well enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscription of any user who infringes copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
