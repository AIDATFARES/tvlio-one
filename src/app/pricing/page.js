import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Tvlio IPTV Plans: 3, 6 & 12 Months from $35';
const description =
  'Tvlio plans: the best IPTV subscription from $35 with 50,000+ channels, 200,000+ VOD movies & series in 4K, 1 to 3 screens, a free trial and a 5-day refund.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Choose your Tvlio plan: 3, 6 or 12 months, up to 3 screens"
        lead="All Tvlio plans carry the same 50,000+ [live channels](/channels/), 200,000+ VOD titles, 4K and Full HD picture, EPG guide and 24/7 WhatsApp help. The only choices are how long it runs and how many screens play together, and the longer the plan, the less each month costs."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="The plans" title="Set the screens, compare the lengths" id="all-title">
            Flip the screen switch and all three prices change at once. Two screens cost 10% less than two separate 1-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Step by step" title="Rather build your plan in two clicks?" id="builder-title">
            Pick the screens, then the months. The total, the monthly cost and the WhatsApp message update with each click, and the button sends your exact selection to the team.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Not sure yet?" title="Watch first, pay afterwards" id="inc-title">
              Send the team your device and the channels you cannot miss, and test access returns on WhatsApp. No card, no strings. Still weighing options? Our [plan guide](/blog/which-iptv-plan-to-buy/) shows how to choose.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Get a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask in the chat</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Want to resell?</h3>
                <p>The <Link href="/reseller/">reseller programme</Link> sells credit packs from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plans, screens and payment answered" id="pfaq-title">
            Looking for something else? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Two plans look right?"
        text="Say who watches and on which screens and we will name the better fit. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
