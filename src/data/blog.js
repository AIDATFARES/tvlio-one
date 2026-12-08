import { countWords, readingMinutes } from '@/lib/article';
import fixBuffering from './posts/fix-iptv-buffering';
import whichPlan from './posts/which-iptv-plan-to-buy';

/**
 * Blog articles (exactly two). Each lives in ./posts/<slug>.js, written in the light
 * Markdown-style format parsed by lib/article.js. If a slug changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [whichPlan, fixBuffering].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
