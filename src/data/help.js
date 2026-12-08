/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Tvlio Getting Started: Plan, Login, Player',
    metaDescription: 'Tvlio getting started: pick a plan, receive an Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K. Free trial and 24/7 WhatsApp help.',
    intro: 'Everything for your first day, from choosing a plan to playing the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your selection already typed, so all you do is press send.',
          'A team member answers, confirms the price and the way to pay, then switches your line on. This website itself never takes payment.',
        ],
      },
      {
        slug: 'login-details',
        title: 'Which login you will get',
        body: [
          'You receive one of three login types: **Xtream Codes** (server address, username, password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes fits most modern players because it brings groups, the guide and the VOD library in one go. An M3U link opens in almost any player, VLC included. A MAG portal is only for MAG boxes and is tied to the MAC address of the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Tvlio plays inside third-party player apps. The best one changes with your device, so the team suggests a player that works well on your model right now.',
          'Install it, then follow the [guide for your device](/installation/). The player can go on several devices; your plan sets how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as sent. Logins are case-sensitive and a space at the end causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'Afterwards, mark your most-watched channels as favourites so they appear first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
          'The team sends the trial login in the chat. You pay nothing and choose a plan only if you are happy. The [plan guide](/blog/which-iptv-plan-to-buy/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Tvlio Troubleshooting: Fix Buffering and Login Errors',
    metaDescription: 'Tvlio troubleshooting: quick fixes for buffering, a rejected login, a blank EPG, a dead channel or a crashing app, with 24/7 WhatsApp help when they fail.',
    intro: 'Quick fixes for the problems we see most often. If they do not help, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable in place of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Check that you are inside your plan’s screen count, because a phone or second TV left playing also counts. The [buffering guide](/blog/fix-iptv-buffering/) explains each step in detail.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses my login',
        body: [
          'Retype the details by hand. Look for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send a photo of it through the [contact page](/contact/) and we will check your line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they play, only that channel is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps shutting down',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still crashes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Tvlio Billing: Renewals, Screens and Refunds',
    metaDescription: 'Tvlio billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewals, extra screens, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew on their own because this site keeps no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details through the [contact page](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you may ask for a refund. The conditions are written in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or share it outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
