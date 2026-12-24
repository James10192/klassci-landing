import assert from "node:assert/strict";
import { demoBookingUrl, demoPath } from "../lib/marketing/demo-booking.ts";
assert.equal(demoPath("fr"), "/fr/demonstration");
assert.equal(demoPath("en"), "/en/demonstration");
const long = "https://calendar.google.com/calendar/appointments/schedules/TEST_ONLY";
const short = "https://calendar.app.google/TEST_ONLY";
assert.equal(demoBookingUrl(long), long);
assert.equal(demoBookingUrl(short), short);
for(const url of [undefined,"","javascript:alert(1)","http://calendar.app.google/test","https://calendar.app.google.evil.test/test","https://calendar.google.com/calendar/u/0","https://meet.google.com/aaa-bbbb-ccc","https://user@calendar.app.google/test","https://calendar.app.google/test#private","https://calendar.app.google:8080/test","https://calendar.app.google/test?redirect=https://example.com","https://calendar.app.google/%2Ftest","https://calendar.google.com/calendar/appointments/schedules/%2e%2e"]){
 assert.equal(demoBookingUrl(url),null);
}
console.log("PASS: approved booking URL format and localized paths");
