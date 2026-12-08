export const faqCategories = [
  {
    id: 'basics',
    title: 'About Tvlio',
    items: [
      { q: 'What is Tvlio?', a: 'Tvlio is an IPTV subscription: live TV channels plus a large VOD library, streamed over your home internet instead of through a dish or a cable box. You put a player app on your TV, stick, phone or computer, type in one login and the line-up loads. Every common device has its own [setup guide](/installation/).' },
      { q: 'Is it Tvlio, TVLIO, Tv Lio or Tvlio IPTV?', a: 'All four mean the same service. The name is written Tvlio, and plenty of people search for TVLIO, Tv Lio, Tvlio IPTV or tvlio iptv. Whichever you type, you end up on this website.' },
      { q: 'What does a subscription include?', a: 'Each plan comes with 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD with an EPG guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I still need a dish, an aerial or a decoder?', a: 'No. Tvlio needs only an internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV before paying.' },
      { q: 'Where is it meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, and the line-up carries channels from all over the world. Living somewhere else? [Ask the team](/contact/) and you will get a direct answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total together with its cost per month.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at a given moment. You may install the app on as many devices as you want; the plan only limits how many play at once.' },
      { q: 'Is two screens cheaper than buying two plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length, so it suits couples and shared homes.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'In most cases, yes. [Write to the team](/contact/) with your plan details and they explain how to add a screen or renew.' },
      { q: 'Does my plan renew automatically?', a: 'No. This website stores no card details, so nothing renews on its own. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. Everything is listed on the [devices page](/devices/).' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. When you order, the team names a player that runs well on your model, and the [login help](/support/getting-started/#login-details) explains what each type of app needs.' },
      { q: 'Can I watch away from home?', a: 'Yes. The login works on any internet connection, as long as you stay within the number of screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'Where do I get my login?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is the setup hard?', a: 'Not at all. Install a player, type in your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can stay with you in the chat.' },
      { q: 'Do I get a TV guide?', a: 'Yes, the EPG is included and appears in apps that support it. If it stays empty, the [blank guide fix](/support/troubleshooting/#blank-guide) will help.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your selection from the [pricing page or order form](/order/). The team confirms the payment options and switches your line on in the WhatsApp chat. This website never charges anything.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you may ask for a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan on about 10 Mbps for each Full HD screen and 25 Mbps or more for each 4K screen. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) lists every check.' },
      { q: 'One channel will not play. What should I do?', a: 'Open two other channels to see whether your connection is the cause, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is the support team available?', a: 'All day and night. Real people reply to WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the free trial really free?', a: 'Yes, no card is asked for. The team sends your test access in the WhatsApp chat.' },
  { q: 'What is worth testing?', a: 'The live channels you really watch, the TV guide and the picture quality on your own device and connection. List your must-have channels in the form, and see the [plan guide](/blog/which-iptv-plan-to-buy/) for more ideas.' },
  { q: 'What happens after the trial?', a: 'Nothing is billed. If you like what you saw, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address from the label under the box when the team writes back.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit equals one month of service for one client connection. A 12-month line on one screen uses 12 credits, and a 3-month line on two screens uses 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do. The [profit calculator](/reseller/#calculator) gives you a quick idea of your margin.' },
  { q: 'How do I get into the panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my clients?', a: 'You are their first contact. The Tvlio team backs you up around the clock on WhatsApp, and your clients can read the free public [setup guides](/installation/).' },
];
