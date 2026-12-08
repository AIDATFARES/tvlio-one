import Image from 'next/image';

const total = 17;
const nums = Array.from({ length: total }, (_, i) => String(i + 1).padStart(2, '0'));
const rowA = nums;
const rowB = [...nums.slice(8), ...nums.slice(0, 8)];

function Row({ items, reverse }) {
  const list = [...items, ...items];
  return (
    <div className={`posters__row${reverse ? ' posters__row--rev' : ''}`}>
      <ul className="posters__track">
        {list.map((n, i) => (
          <li key={`${n}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image src={`/images/posters/tl-poster-${n}.webp`} alt="" width={320} height={480} sizes="110px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two slow rows of small posters drifting in opposite directions. Pauses on hover. */
export default function PosterStrip() {
  return (
    <div className="posters" role="group" aria-label="A sample of movie and series posters from the VOD library">
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
