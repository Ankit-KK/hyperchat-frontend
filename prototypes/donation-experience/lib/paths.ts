/** Empty for standalone development; set at build time for the existing site. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const assetPath = (path: string) => `${basePath}${path}`;
export const viewerPath = `${basePath}/`;
export const studioPath = `${basePath}/preview/`;
