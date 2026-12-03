/**
 * The role tag on the check-in page (/checkin): what each guest is at the event.
 * The people on stage take theirs from the programme (content/speakers.ts): a panel's
 * members are "Panellist" and its moderator "Moderator", each with the panel's name;
 * the keynote and expert talk are "Speaker"; the hosts are "Host". Everyone else
 * (RSVPs and walk-ins) is a "Delegate".
 *
 * Pure, with no imports (tests/roles.test.mts loads it directly).
 */
export type RoleKind = "panellist" | "moderator" | "speaker" | "host" | "delegate";

export type Role = { kind: RoleKind; label: string };

export const DELEGATE: Role = { kind: "delegate", label: "Delegate" };

/** The role of someone on stage, from their programme group's title and their part in it ("Moderator"). */
export function stageRole(group: string, part?: string): Role {
  const g = group.trim();
  const isPanel = /panel$/i.test(g);
  if (/^moderator$/i.test(part ?? "")) return { kind: "moderator", label: isPanel ? `Moderator · ${g}` : "Moderator" };
  if (isPanel) return { kind: "panellist", label: `Panellist · ${g}` };
  if (/^hosts?$/i.test(g)) return { kind: "host", label: "Host" };
  if (/^keynote$/i.test(g)) return { kind: "speaker", label: "Speaker · Keynote" };
  return { kind: "speaker", label: `Speaker · ${g}` };
}
