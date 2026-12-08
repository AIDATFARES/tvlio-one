import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tvlio About Us: a 4K IPTV Service, Explained';
const description =
  'Tvlio is the best IPTV subscription for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD in 4K, a free trial, 24/7 help. Also typed TVLIO.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you choose knowing the facts.' },
  { icon: 'devices', title: 'Hardware you own', text: 'It runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) deals with one device, so you read only what applies to you.' },
  { icon: 'chat', title: 'People who reply', text: 'Your message reaches a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind Tvlio"
        lead="Tvlio is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a dish on the wall or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/tl-world-reel.webp" alt="Illustration of a globe tying the USA, Canada and Europe to channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Tvlio streams live channels and a VOD library over your home internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send, and the line-up shows up sorted by type and country.
            </p>
            <h2>How the name is written</h2>
            <p>
              The service is called Tvlio. Some people type TVLIO, Tv Lio or Tvlio IPTV instead, and every one of those spellings brings you to this website. Behind the name is a simple promise: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and every step explained in everyday words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Tvlio in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four things we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            Tvlio is aimed at viewers in the USA, Canada and Europe, with national and local channels from those regions beside packages from the rest of the world. Looking for something particular? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Room for resellers</h2>
          <p>
            Independent sellers can offer Tvlio to their own customers through the <Link href="/reseller/">reseller programme</Link>, with a personal panel and credit packs priced by volume.
          </p>
          <h2>Content owners come first</h2>
          <p>
            A public <Link href="/dmca/">copyright policy</Link> explains how rights holders reach us, and valid notices are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to speak to a person?" text="Write to the team on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
