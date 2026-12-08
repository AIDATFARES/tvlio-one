/**
 * Tvlio: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'Tvlio',
  shortName: 'Tvlio',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Tvlio IPTV', 'TVLIO', 'TVlio', 'Tv Lio', 'Tv Lio IPTV', 'tvlio iptv', 'tvlio.one'],
  contentUpdated: '2026-12-08',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.tvlio.one',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport and films on every screen at home.',
  description:
    'Tvlio is a 4K IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, an EPG guide, 1 to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/tvlio-share.png',
  themeColor: '#1a1519',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'Tvlio';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, could you send me the details of your IPTV plans?`,
  header: `Hi ${B}, I have a quick question before I order.`,
  support: `Hi ${B}, I am stuck on my setup and need a hand.`,
  help: (topic) => `Hi ${B}, I went through the help article "${topic}" but the problem is still there.`,
  installation: (device) => `Hi ${B}, can you walk me through setting up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: `Hi ${B}, can you confirm a few channels I watch are in the line-up?`,
  category: (name) => `Hi ${B}, what exactly is in your ${name} section?`,
  freeTrial: `Hi ${B}, I would like to try the service free before I subscribe.`,
  reseller: (credits, price) =>
    credits
      ? `Hi ${B}, I am looking at the ${credits}-credit reseller pack (${price}). Can we talk?`
      : `Hi ${B}, how does your reseller programme work?`,
  resellerDemo: `Hi ${B}, could I get a look at the reseller panel first?`,
  footer: `Hi ${B}, I have a question for your team.`,
};
