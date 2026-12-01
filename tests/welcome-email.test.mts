import assert from "node:assert/strict";
import { test } from "node:test";
import { welcomeEmail } from "../src/lib/welcome-email.ts";
import { greetingName, SIGNATORY } from "../src/lib/confirmation-email.ts";
import { agenda, event, venueAddress } from "../src/content/event.ts";

const facts = { venue: `${event.venue}, ${event.city}`, agenda, siteUrl: "https://thenextorder.events", signatory: SIGNATORY };
const mail = (name: string) => welcomeEmail({ greeting: greetingName(name) }, facts);

test("welcomes the guest by name, from Viamagus, with the evening's running order", () => {
  const { subject, html, text } = mail("Asha Rao");
  assert.equal(subject, "Welcome to The NEXT Order, Asha");
  assert.ok(html.includes("Dear Asha,") && text.includes("Dear Asha,"));
  assert.ok(html.includes("Viamagus presents") && text.startsWith("VIAMAGUS PRESENTS\nTHE NEXT ORDER"));
  assert.ok(html.includes("You’re checked in") && html.includes(">The Marvel, T-Hub, Hyderabad<") && text.includes("You’re checked in · The Marvel, T-Hub, Hyderabad"));
  for (const a of agenda) assert.ok(html.includes(a.t) && text.includes(a.t), a.t);
  assert.ok(html.includes("Viamagus booth") && text.includes("Viamagus booth"));
  assert.ok(html.includes(SIGNATORY.name) && text.includes(`${SIGNATORY.name}\n${SIGNATORY.title}`));
});

test("keeps a title in the greeting and escapes what the desk typed", () => {
  assert.match(mail("Dr. Meera Iyer").subject, /Dr\. Meera Iyer$/);
  const { html } = mail("<b>Sam</b>");
  assert.ok(html.includes("Dear &lt;b&gt;Sam&lt;/b&gt;,") && !html.includes("<b>Sam</b>"));
});

test("no dates, no dashes in the copy, and the Viamagus spelling", () => {
  const { html, text } = mail("Asha");
  assert.ok(!/December|ViaMagus|Viamagus Select/.test(html + text));
  assert.ok(!/—|–/.test(text));
});

test("Gmail event card: an EventReservation for the evening, only when the guest's name and address are known", () => {
  const withCard = welcomeEmail(
    { greeting: "Asha", name: "Asha Rao", email: "asha@example.com" },
    { ...facts, start: event.start, address: venueAddress },
  );
  const m = withCard.html.match(/<script type="application\/ld\+json">(.+?)<\/script>/);
  assert.ok(m, "no JSON-LD");
  const card = JSON.parse(m![1]);
  assert.equal(card["@type"], "EventReservation");
  assert.equal(card.underName.name, "Asha Rao");
  assert.equal(card.reservationFor.startDate, event.start);
  assert.equal(card.reservationFor.location.address.addressLocality, "Hyderabad");
  assert.match(card.reservationNumber, /^TNO-[0-9A-Z]{7}$/);
  assert.ok(!mail("Asha").html.includes("application/ld+json"));
  const evil = welcomeEmail({ greeting: "x", name: "</script><b>x", email: "a@b.co" }, { ...facts, start: event.start, address: venueAddress });
  assert.ok(!evil.html.includes("</script><b>"));
});

test("the booth: Operate, Modernize, Hire in the brochure's order, with images Gmail can show", () => {
  const { html, text } = mail("Asha");
  const order = ["Operate", "Modernize", "Hire"].map((v) => html.indexOf(`· ${v}<`));
  assert.ok(order.every((i) => i > 0) && order[0] < order[1] && order[1] < order[2], String(order));
  assert.ok(!/\bBuild\b/.test(html + text), "the practice is Modernize now");
  for (const src of html.match(/<img [^>]*>/g)!) assert.ok(!/\.svg"/.test(src) && /alt="/.test(src), src);
  assert.ok(Buffer.byteLength(html) < 102 * 1024, "Gmail clips past 102 KB");
});
