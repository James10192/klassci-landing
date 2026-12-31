import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const site = process.env.SITE_URL || "http://127.0.0.1:3100";
const output = "audit-typographie";
await mkdir(output, { recursive: true });
const routes = ["", "/universite", "/grande-ecole", "/college", "/lms", "/nanan", "/diagnostic", "/demonstration", "/solutions/scolarite", "/solutions/finance", "/solutions/gouvernance", "/outils/recettes", "/outils/charge-administrative", "/a-propos", "/securite", "/confidentialite", "/mentions-legales"];
const scenarios = [
  { locale: "fr", width: 1440, height: 900, theme: "light" },
  { locale: "en", width: 390, height: 844, theme: "dark" },
];
for (const scenario of scenarios) {
  const { locale, width, height, theme } = scenario;
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ["--no-sandbox", "--disable-dev-shm-usage", ...(process.env.CHROMIUM_PATH ? ["--single-process", "--no-zygote"] : [])],
  });
  try {
    const page = await browser.newPage({ viewport: { width, height }, colorScheme: theme, reducedMotion: "reduce" });
    await page.addInitScript(theme => localStorage.setItem("theme", theme), theme);
    let reference;
    for (const route of [...routes, "/docs/lms", ...(locale === "fr" ? ["/blog", "/blog/calcul-moyennes-bulletins-cote-divoire"] : [])]) {
      const url = "/" + locale + route;
      const response = await page.goto(site + url, { waitUntil: "domcontentloaded" });
      assert.equal(response?.status(), 200, url);
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(() => {
        const first = el => getComputedStyle(el).fontFamily.split(",")[0].trim().replace(/['"]/g, "");
        const visible = el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
        const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(visible).map(el => ({
          text: el.textContent.trim().slice(0, 90), family: first(el), weight: Number(getComputedStyle(el).fontWeight), edukwe: Boolean(el.closest(".edukwe-page,.edukwe-showcase")),
          tag:el.tagName, size:parseFloat(getComputedStyle(el).fontSize), leading:parseFloat(getComputedStyle(el).lineHeight)
        }));
        return { body: first(document.body), h1: first(document.querySelector("h1") || document.body), headings, overflow: document.documentElement.scrollWidth > innerWidth };
      });
      if (route === "") reference = result.h1;
      assert.ok(reference && !/Georgia|serif$|system-ui/i.test(reference), "hero font must be loaded locally");
      assert.equal(result.body, reference, url + " base family");
      assert.ok(result.headings.length > 0, url + " headings");
      // Product-specific Horizon typography is intentionally scoped to EDUKWE.
      assert.deepEqual(result.headings.filter(h => h.family !== (h.edukwe ? "Manrope" : reference)), [], url + " heading family");
      assert.deepEqual(result.headings.filter(h => h.weight < 400), [], url + " unsupported light weight");
      const large=result.headings.filter(h=>h.tag==="H1"||h.size>=27);
      assert.deepEqual(large.filter(h=>Math.abs(h.leading-h.size*(h.edukwe?1.16:1.25))>.15),[],url+" display titles must have the product’s scoped line-height");
      assert.equal(result.overflow, false, url + " horizontal overflow");
      if (["", "/college", "/diagnostic", "/nanan", "/lms"].includes(route)) {
        // Ensure the visible imagery has decoded before collecting visual evidence.
        await page.evaluate(async () => {
          const images = [...document.images].filter(img => {
            const rect = img.getBoundingClientRect();
            return rect.width && rect.height && rect.bottom > 0 && rect.top < innerHeight;
          });
          await Promise.race([Promise.allSettled(images.map(img => img.decode())), new Promise(resolve => setTimeout(resolve, 3500))]);
        });
        await page.screenshot({ path: output + "/" + locale + (route || "/accueil").replaceAll("/", "-") + "-" + width + ".png" });
        if (route === "") {
          const title = page.locator("#identity-heading");
          await title.scrollIntoViewIfNeeded();
          await page.screenshot({path: output + "/" + locale + "-accueil-identite-" + width + ".png"});
          await page.locator("#optional-heading").scrollIntoViewIfNeeded();
          await page.screenshot({path: output + "/" + locale + "-accueil-fin-" + width + ".png"});
        }
      }
      console.log("PASS", url, width, theme, result.headings.length + " headings", reference);
    }
  } finally {
    await browser.close();
  }
}
