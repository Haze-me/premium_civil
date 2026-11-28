/**
 * Photography from Unsplash (https://unsplash.com/license), served by its CDN.
 * To self-host, put files in /public and replace `id` with a path starting "/".
 */
export const images = {
  hero: {
    id: 'photo-1599707254554-027aeb4deacd',
    alt: 'Two tower cranes beside a multi-storey building under construction',
  },
  aboutMain: {
    id: 'photo-1768677903496-becc4be07258',
    alt: 'Site worker in a high-visibility vest inspecting a large field of steel reinforcement',
  },
  aboutInset: {
    id: 'photo-1608303588026-884930af2559',
    alt: 'Two professionals reviewing architectural drawings on a desk',
  },
  why: {
    id: 'photo-1716037991590-c975184b37df',
    alt: 'Engineer in a white hard hat reviewing a drawing on site',
  },
  cta: {
    id: 'photo-1600965581129-eef8a214ec9d',
    alt: 'Welder working on a structural steel frame in warm evening light',
  },
  safety: {
    id: 'photo-1694521787162-5373b598945c',
    alt: 'Construction workers in safety gear fixing column reinforcement on a concrete slab',
  },

  // Inner page banners
  aboutBanner: {
    id: 'photo-1706581324170-d847716c4512',
    alt: 'Wide view of an active construction site with a tower crane',
  },
  servicesBanner: {
    id: 'photo-1718635753137-1cef790cbd44',
    alt: 'Aerial view of road bridges crossing at an interchange',
  },
  projectsBanner: {
    id: 'photo-1637393932938-b9c209e67d5c',
    alt: 'Facade of a long modern building with vertical fins',
  },
  approachBanner: {
    id: 'photo-1608303588026-884930af2559',
    alt: 'Two professionals reviewing architectural drawings on a desk',
  },
  contactBanner: {
    id: 'photo-1707823942892-3316eeb091a0',
    alt: 'Modern glass office building against a pale sky',
  },

  // Services
  earthworks: {
    id: 'photo-1575281923032-f40d94ef6160',
    alt: 'Excavator loading a dump truck during earthworks on a development site',
  },
  buildingWorks: {
    id: 'photo-1759044814269-f7ba07c97b5a',
    alt: 'Tall building under construction with a tower crane',
  },
  steelFrame: {
    id: 'photo-1527335988388-b40ee248d80c',
    alt: 'Multi-storey structural steel frame being erected by tower cranes',
  },
  viaducts: {
    id: 'photo-1510410493114-38f0a17d66ef',
    alt: 'Aerial view of three road bridges crossing open water',
  },
  planning: {
    id: 'photo-1716037991590-c975184b37df',
    alt: 'Engineer in a white hard hat checking a drawing',
  },
  network: {
    id: 'photo-1520594923568-1b5d82587f86',
    alt: 'Aerial view of a large network of interconnected elevated roads',
  },

  // Project concepts
  commercial: {
    id: 'photo-1602150137620-510810591dff',
    alt: 'Curved glass facade of a modern commercial building',
  },
  residential: {
    id: 'photo-1580587771525-78b9dba3b914',
    alt: 'Contemporary white residence with a landscaped lawn and pool',
  },
  highway: {
    id: 'photo-1496055401924-5e7fdc885742',
    alt: 'Aerial view of a multi-level highway interchange surrounded by trees',
  },
  bridge: {
    id: 'photo-1613694437268-b8b2a5f98f16',
    alt: 'Reinforced concrete arch bridge spanning a river',
  },
  warehouse: {
    id: 'photo-1649587345666-0f4ad68aa723',
    alt: 'Steel portal frame of a large industrial building being erected with mobile cranes',
  },
  urban: {
    id: 'photo-1639037179118-d1a475030792',
    alt: 'Aerial view of a busy urban road junction and the surrounding city blocks',
  },
};

export function imageUrl(id, width, quality = 72) {
  if (id.startsWith('/')) return id;
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function imageSrcSet(id, widths = [480, 768, 1080, 1440, 1920]) {
  if (id.startsWith('/')) return undefined;
  return widths.map((w) => `${imageUrl(id, w)} ${w}w`).join(', ');
}
