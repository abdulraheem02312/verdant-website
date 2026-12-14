/**
 * URL of a file in /public that also works when the site is served from a subfolder
 * (GitHub Pages serves it from /verdant-website/). In development the base is just "/".
 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
