/**
 * Verified event facts only.
 *
 * Every field stays `null` until Viamagus confirms it; the UI then shows the
 * neutral fallback instead of a guessed value. Filling these in is the single
 * biggest lever on whether a GCC leader says yes — see docs/self-audit.md.
 */
export type EventDetails = {
  /** e.g. "Thursday, 12 March 2027" */
  date: string | null;
  /** e.g. "From 3:30 PM IST" */
  time: string | null;
  /** ISO start, for calendars and structured data */
  start: string | null;
  /** e.g. "Bengaluru" */
  city: string | null;
  venue: string | null;
  /** e.g. "Closed-door · 30 GCC leaders · Chatham House rule" */
  format: string | null;
  // speakers and panellists live in content/speakers.ts
  /** The confirmed RSVP destination. */
  registrationUrl: string | null;
};

// confirmed in the event brochure (Oct 2026); the hall, The Marvel, as the event's printed pieces name it (Nov 2026)
export const event: EventDetails = {
  date: "Thursday 3 December 2026",
  time: "From 3:30 PM IST",
  start: "2026-12-03T15:30:00+05:30",
  city: "Hyderabad",
  venue: "The Marvel, T-Hub",
  format: "By invitation",
  registrationUrl: null,
};

/** T-Hub's postal address, for the event card Gmail shows on the check-in email (src/lib/welcome-email.ts).
 *  1 Dec 2026: Raidurgam is confirmed; the PIN code 500081 is still to be checked against T-Hub's own listing. */
export const venueAddress = {
  street: "T-Hub, Knowledge City Road, Raidurgam",
  locality: "Hyderabad",
  region: "Telangana",
  postalCode: "500081",
  country: "IN",
};

/** The event's own address, for links that travel (a forwarded invitation, the calendar file). */
export const siteAddress = "https://thenextorder.events";

/** "Send them the invitation": an email the visitor writes to a colleague, with the link to request a place. */
export const shareMailto = (() => {
  const subject = "The NEXT Order · 3 December · T-Hub";
  const body = [
    "I thought you should be in the room for this.",
    "",
    "The NEXT Order: an invite-only symposium for Hyderabad’s GCC leaders and decision-makers on how AI is reshaping the way centres hire, build and lead.",
    "Thursday 3 December 2026, from 3:30 PM IST, at T-Hub, Hyderabad.",
    "",
    `See the evening and request your place: ${siteAddress}/?ref=share`,
  ].join("\n");
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
})();

/** Until a dedicated RSVP exists, interest goes to the official Viamagus contact section. */
export const interestUrl = "https://viamagus.com/#contact";

/** The contact address published on viamagus.com (verified Oct 2026). The invitation form addresses requests here. */
export const contactEmail = "hi@viamagus.com";

export const pending = "To be announced";

/** What is already true about the event, from the brief. */
export const knownFacts = {
  audience: "Hyderabad’s GCC leaders",
  host: "Viamagus",
  /** ecosystem partners, as the brochure credits them (23 Nov: TG MATH stays, as agreed with the organisers) */
  partner: "AIKAM Global, TG MATH and Hyderabad Mavericks",
  /** the brochure’s line on the partner */
  partnerLine:
    "Hyderabad Mavericks is a group of leaders supporting Hyderabad as a thriving ecosystem for GCC growth, innovation and start-ups.",
};

/** Organised by — the final brochure's lines, verbatim. Sits with the agenda. */
export const organisers: { role: string; name: string; line?: string; logo?: "partners" }[] = [
  {
    role: "Organised by",
    name: "Viamagus",
    line: "Viamagus is a technology company that builds platforms and solutions for large MNCs and GCCs, and the AI talent to run them.",
  },
  {
    // the brochure's page 4: "Ecosystem partners", the three logos, no line
    role: "Ecosystem partners",
    name: "AIKAM Global, TG MATH and Hyderabad Mavericks",
    logo: "partners",
  },
];

/**
 * The tentative agenda, from the organisers' storyline of 12 Nov 2026 (the panel and talk titles are the
 * brochure's). Only the start is timed; the rest is announced later. Guests see what happens, not who
 * runs it behind the scenes: follow-ups and reminders stay off the site.
 */
export const agenda: {
  k: string;
  t: string;
  time?: string;
  kind?: string;
  tag?: string;
  /** shown in place of the title on the site, which stays its alt text; the email keeps the words */
  logo?: { src: string; width: number; height: number };
}[] = [
  { k: "arrive", time: "3:30 PM IST", t: "Arrival, registration and high tea" },
  { k: "welcome", t: "Welcome address" },
  // confirmed 21 Nov; his card is in content/speakers.ts
  { k: "keynote", kind: "Keynote", t: "Keynote address by Phani Nagarjuna" },
  { k: "panel-1", kind: "Panel discussion", t: "Rethinking GCC strategy in an AI-first world" },
  // the topic is still to be confirmed with Sheena Bhalla; this is the brochure's
  { k: "talk", kind: "Expert talk", t: "Adopting responsible AI" },
  // 21 Nov: the founders' talk became a partner presentation by Shreenath Rao, set like the keynote (organisers)
  { k: "founders", kind: "Partner presentation", t: "Partner presentation by Shreenath Rao" },
  { k: "panel-2", kind: "Panel discussion", t: "Hiring and people leadership in the age of the agentic workforce" },
  // TG MATH's address came off on 20 Nov: TG MATH is no longer part of the event (it has separated from T-Hub)
  { k: "closing", t: "Closing address" },
  { k: "dinner", t: "Cocktail dinner" },
];
// 21 Nov: no longer tentative; the same words as the brochure's agenda page
export const agendaNote = "Doors open at 3:30 PM. The evening runs in this order.";

export function whenWhere(e: EventDetails = event): string | null {
  const parts = [e.date, [e.venue, e.city].filter(Boolean).join(", ")].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}

/** Post-event continuity: the recap frame renders only once real material exists. */
export const recap: {
  summary: string | null;
  insights: { title: string; body: string }[];
  photos: { src: string; alt: string }[];
} = {
  summary: null,
  insights: [],
  photos: [],
};

export const officialLinks = {
  viamagus: "https://viamagus.com/",
  velocity: "https://viamagus.com/velocity-ai",
  synthia: "https://viamagus.com/synthia-ai",
  select: "https://www.viamagusselect.ai/",
  linkedin: "https://www.linkedin.com/company/viamagus",
  privacy: "https://viamagus.com/privacy-policy",
} as const;

/** One line: when and where, e.g. "Thursday 3 December 2026 · From 3:30 PM IST · T-Hub, Hyderabad". Unconfirmed parts say so. */
export function statusLine(e: EventDetails = event): string {
  const place = [e.venue, e.city].filter(Boolean).join(", ");
  const parts: string[] = [];
  if (e.date) parts.push(e.date);
  if (e.time) parts.push(e.time);
  if (e.venue) parts.push(place);
  else {
    if (e.city) parts.push(e.city);
    parts.push(e.date ? "Venue to be announced" : "Date & venue to be announced");
  }
  return parts.join(" · ");
}
