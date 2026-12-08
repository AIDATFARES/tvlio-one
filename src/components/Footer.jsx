import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
            <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Want help picking a plan?</p>
            <p>Say which device you have and which channels matter to you. Someone replies on WhatsApp whatever the hour.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Open WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">Tvlio</Link> brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series to the Smart TV, stick, phone or computer you already own. <Link href="/pricing/">Plans begin at $35</Link> and the <Link href="/support/">support team</Link> answers day and night.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} Tvlio. All rights reserved.</p>
          <p>Names of devices, apps and channels belong to their owners and are used only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
