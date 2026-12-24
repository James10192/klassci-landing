// Public scheduling link configured by the site owner; never a personal Meet room.
export function demoBookingUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port || url.hash || url.search) return null;
    const google = url.hostname === "calendar.google.com" && /^\/calendar\/appointments\/schedules\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
    const short = url.hostname === "calendar.app.google" && /^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
    return google || short ? url.href : null;
  } catch {
    return null;
  }
}

export function demoPath(locale: string): string {
  return `/${locale === "en" ? "en" : "fr"}/demonstration`;
}
