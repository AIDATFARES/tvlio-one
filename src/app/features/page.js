import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tvlio Features: 4K IPTV, EPG Guide & 3 Screens';
const description =
  'Tvlio features: the best IPTV subscription with 50,000+ channels, 200,000+ VOD movies & series, 4K streams, an EPG guide, three logins and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV sorted like a real programme guide',
    text: 'Channels are grouped by type and country, each showing its logo and what is on right now. Jump between sport, news and entertainment with the remote and keep your favourites at the top.',
    points: ['50,000+ live channels', 'A now and next line in the EPG', 'Favourites and recents in most apps'],
    image: '/images/player/scr-14.webp',
    alt: 'Tvlio player listing network stations by city with a morning show on screen and the guide timeline underneath',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Films and series sit on their own shelves with posters, ratings and short plots. Episodes are grouped by season, and most players pick up at the minute you left.',
    points: ['Films and whole series', 'Posters, ratings and plot lines', 'Resume where you stopped in most apps'],
    image: '/images/player/scr-01.webp',
    alt: 'Tvlio 4K series category with rows of posters, release years and ratings',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'All your screens',
    title: 'One login, from the TV to the phone',
    text: 'Put the player on every device at home. Your plan sets how many play together, so a match, a drama and a cartoon can run at the same time.',
    points: ['1, 2 or 3 screens together', 'Smart TVs, sticks, MAG, phones and computers', 'A separate setup guide for each device'],
    image: '/images/sections/tl-device-lineup.webp',
    alt: 'Illustration of a TV, a laptop, a phone and a streaming stick all running Tvlio',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Tvlio"
        lead="Tvlio bundles live TV, a VOD library, a TV guide and three login types into one subscription. This page shows what each part means in everyday use, before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight things every plan includes" id="all-features-title">
            None of them is locked to a bigger [plan](/pricing/): the length and screen count change the price, not the features.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Logging in" title="Xtream, M3U or MAG: pick what fits" id="login-title">
            The team sends the login type that suits your device. The [getting started help](/support/getting-started/#login-details) goes through each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the VOD library together, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>A single web address that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See each feature on your own TV"
        text="Request a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'See the plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
