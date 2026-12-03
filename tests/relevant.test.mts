import assert from "node:assert/strict";
import { test } from "node:test";
import { findRelevant, normName, relevantDetail, relevantMatcher, relevantPeople } from "../src/content/relevant.ts";

test("the organisers' list is the 10 confirmed guests", () => {
  assert.equal(relevantPeople.length, 10);
  for (const p of relevantPeople) for (const e of p.emails) assert.equal(e, e.trim().toLowerCase(), p.name);
  for (const p of relevantPeople) assert.ok(p.fit === "Good" || p.fit === "High", p.name);
});

test("matches by email, ignoring case and spaces", () => {
  assert.equal(findRelevant({ name: "Someone Else", email: "bchint03@amgen.com" })?.name, "Balakrishna Chintala");
  assert.equal(findRelevant({ name: "", email: "  Sumoya.Ghosh@TheHartford.com " })?.name, "Sumoya Ghosh");
  assert.equal(findRelevant({ name: "", email: "SATHBIRK@vertafore.com" })?.organisation, "Vertafore");
});

test("matches the corrected address as well as the misspelt one", () => {
  assert.equal(findRelevant({ name: "K. Varanasi", email: "varanasihr@gmail.com" })?.name, "Kalyan Varanasi");
  assert.equal(findRelevant({ name: "K. Varanasi", email: "varanasihr@gmsil.com" })?.name, "Kalyan Varanasi");
});

test("falls back to the name when the email differs", () => {
  assert.equal(findRelevant({ name: "  avinash   KEDARI ", email: "avinash@hondadii.com" })?.organisation, "Honda Digital Innovation India");
  assert.equal(findRelevant({ name: "Dr. Jemin Mehta", email: "" })?.name, "Jemin Mehta");
  assert.equal(normName("Dr.  Suraj   Bhansali"), "suraj bhansali");
});

test("people dropped from the 2 Dec list are no longer tagged", () => {
  assert.equal(findRelevant({ name: "Dr Ambuj Chaturvedi", email: "chatua3@medtronic.com" }), null);
  assert.equal(findRelevant({ name: "Sree Varshini", email: "svarshini@modeln.com" }), null);
  assert.equal(findRelevant({ name: "Suresh", email: "suresh@healtheon.ai" }), null);
});

test("no match for someone not on the list", () => {
  assert.equal(findRelevant({ name: "Asha Rao", email: "asha@example.com" }), null);
  assert.equal(findRelevant({ name: "", email: "" }), null);
  // a surname alone, or a different first name, is not enough
  assert.equal(findRelevant({ name: "Mehta", email: "" }), null);
  assert.equal(findRelevant({ name: "Ravi Mehta", email: "ravi@example.com" }), null);
});

test("a custom list, and the tooltip line", () => {
  const m = relevantMatcher([{ name: "Asha Rao", emails: ["asha@example.com"], organisation: "Acme", fit: "Good", note: "HR Head" }]);
  assert.equal(m({ name: "ASHA RAO", email: "" })?.organisation, "Acme");
  assert.equal(m({ name: "Kiran Pisapati", email: "" }), null);
  assert.equal(relevantDetail({ name: "x", emails: [], organisation: "", fit: "Good", note: "HR Head" }), "Fit: Good · HR Head");
  assert.equal(relevantDetail({ name: "x", emails: [], organisation: "" }), "");
});
