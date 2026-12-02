import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import tracks from '../assets/images/fox-pawprints.png';
import { availabilityStates } from '../data/identity/profile';
import { ENTRIES } from '../data/journey/entries';
import { projectLogoNames } from '../data/projects/logos';
import { technologyLogos } from '../data/technology-logos';
import { getJourneyLayout } from '../lib/journey';

// Feuille statique issue des mêmes données que les composants, y compris sans JavaScript.
export const GET: APIRoute = async () => {
  const mask = await getImage({ src: tracks, width: 540, format: 'webp', quality: 90 });
  const { rows, count } = getJourneyLayout(ENTRIES);
  const caps = new Set(
    rows.flatMap(({ lines }) =>
      lines.filter((line) => line.capped).map((line) => line.capProgress),
    ),
  );
  const rules = [
    `.fox-tracks { --fox-tracks-mask: url("${mask.src}"); }`,
    `[data-lanes="${Math.max(count, 1)}"] { --lanes: ${Math.max(count, 1)}; }`,
    ...Array.from({ length: count }, (_, lane) => `[data-lane="${lane}"] { --lane: ${lane}; }`),
    ...Array.from(caps, (cap) => `[data-cap-progress="${cap}"] { --cap-progress: ${cap}; }`),
    ...Object.entries(availabilityStates).map(
      ([status, { light, dark }]) =>
        `[data-availability="${status}"] { --availability-light: ${light}; --availability-dark: ${dark}; }`,
    ),
    ...Object.entries(projectLogoNames).map(
      ([id, logo]) =>
        `[data-project-logo="${id}"] {
        --logo-width: ${logo.gridWidth}px; --logo-height: ${logo.gridHeight}px;
        --logo-list-padding: ${logo.listPadding}px; --logo-mobile-padding: ${logo.mobilePadding}px;
        --logo-modal-scale: ${logo.modalScale ?? 1};
      }`,
    ),
    ...Object.entries(technologyLogos).map(
      ([name, logo]) => `[data-technology="${name}"] { --brand-color: #${logo.hex}; }`,
    ),
    '[data-technology="API"] { --brand-color: #7DD3FC; }',
    '[data-technology="DevOps & Cloud"] { --brand-color: var(--bark); }',
    '[data-technology="SQL"] { --brand-color: #80CBC4; }',
    '[data-technology="Symfony"], [data-technology="MariaDB"] { --brand-surface: #FFFFFF; }',
  ];
  return new Response(rules.join('\n'), { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
};
