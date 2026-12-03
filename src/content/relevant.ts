/**
 * The organisers' "relevant" list. 3 Dec: cut to the 10 guests marked "Confirm" (ICP fit Good or High), from the
 * 50 on the 2 Dec list. The check-in page (/checkin) tags each of them "Relevant".
 *
 * A guest is on the list if their email matches one here (trimmed, any case),
 * or failing that if their name does (any case, no "Dr", spaces collapsed):
 * some addresses on the sheet differ from what the guest gave us (a typo, an
 * alumni address instead of the work one). Names of one word match by email
 * only, so a namesake isn't tagged by mistake.
 *
 * Pure, with no imports (tests/relevant.test.mts loads it directly).
 */
export type RelevantPerson = {
  name: string;
  /** every address we know for them, lowercase; the first is the one on the sheet */
  emails: string[];
  organisation: string;
  /** ICP fit from the sheet, where it was given */
  fit?: string;
  note?: string;
};

export const relevantPeople: RelevantPerson[] = [
  { name: "Pankaj Choudhary", emails: ["pankaj.choudhary@mycomplianceoffice.com"], organisation: "MCO MyCompliance India Pvt Ltd", fit: "Good", note: "Compliance SaaS, Irish parent" },
  { name: "Krishna Sandeep Udayagiri", emails: ["krishnasandeep.udayagiri@aveva.com"], organisation: "AVEVA", fit: "Good", note: "Talent Acquisition Leader" },
  { name: "Avinash Kedari", emails: ["avinash.kedari@iiml.org"], organisation: "Honda Digital Innovation India", fit: "High", note: "New GCC, strong prospect; confirm he is at HDII" },
  { name: "Kalyan Varanasi", emails: ["varanasihr@gmsil.com", "varanasihr@gmail.com"], organisation: "HCA Healthcare", fit: "Good", note: "US hospital group's tech GCC" },
  { name: "Balakrishna Chintala", emails: ["bchint03@amgen.com"], organisation: "AMGEN", fit: "Good", note: "US biotech GCC" },
  { name: "Jemin Mehta", emails: ["jemin.mehta@heineken.com"], organisation: "Heineken Business Services Pvt Ltd", fit: "Good", note: "European-parent GCC" },
  { name: "Rahul Bajaj", emails: ["rahul.bajaj@redpincompany.com"], organisation: "Redpin Company", fit: "Good", note: "Property-payments fintech, hiring engineers" },
  { name: "Sathbir Kaur", emails: ["sathbirk@vertafore.com"], organisation: "Vertafore", fit: "Good", note: "US insurance software" },
  { name: "Priya Choudhary", emails: ["priya.choudhary@sonatype.com"], organisation: "Sonatype", fit: "Good" },
  { name: "Sumoya Ghosh", emails: ["sumoya.ghosh@thehartford.com"], organisation: "The Hartford India", fit: "Good", note: "HR & talent leader" },
];

export const normEmail = (s: string) => s.trim().toLowerCase();

export const normName = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/^\s*dr\s+/, "")
    .replace(/\s+/g, " ")
    .trim();

/** Builds a matcher over a list (the relevant list by default). */
export function relevantMatcher(people: RelevantPerson[] = relevantPeople) {
  const byEmail = new Map<string, RelevantPerson>();
  const byName = new Map<string, RelevantPerson>();
  for (const p of people) {
    for (const e of p.emails) if (e) byEmail.set(normEmail(e), p);
    const n = normName(p.name);
    if (n.includes(" ")) byName.set(n, p);
  }
  return (g: { name: string; email: string }): RelevantPerson | null => {
    const e = normEmail(g.email ?? "");
    if (e && byEmail.has(e)) return byEmail.get(e)!;
    const n = normName(g.name ?? "");
    return (n && byName.get(n)) || null;
  };
}

/** The relevant-list entry for a guest, or null. */
export const findRelevant = relevantMatcher();

/** A short line for the tag's tooltip, e.g. "Fit: Good · Talent Acquisition Leader". */
export const relevantDetail = (p: RelevantPerson) =>
  [p.fit ? `Fit: ${p.fit}` : "", p.note ?? ""].filter(Boolean).join(" · ");
