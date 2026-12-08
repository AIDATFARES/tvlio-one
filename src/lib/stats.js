import { facts } from '@/config/site';

const plus = (n) => `${n.toLocaleString('en-US')}+`;

/** Headline service stats — only confirmed facts from config/site.js; a stat is hidden while its value is null. */
export function serviceStats() {
  return [
    facts.maxQuality && { value: '4K & FHD', label: '4K and Full HD streams' },
    facts.channelCount && { value: plus(facts.channelCount), label: 'live TV channels' },
    facts.vodCount && { value: plus(facts.vodCount), label: 'VOD movies and series' },
    facts.serverUptime && { value: facts.serverUptime, label: 'server uptime' },
  ].filter(Boolean);
}
