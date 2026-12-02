import assert from "node:assert/strict";
import { test } from "node:test";
import { findRelevant, normName, relevantDetail, relevantMatcher, relevantPeople } from "../src/content/relevant.ts";

test("the organisers' list has all 50 people", () => {
  assert.equal(relevantPeople.length, 50);
  for (const p of relevantPeople) for (const e of p.emails) assert.equal(e, e.trim().toLowerCase(), p.name);
});

test("matches by email, ignoring case and spaces", () => {
  assert.equal(findRelevant({ name: "Someone Else", email: "chatua3@medtronic.com" })?.name, "Dr Ambuj Chaturvedi");
  assert.equal(findRelevant({ name: "", email: "  Victorjoseph.Kancharkuntla@MetLife.com " })?.name, "Victor Joseph K");
  assert.equal(findRelevant({ name: "", email: "SVARSHINI@modeln.com" })?.organisation, "Model N");
});

test("matches the alternate addresses from the Note column", () => {
  assert.equal(findRelevant({ name: "K. Varanasi", email: "varanasihr@gmail.com" })?.name, "Kalyan Varanasi");
  assert.equal(findRelevant({ name: "A Jha", email: "ashish.jha@alterdomus.com" })?.name, "Ashish Jha");
});

test("falls back to the name when the email differs or is missing", () => {
  assert.equal(findRelevant({ name: "Sobhan Panigrahy", email: "" })?.organisation, "Novartis");
  assert.equal(findRelevant({ name: "  sobhan   PANIGRAHY ", email: "sobhan@novartis.com" })?.name, "Sobhan Panigrahy");
  // "Dr" is dropped on either side
  assert.equal(findRelevant({ name: "Ambuj Chaturvedi", email: "ambuj@example.com" })?.name, "Dr Ambuj Chaturvedi");
  assert.equal(findRelevant({ name: "Dr. Kiran Pisapati", email: "" })?.name, "Kiran Pisapati");
  assert.equal(normName("Dr.  Suraj   Bhansali"), "suraj bhansali");
});

test("no match for someone not on the list", () => {
  assert.equal(findRelevant({ name: "Asha Rao", email: "asha@example.com" }), null);
  assert.equal(findRelevant({ name: "", email: "" }), null);
  // a surname alone, or a different first name, is not enough
  assert.equal(findRelevant({ name: "Jha", email: "" }), null);
  assert.equal(findRelevant({ name: "Ravi Jha", email: "ravi@example.com" }), null);
});

test("one-word names match by email only, so a namesake isn't tagged", () => {
  assert.equal(findRelevant({ name: "Suresh", email: "suresh@example.com" }), null);
  assert.equal(findRelevant({ name: "Suresh", email: "suresh@healtheon.ai" })?.organisation, "Healtheon");
});

test("a custom list, and the tooltip line", () => {
  const m = relevantMatcher([{ name: "Asha Rao", emails: ["asha@example.com"], organisation: "Acme", fit: "Good", note: "HR Head" }]);
  assert.equal(m({ name: "ASHA RAO", email: "" })?.organisation, "Acme");
  assert.equal(m({ name: "Kiran Pisapati", email: "" }), null);
  assert.equal(relevantDetail({ name: "x", emails: [], organisation: "", fit: "Good", note: "HR Head" }), "Fit: Good · HR Head");
  assert.equal(relevantDetail({ name: "x", emails: [], organisation: "" }), "");
});
