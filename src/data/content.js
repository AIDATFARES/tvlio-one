/** Marketing content blocks. Every claim here must stay accurate for Tvlio. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'League matches, cup ties and international fixtures, with kick-off times shown in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'Sports networks and one channel per game on busy nights, so the match you want is easy to find in a long list.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Grand prix weekends, boxing cards and MMA events collected in their own groups for the days they are on.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Recent releases and older favourites across 200,000+ VOD titles, each with a poster, a rating and a short plot summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series by season', text: 'Every series is split into seasons and episodes, so you can start at the pilot or carry on from last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A separate 4K area', text: 'Ultra HD channels and titles sit together, with Full HD copies close by for slower connections and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News all day long', text: 'Domestic and international news channels that broadcast around the clock, from the morning bulletin to late updates.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big national networks and their local stations arranged by city, each with a now and next line.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and food', text: 'Nature, travel, cooking, reality and music channels for the evenings when there is no big game on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoon and kids’ networks have their own groups, and many player apps can lock them away from adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole family', text: 'Animated features and family-friendly titles in the VOD library, ready for a Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV in many languages', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and a 3, 6 or 12-month length on the [pricing page](/pricing/). Want to see it first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Confirm in the chat', text: 'Your choice opens in WhatsApp as a ready message. After payment is agreed, your [login details](/support/getting-started/#login-details) come back in the same conversation.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install and start watching', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list appears. If you get stuck, the team is awake.', href: '/installation/', cta: 'Open the setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'scr-01': [1920, 952], 'scr-02': [1920, 951], 'scr-03': [1920, 951], 'scr-04': [1920, 951], 'scr-05': [1920, 946],
  'scr-06': [1920, 946], 'scr-08': [1920, 950], 'scr-09': [1920, 946], 'scr-10': [1920, 946], 'scr-11': [1920, 952],
  'scr-12': [1920, 950], 'scr-13': [1920, 918], 'scr-14': [1920, 980], 'scr-16': [1920, 968], 'scr-17': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'nba', tag: 'Basketball', image: S('scr-05'), title: 'A channel for each NBA game', text: 'Basketball channels named by fixture, with the player on a full-time screen.' },
  { id: 'series-4k', tag: '4K series', image: S('scr-01'), title: 'Ultra HD series shelf', text: 'Poster tiles for a 4K series category, each with a year and a rating, next to the group list.' },
  { id: 'hockey', tag: 'Hockey', image: S('scr-16'), title: 'Hockey and the guide strip', text: 'A live game in the preview window, sports groups on the left and the timeline guide along the bottom.' },
  { id: 'ucl-replay', tag: 'Football', image: S('scr-12'), title: 'Club football replays', text: 'A replay channel running a match, with its group listed to the side.' },
  { id: 'mlb', tag: 'Baseball', image: S('scr-06'), title: 'Baseball, one channel per game', text: 'A baseball package where each game has its own entry and a batter is at the plate.' },
  { id: 'anime', tag: 'Anime', image: S('scr-02'), title: 'Anime on demand', text: 'A grid of anime posters mixing long-running shows and new seasons.' },
  { id: 'news-us', tag: 'News', image: S('scr-17'), title: 'Local news by city', text: 'A local news category listing stations city by city, with the running programme on the right.' },
  { id: 'cfb', tag: 'Football', image: S('scr-04'), title: 'Saturday college football', text: 'A game in progress on a sports network, other matchups in the same group.' },
  { id: 'drama', tag: 'Premium', image: S('scr-13'), title: 'Premium drama group', text: 'A premium entertainment category with a costume drama playing in the preview.' },
  { id: 'f1', tag: 'Motorsport', image: S('scr-10'), title: 'Race weekend coverage', text: 'A motorsport group in several languages, here on a paddock interview.' },
  { id: 'disney', tag: 'Family', image: S('scr-03'), title: 'Family and animated shows', text: 'A family category sorted by date added, mixing live-action and animation.' },
  { id: 'vip', tag: 'Sports TV', image: S('scr-09'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, a studio show on air.' },
  { id: 'ucl-replay-2', tag: 'Football', image: S('scr-11'), title: 'An evening match replay', text: 'Another replay channel, this one with the scoreline in the corner.' },
  { id: 'morning', tag: 'Networks', image: S('scr-14'), title: 'Network stations by city', text: 'Local stations of a major network, a morning show on screen and the guide showing what is next.' },
  { id: 'world-news', tag: 'World news', image: S('scr-08'), title: 'International news channels', text: 'A news category of all-day channels with the current programme beside the picture.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home regions' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K where it exists', text: 'Many channels and titles stream in 4K and the rest in Full HD. What you see also depends on your device and [your connection speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that works', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads inside supported apps, so you can see what is on tonight without searching.' },
  { icon: 'devices', title: 'No new hardware', text: 'Put a player app on a [screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help](/support/getting-started/#login-details) explains which one suits your app.' },
  { icon: 'grid', title: 'Tidy groups', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [line-up](/channels/) stays simple to browse.' },
  { icon: 'screens', title: 'One to three screens', text: 'Install the app on any device you like. The [screens in your plan](/pricing/) decide how many can play together.' },
  { icon: 'chat', title: 'Real people on the chat', text: 'Write to the [support team](/support/) at any hour and a person looks at your setup, not a script.' },
  { icon: 'gift', title: 'Test before you buy', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and your own internet line.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it free', text: 'Watch Tvlio on your own screen with a [free trial](/free-trial/) before you spend anything.' },
  { icon: 'plans', title: 'Clear prices', text: 'Every [plan card](/pricing/) shows the total, the length and the screens. No contract, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for homes in the USA, Canada and Europe, with channels from every part of the world.' },
];
