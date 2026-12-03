import assert from "node:assert/strict";
import { test } from "node:test";
import { DELEGATE, stageRole } from "../src/content/roles.ts";

test("panel members are panellists of their panel; the moderator says so", () => {
  assert.deepEqual(stageRole("Technology panel"), { kind: "panellist", label: "Panellist · Technology panel" });
  assert.deepEqual(stageRole("Hiring panel"), { kind: "panellist", label: "Panellist · Hiring panel" });
  assert.deepEqual(stageRole("Technology panel", "Moderator"), { kind: "moderator", label: "Moderator · Technology panel" });
  assert.deepEqual(stageRole("Hiring panel", "Moderator"), { kind: "moderator", label: "Moderator · Hiring panel" });
});

test("speakers, hosts, and everyone else", () => {
  assert.deepEqual(stageRole("Keynote"), { kind: "speaker", label: "Speaker · Keynote" });
  assert.deepEqual(stageRole("Expert talk"), { kind: "speaker", label: "Speaker · Expert talk" });
  assert.deepEqual(stageRole("Hosts"), { kind: "host", label: "Host" });
  assert.deepEqual(DELEGATE, { kind: "delegate", label: "Delegate" });
});
