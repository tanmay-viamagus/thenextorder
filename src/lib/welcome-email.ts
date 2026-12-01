/**
 * The email a guest receives the moment the registration desk checks them in
 * (/checkin): "Viamagus presents The NEXT Order", a personal welcome from
 * Shreenath Rao, the evening's running order and the Viamagus booth with its
 * three practices (Operate, Modernize, Hire: the brochure's and the booth
 * backdrops' order and words). Guests know the evening as The NEXT Order; this
 * is where they meet Viamagus as the host behind it.
 *
 * Built for Gmail first (1 Dec 2026):
 *  - a header image (public/email/welcome-hero.jpg, made with the print tooling) and PNG logos: Gmail shows no SVG;
 *  - schema.org EventReservation markup (JSON-LD), so Gmail can show the evening as an event card;
 *  - a <style> block with media queries (Gmail honours them) on top of inline styles, which stay the fallback;
 *  - a hidden preheader padded so the inbox preview shows only it; tables, bulletproof buttons, alt text on every
 *    image, and well under Gmail's 102 KB clipping limit.
 *
 * Pure, like confirmation-email.ts, with no imports (the tests load it directly):
 * everything comes in as arguments, the greeting name and signature included.
 */
export type WelcomeFacts = {
  venue: string;
  agenda: { t: string; time?: string; kind?: string }[];
  /** the event site; the email's images live under it (/email/...) */
  siteUrl: string;
  /** who signs it, e.g. SIGNATORY from confirmation-email.ts */
  signatory: { name: string; title: string };
  /** ISO start, for the Gmail event card (content/event.ts) */
  start?: string | null;
  /** the venue's postal address, for the Gmail event card */
  address?: { street: string; locality: string; region: string; postalCode: string; country: string };
};

export type WelcomeInput = {
  /** the name to greet them by: greetingName() in confirmation-email.ts */
  greeting: string;
  /** full name and address, for the event card; without them the card is left out */
  name?: string;
  email?: string;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const C = {
  dark: "#0B0A0E",
  purple: "#6608A9",
  violet: "#7C3AED",
  lilac: "#C4B5FD",
  tint: "#F6F2FD",
  page: "#F1EEF6",
  ink: "#0B0A0E",
  ink2: "#5F5B6B",
  line: "#E7E3EE",
  muted: "#ABA5B8",
};
const SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const LABEL = `font:700 11px/1.4 ${SANS};letter-spacing:2px;text-transform:uppercase;`;

/** The booth's three practices, in the brochure's order, with the booth backdrops' taglines and the brochure's links. */
const PRACTICES = [
  { n: "01", verb: "Operate", colour: "#BE65FF", logo: "synthia-ai.png", w: 141, h: 25, alt: "Synthia AI",
    line: "The platform for AI‑native business operations.", url: "https://viamagus.com/synthia-ai" },
  { n: "02", verb: "Modernize", colour: "#00C7CE", logo: "velocity-ai.png", w: 168, h: 26, alt: "Velocity AI",
    line: "Agentic legacy application modernization & migration.", url: "https://viamagus.com/velocity-ai" },
  { n: "03", verb: "Hire", colour: "#F5B83D", logo: "select.png", w: 102, h: 23, alt: "Select",
    line: "Engineer‑vetted technology talent for GCCs in India.", url: "https://viamagusselect.ai" },
];

/** WhatsApp, as on every printed piece: Divya, +91 91106 36146. */
const WHATSAPP = `https://wa.me/919110636146?text=${encodeURIComponent("Hi, I’m at The NEXT Order and would like to talk to the Viamagus team.")}`;

/** A short, stable reference for the event card (FNV-1a of the address): no imports, so no crypto. */
function ref(email: string) {
  let h = 0x811c9dc5;
  for (const ch of email.toLowerCase()) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return `TNO-${h.toString(36).toUpperCase().padStart(7, "0")}`;
}

function eventCard(p: WelcomeInput, f: WelcomeFacts) {
  if (!p.name || !p.email || !f.start || !f.address) return "";
  const card = {
    "@context": "http://schema.org",
    "@type": "EventReservation",
    reservationNumber: ref(p.email),
    reservationStatus: "http://schema.org/ReservationConfirmed",
    underName: { "@type": "Person", name: p.name, email: p.email },
    reservationFor: {
      "@type": "Event",
      name: "The NEXT Order",
      url: f.siteUrl,
      startDate: f.start,
      organizer: { "@type": "Organization", name: "Viamagus", url: "https://viamagus.com" },
      location: {
        "@type": "Place",
        name: f.venue,
        address: {
          "@type": "PostalAddress",
          streetAddress: f.address.street,
          addressLocality: f.address.locality,
          addressRegion: f.address.region,
          postalCode: f.address.postalCode,
          addressCountry: f.address.country,
        },
      },
    },
  };
  // "<" escaped so nothing in a name can close the script
  return `<script type="application/ld+json">${JSON.stringify(card).replace(/</g, "\\u003c")}</script>`;
}

export function welcomeEmail(p: WelcomeInput, f: WelcomeFacts) {
  const name = p.greeting;
  const img = (file: string) => `${f.siteUrl.replace(/\/$/, "")}/email/${file}`;
  const subject = `Welcome to The NEXT Order, ${name}`;
  const preheader = "Viamagus presents The NEXT Order. You’re checked in, and the evening is yours.";
  const paras = [
    "Welcome. You’re checked in, and we’re delighted you’re here.",
    "Viamagus presents The NEXT Order: an evening for the leaders deciding what Hyderabad’s GCCs become next. We have kept the room small and the conversations honest, and we built every part of tonight around the people in it.",
    "Our team is with you all evening. Whatever you need, find anyone from Viamagus and consider it done.",
    "This is how we work with every customer. We go where they are, we take the trouble to understand what they are building, and we stay until it is right. Tonight we hope you get a feel for that.",
  ];
  const booth = "Do visit the Viamagus booth. It is where we show how we operate, modernize and hire for GCCs, and we would love to hear what you are working on.";
  const talk = "Tell us what you are working on and we will bring the right person from our team to you, tonight.";
  const P = `margin:0 0 18px;font:16px/1.7 ${SANS};color:${C.ink};`;

  const agendaRows = f.agenda
    .map(
      (a, i) => `<tr>
  <td valign="top" style="padding:14px 14px 14px 0;border-top:1px solid ${C.line};width:30px;font:700 12px/22px ${SANS};letter-spacing:1px;color:${C.violet};">${String(i + 1).padStart(2, "0")}</td>
  <td valign="top" style="padding:14px 0;border-top:1px solid ${C.line};">
    ${a.kind ? `<div style="${LABEL}font-size:10px;color:${C.ink2};padding-bottom:2px;">${esc(a.kind)}</div>` : ""}
    <div style="font:600 15px/1.45 ${SANS};color:${C.ink};">${esc(a.t)}</div>
  </td>
  <td valign="top" align="right" style="padding:14px 0 14px 10px;border-top:1px solid ${C.line};white-space:nowrap;">${
    a.time ? `<span style="display:inline-block;background:${C.tint};border-radius:999px;padding:3px 10px;font:700 11px/16px ${SANS};color:${C.purple};">${esc(a.time)}</span>` : ""
  }</td>
</tr>`,
    )
    .join("");

  const practiceRows = PRACTICES.map(
    (x) => `<tr><td style="padding:0 0 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
    <tr>
      <td width="6" style="width:6px;background:${x.colour};border-radius:8px 0 0 8px;font-size:0;line-height:0;">&nbsp;</td>
      <td style="background:#FAF8FC;border:1px solid ${C.line};border-left:0;border-radius:0 8px 8px 0;padding:16px 18px 16px 18px;">
        <div style="${LABEL}font-size:10px;color:${C.ink2};">${x.n} · ${x.verb}</div>
        <div style="padding:8px 0 6px;"><img src="${img(x.logo)}" width="${x.w}" height="${x.h}" alt="${x.alt}" style="display:block;border:0;height:${x.h}px;width:${x.w}px;"></div>
        <div style="font:500 15px/1.5 ${SANS};color:${C.ink};">${esc(x.line)}</div>
        <div style="padding-top:6px;"><a href="${x.url}" style="font:700 13px/1.4 ${SANS};color:${C.purple};text-decoration:none;">${esc(x.url.replace(/^https?:\/\//, ""))}&nbsp;&rarr;</a></div>
      </td>
    </tr>
  </table>
</td></tr>`,
  ).join("");

  const html = `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(subject)}</title>
${eventCard(p, f)}
<style>
  a { text-decoration: none; }
  @media only screen and (max-width: 620px) {
    .wrap { padding: 0 !important; }
    .card { border-radius: 0 !important; }
    .px { padding-left: 22px !important; padding-right: 22px !important; }
    .hero img { border-radius: 0 !important; }
    .h2 { font-size: 22px !important; }
    .btn a { display: block !important; text-align: center !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;">${esc(preheader)}${"&#8199;&#847;&zwnj;&nbsp;".repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
<tr><td align="center" class="wrap" style="padding:28px 12px;">
  <table role="presentation" class="card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden;">

    <tr><td class="hero" style="background:${C.dark};font-size:0;line-height:0;">
      <a href="${esc(f.siteUrl)}"><img src="${img("welcome-hero.jpg")}" width="600" alt="Viamagus presents The NEXT Order. You’re checked in." style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:16px 16px 0 0;color:#FFFFFF;font:700 28px/1.2 ${SANS};"></a>
    </td></tr>

    <tr><td class="px" style="background:${C.tint};padding:14px 40px;border-bottom:1px solid ${C.line};">
      <span style="${LABEL}font-size:10px;color:${C.violet};vertical-align:middle;">Tonight</span>
      <span style="font:600 14px/18px ${SANS};color:${C.ink};vertical-align:middle;padding-left:8px;">${esc(f.venue)}</span>
    </td></tr>

    <tr><td class="px" style="padding:36px 40px 10px;">
      <p style="${P}">Dear ${esc(name)},</p>
      ${paras.map((t) => `<p style="${P}">${esc(t)}</p>`).join("\n      ")}
      <p style="margin:26px 0 14px;font:16px/1.6 ${SANS};color:${C.ink};">With warm regards,</p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td valign="middle" style="padding-right:14px;"><img src="${img("shreenath-rao.jpg")}" width="56" height="56" alt="${esc(f.signatory.name)}" style="display:block;width:56px;height:56px;border-radius:28px;border:0;"></td>
        <td valign="middle">
          <div style="font:700 16px/1.35 ${SANS};color:${C.ink};">${esc(f.signatory.name)}</div>
          <div style="font:14px/1.4 ${SANS};color:${C.ink2};">${esc(f.signatory.title)}</div>
        </td>
      </tr></table>
    </td></tr>

    <tr><td class="px" style="padding:34px 40px 8px;">
      <div style="${LABEL}color:${C.violet};">This evening</div>
      <div class="h2" style="margin:8px 0 14px;font:800 24px/1.2 ${SANS};letter-spacing:-0.5px;color:${C.ink};">The running order</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${agendaRows}</table>
    </td></tr>

    <tr><td class="px" style="padding:34px 40px 4px;">
      <div style="${LABEL}color:${C.violet};">At the Viamagus booth</div>
      <div class="h2" style="margin:8px 0 10px;font:800 24px/1.2 ${SANS};letter-spacing:-0.5px;color:${C.ink};">Three practices. One Viamagus.</div>
      <p style="margin:0 0 20px;font:15px/1.65 ${SANS};color:${C.ink2};">${esc(booth)}</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${practiceRows}</table>
    </td></tr>

    <tr><td class="px" style="padding:18px 40px 40px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.dark};border-radius:14px;">
        <tr><td style="padding:28px 28px 30px;">
          <div style="font:800 20px/1.25 ${SANS};letter-spacing:-0.3px;color:#FFFFFF;">Have a conversation in mind?</div>
          <p style="margin:8px 0 20px;font:15px/1.6 ${SANS};color:${C.muted};">${esc(talk)}</p>
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="btn"><tr>
            <td style="background:#FFFFFF;border-radius:10px;"><a href="${WHATSAPP}" style="display:inline-block;padding:13px 22px;font:700 15px/1 ${SANS};color:${C.purple};text-decoration:none;border-radius:10px;">Message our team on WhatsApp</a></td>
          </tr></table>
          <p style="margin:14px 0 0;font:13px/1.5 ${SANS};color:${C.muted};">Or simply reply to this email.</p>
        </td></tr>
      </table>
    </td></tr>

    <tr><td class="px" style="background:${C.dark};padding:28px 40px 30px;">
      <a href="https://viamagus.com"><img src="${img("viamagus-white.png")}" width="82" height="28" alt="viamagus" style="display:block;width:82px;height:28px;border:0;color:#FFFFFF;font:600 16px ${SANS};"></a>
      <p style="margin:16px 0 0;font:12px/1.65 ${SANS};color:${C.muted};">Organised by Viamagus · Ecosystem partners AIKAM Global, TG MATH and Hyderabad Mavericks</p>
      <p style="margin:4px 0 0;font:12px/1.65 ${SANS};color:${C.muted};"><a href="${esc(f.siteUrl)}" style="color:${C.lilac};text-decoration:none;">${esc(f.siteUrl.replace(/^https?:\/\//, ""))}</a> · <a href="https://viamagus.com" style="color:${C.lilac};text-decoration:none;">viamagus.com</a> · Questions? Just reply to this email.</p>
    </td></tr>
    <tr><td style="font-size:0;line-height:0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td width="33%" height="6" style="background:#BE65FF;font-size:0;line-height:0;">&nbsp;</td><td width="34%" height="6" style="background:#00C7CE;font-size:0;line-height:0;">&nbsp;</td><td width="33%" height="6" style="background:#F5B83D;font-size:0;line-height:0;">&nbsp;</td>
      </tr></table>
    </td></tr>
  </table>
  <p style="margin:18px 0 0;font:12px/1.5 ${SANS};color:${C.ink2};">You’re receiving this because you were checked in at The NEXT Order.</p>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    "VIAMAGUS PRESENTS",
    "THE NEXT ORDER",
    `You’re checked in · ${f.venue}`,
    "",
    `Dear ${name},`,
    "",
    ...paras.flatMap((t) => [t, ""]),
    "With warm regards,",
    f.signatory.name,
    f.signatory.title,
    "",
    "THIS EVENING",
    ...f.agenda.map((a, i) => `${String(i + 1).padStart(2, "0")}  ${a.kind ? `${a.kind}: ` : ""}${a.t}${a.time ? ` (${a.time})` : ""}`),
    "",
    "AT THE VIAMAGUS BOOTH",
    booth,
    "",
    ...PRACTICES.map((x) => `${x.n} · ${x.verb.toUpperCase()} · ${x.alt}\n${x.line}\n${x.url}\n`),
    "HAVE A CONVERSATION IN MIND?",
    talk,
    `WhatsApp our team: ${WHATSAPP}`,
    "Or simply reply to this email.",
    "",
    `${f.siteUrl} · Questions? Just reply to this email.`,
  ].join("\n");

  return { subject, html, text };
}
