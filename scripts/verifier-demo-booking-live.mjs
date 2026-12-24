// Only exercise the actual application entry point; never follow the redirect
// or contact a Google Calendar account from CI.
import assert from "node:assert/strict";
const site = process.env.SITE_URL || "http://127.0.0.1:3101";
for (const locale of ["fr", "en"]) {
  const response = await fetch(site + "/" + locale + "/demonstration", {redirect: "manual"});
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), "https://calendar.app.google/KLASSCI_TEST_ONLY");
  assert.match(response.headers.get("cache-control") || "", /no-store|no-cache|private/);
  console.log("PASS native booking redirect", locale);
}
