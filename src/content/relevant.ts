/**
 * The organisers' "relevant" list (2 Dec): 50 guests the desk should spot.
 * The check-in page (/checkin) tags each of them "Relevant".
 *
 * A guest is on the list if their email matches one here (trimmed, any case),
 * or failing that if their name does (any case, no "Dr", spaces collapsed):
 * some addresses on the sheet differ from what the guest gave us (a typo, an
 * ISB address instead of the work one, or none at all). Names of one word
 * ("Suresh") match by email only, so a namesake isn't tagged by mistake.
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
  { name: "Dr Ambuj Chaturvedi", emails: ["chatua3@medtronic.com"], organisation: "Medtronic", fit: "Moderate" },
  { name: "Dheeraj Chitlangi", emails: ["dheerajc@dbs.com"], organisation: "DBS Tech India", fit: "Low" },
  { name: "Kiran Pisapati", emails: ["kiranpisapati@hsbc.co.in"], organisation: "HSBC", fit: "Low" },
  { name: "Pankaj Choudhary", emails: ["pankaj.choudhary@mycomplianceoffice.com"], organisation: "MCO MyCompliance India Pvt Ltd", fit: "Good" },
  { name: "Harsha Varun", emails: ["harsha.varun@cadra.work"], organisation: "Cadra", fit: "Not ICP", note: "Could not verify the company" },
  { name: "Krishna Sandeep Udayagiri", emails: ["krishnasandeep.udayagiri@aveva.com"], organisation: "AVEVA", fit: "Good", note: "Talent Acquisition Leader" },
  { name: "Avinash Kedari", emails: ["avinash.kedari@iiml.org"], organisation: "Honda Digital Innovation India", fit: "High", note: "New GCC, strong prospect" },
  { name: "Kingshuk Roy", emails: ["kingshuk.roy@ubs.com"], organisation: "UBS", fit: "Low" },
  { name: "Kalyan Varanasi", emails: ["varanasihr@gmsil.com", "varanasihr@gmail.com"], organisation: "HCA Healthcare", fit: "Good", note: "Email misspelt; real: varanasihr@gmail.com" },
  { name: "Sirish Puppala", emails: ["sitish.puppala@ryan.com"], organisation: "Ryan", fit: "Low" },
  { name: "Balakrishna Chintala", emails: ["bchint03@amgen.com"], organisation: "AMGEN", fit: "Good" },
  { name: "Praveen Kandukuri", emails: ["praveen.kandukuri@ryan.com"], organisation: "Ryan LLC", fit: "Low" },
  { name: "Pavan Deevi", emails: ["pavankumar.deevi@broadridge.com"], organisation: "Broadridge", fit: "Low" },
  { name: "Suma Nanjundappa", emails: ["suma.nanjundappa@medtronic.com"], organisation: "Medtronic", fit: "Moderate" },
  { name: "Jemin Mehta", emails: ["jemin.mehta@heineken.com"], organisation: "Heineken Business Services Pvt Ltd", fit: "Good" },
  { name: "Rahul Bajaj", emails: ["rahul.bajaj@redpincompany.com"], organisation: "Redpin Company", fit: "Good" },
  { name: "Sandeep Mehta", emails: ["sandeep.mehta@corteva.com"], organisation: "Corteva", fit: "Low" },
  { name: "Sathbir Kaur", emails: ["sathbirk@vertafore.com"], organisation: "Vertafore", fit: "Good" },
  { name: "Dr Suraj Bhansali", emails: ["suraj_bhansali2023@pgpmax.isb.edu"], organisation: "GCC Advisor", fit: "Not ICP" },
  { name: "Afzal Mansury", emails: ["afzal.mansury@novartis.com"], organisation: "Novartis", fit: "Low" },
  { name: "Shaleen Sharma", emails: ["shaleen.login@gmail.com"], organisation: "Carrier", fit: "Moderate" },
  { name: "Sobhan Panigrahy", emails: [], organisation: "Novartis", fit: "Low", note: "No email on the sheet" },
  { name: "Victor Joseph K", emails: ["victorjoseph.kancharkuntla@metlife.com"], organisation: "MetLife", fit: "Low" },
  { name: "Manohar Kakollu", emails: ["manohar.kakollu@realpage.com"], organisation: "RealPage", fit: "Moderate" },
  { name: "Venkat Mutyala", emails: ["mutyalav@dnb.com"], organisation: "Dun&Bradstreet" },
  { name: "Rajasekhar Reddy Aduri", emails: ["raduri@nationsbenefits.com"], organisation: "NationsBenefits" },
  { name: "Kamalesh Ambadipudi", emails: ["kamalesh.ambadipudi@nationsbenefits.com"], organisation: "NationsBenefits" },
  { name: "Aditi Banerjee Shaw", emails: ["aditibaner11@gmail.com"], organisation: "Fractional CHRO" },
  { name: "Leena V Ramchandani", emails: ["leena.ramchandani@acumatica.com"], organisation: "Aumatica" },
  { name: "Priya Choudhary", emails: ["priya.choudhary@sonatype.com"], organisation: "Sonatype" },
  { name: "Sumoya Ghosh", emails: ["sumoya.ghosh@thehartford.com"], organisation: "The Hartford India", fit: "Good", note: "HR & talent leader" },
  { name: "Darshan C Baikadi", emails: ["dbaikadi@nationsbenefits.com"], organisation: "NationsBenefits", fit: "Moderate" },
  { name: "Muralidhar", emails: ["muralidharc@gmail.com"], organisation: "Asset Telematics", fit: "Not ICP" },
  { name: "Bala Prasad Peddigari", emails: ["bala.peddigari@tcs.com"], organisation: "TCS", fit: "Not ICP" },
  { name: "Ankika Priya", emails: ["ankika_priya@yahoo.com"], organisation: "Intellect Design", fit: "Not ICP" },
  { name: "Sriram Gabbita", emails: ["sriram.gabbita@ttecdigital.com"], organisation: "TTEC Digital", fit: "Low", note: "HR Head" },
  { name: "Vinaykumar Maripelly", emails: ["vinaykumar.maripelly@sc.com"], organisation: "Standard Chartered Bank", fit: "Low", note: "Site leader" },
  { name: "Hetal Udani", emails: ["hetal.udani@cushwake.com"], organisation: "Cushman & Wakefield", fit: "Not ICP" },
  { name: "Mausam Deb", emails: ["mausam.deb@agilisium.com"], organisation: "Agilisium", fit: "Not ICP" },
  { name: "Sakshi Kureley", emails: ["sakshi.kureley@cbre.com"], organisation: "CBRE", fit: "Not ICP" },
  { name: "Bibhas Biswas", emails: ["biswas@martecksolutions.com"], organisation: "Marteck Solutions", fit: "n/a", note: "Event partner" },
  { name: "Ranjan Relan", emails: ["ranjan.relan@agentanalytics.ai"], organisation: "AgentAnalytics.AI", fit: "Not ICP" },
  { name: "Nagaiah N", emails: ["nagaiah.nali@glochemindia.com"], organisation: "Glochem industries", fit: "Not ICP" },
  { name: "Suresh", emails: ["suresh@healtheon.ai"], organisation: "Healtheon", fit: "Not ICP" },
  { name: "Ravi Sankar", emails: ["ravi.sankar1@in.ey.com"], organisation: "Ernst & Young", fit: "Not ICP" },
  { name: "Girish Ahankari", emails: ["girish@kore.com"], organisation: "Kore.ai", fit: "Moderate", note: "Technology leader" },
  { name: "Venkat Gopu", emails: ["gopuv@qti.qualcomm.com"], organisation: "Qualcomm India Private Limited", fit: "Moderate" },
  { name: "Ashish Jha", emails: ["ashish_jha_cdo12@execed.isb.edu", "ashish.jha@alterdomus.com"], organisation: "Alter Domus", fit: "Moderate", note: "Work email ashish.jha@alterdomus.com" },
  { name: "Anamika Baidya", emails: ["anamika.baidya@sc.com"], organisation: "Standard Chartered Bank", fit: "Low" },
  { name: "Sree Varshini", emails: ["svarshini@modeln.com"], organisation: "Model N", fit: "Client", note: "Existing Viamagus client" },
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
