/** Every route of the site, language-neutral. Each exists in English (root) and Portuguese (/pt). */
export const neutralPaths = [
  '/',
  '/open-source/',
  '/projects/catscribe/',
  '/projects/seon/',
  '/projects/asset-pipeline/',
];

export const allPaths = neutralPaths.flatMap((p) => [p, `/pt${p}`]);
