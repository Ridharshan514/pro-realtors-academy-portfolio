export const SITE_URL = "https://www.prorealtorsacademy.com";
export const SITE_NAME = "Pro Realtors Academy";

export function pageTitle(title: string) {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export function pageUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).href;
}

export function robotsDirective(noindex: boolean) {
  return noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
}