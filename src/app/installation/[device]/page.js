import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Tvlio on a Firestick or Fire TV: download a player from the Amazon Appstore, enter your login and open 50,000+ channels in up to 4K. Quick steps, 24/7 help.',
  'android-tv': 'Tvlio on Android TV and Google TV: install a Google Play player, sign in and watch live TV and 200,000+ VOD titles on the big screen. Fixes and help included.',
  'samsung-tv': 'Tvlio on a Samsung Smart TV with no extra box: pick a player in Samsung Apps, link your playlist and watch in 4K with the EPG guide. Troubleshooting inside.',
  'lg-tv': 'Tvlio on an LG Smart TV: add a webOS player from the LG Content Store, connect your playlist and stream live sport and films, no extra hardware. Fixes inside.',
  'apple-tv': 'Tvlio on Apple TV: get an App Store player, sign in with the Siri Remote and enjoy live channels and 4K movies on tvOS. Clear steps and 24/7 WhatsApp help.',
  mag: 'Tvlio on a MAG box: send the MAC address, type in the portal URL, restart and the channels load with the EPG. Error fixes and 24/7 WhatsApp help included.',
  iphone: 'Tvlio on iPhone and iPad: install a player, sign in and take live TV and series anywhere, then send it to the TV with AirPlay at home. Fast setup, 24/7 help.',
  android: 'Tvlio on Android phones and tablets: install a Google Play player, sign in and watch live TV on the move, or cast it to your TV in one tap. Steps and fixes.',
  windows: 'Tvlio on a Windows PC: watch live TV and 4K movies with a Microsoft Store player or VLC and your M3U link. Simple steps plus quick fixes and 24/7 help.',
  mac: 'Tvlio on a Mac: turn a MacBook or iMac into a TV with a native player or VLC, with 50,000+ live channels and 200,000+ VOD titles. Easy steps and fixes.',
};

const guideTitle = (name) => {
  const long = `Tvlio on ${name}: Setup Guide in Minutes`;
  return long.length <= 60 ? long : `Tvlio on ${name}: Setup Guide`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Tvlio setup guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching 50,000+ channels, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Help me live
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need first</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up Tvlio on {g.device.short}, step by step</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>If {g.device.short} gives you trouble</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide links">
            <div className="card">
              <p className="heading-style guide-aside__title">Lost at a step?</p>
              <p style={{ marginBottom: 16 }}>Send the device model and a photo of the screen, or search the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Ask in WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Handy links</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/">Getting started</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Pick a [Tvlio plan](/pricing/) or [ask for a free trial](/free-trial/). Your login reaches you on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Write to the team"
      />
    </>
  );
}
