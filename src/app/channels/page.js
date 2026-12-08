import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tvlio Channels: 50,000+ Live TV Channels in 4K';
const description =
  'Tvlio channel line-up: the best IPTV subscription with 50,000+ channels and 200,000+ VOD movies & series in 4K, covering live sport, news, kids and world TV.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & VOD"
        title="A line-up of 50,000+ channels and 200,000+ VOD titles"
        lead="Tvlio arranges its channels by type and country, so live sport, news, kids’ TV and world packages are quick to find. Every [plan](/pricing/) includes all of it in 4K or Full HD, with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="What the line-up looks like in a real player" id="gallery-title">
            Every capture was taken in a player app signed in to the service: live games next to the guide, networks and local stations, premium drama and VOD shelves. Scroll along the strip and open any image full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Fancy these channels on your own TV?</p>
              <p>Choose a <Link href="/pricing/">plan</Link>, or see whether your <Link href="/devices/">device</Link> is supported first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="Line-up map" title="Five areas behind one login" id="groups-title">
            Channel names change over time, so rather than a list that goes out of date, here is how the line-up is laid out. Need one particular channel? [Ask us](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/sections/tl-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe to channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Quality" title="What shows up on your screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Plenty of channels and titles play in 4K and the rest in Full HD. Your connection and device decide the ceiling, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A working TV guide.</strong> A now and next line for every channel in apps that support EPG. Empty guide? Try this <Link href="/support/troubleshooting/#blank-guide">quick fix</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are built for busy evenings and big events. If a channel acts up, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to check.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check your favourite channel is there"
        text="Ask before you pay, or look for it yourself in a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See the Tvlio plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
