import type { TypefaceContentT } from "@/content/schema";

// Our own rule of thumb, not a published standard. Every weight and threshold here is an editorial choice
// (docs/font-pairing.md §7: "any threshold we choose is ours and is labelled so").
export type Role = TypefaceContentT["roles"][number];
export type ScoreFace = {
  name: string;
  cls: string | null;
  xHeightEm: number;
  roles: Role[];
};
export type Factor = {
  key: "roles" | "structure" | "xheight";
  label: string;
  points: number;
  max: number;
  detail: string;
};
export type Score = {
  total: number;
  max: number;
  evidence: "sourced" | "partly sourced" | "inferred";
  factors: Factor[];
};

const SERIF = ["old-style", "transitional", "didone", "slab"];
const SANS = ["grotesque", "neo-grotesque", "humanist", "geometric"];
const group = (c: string) =>
  SERIF.includes(c)
    ? "serif"
    : SANS.includes(c)
      ? "sans"
      : c === "monospace"
        ? "mono"
        : "other";

const rolePoints = (face: ScoreFace, wanted: Role["role"][]) => {
  const hits = face.roles.filter((r) => wanted.includes(r.role));
  if (hits.some((r) => r.basis === "sourced"))
    return { points: 2, basis: "sourced" as const };
  return hits.length
    ? { points: 1, basis: "inferred" as const }
    : { points: 0, basis: "none" as const };
};

export function scorePairing(
  main: ScoreFace,
  partner: ScoreFace,
  kind: "text" | "code",
): Score {
  const a = rolePoints(
    main,
    kind === "text" ? ["heading", "display"] : ["text"],
  );
  const b = rolePoints(partner, kind === "text" ? ["text"] : ["code"]);
  const roles: Factor = {
    key: "roles",
    label: "Roles are evidenced",
    max: 4,
    points: a.points + b.points,
    detail: `${main.name}: ${kind === "text" ? "heading" : "text"} role ${a.basis}. ${partner.name}: ${kind} role ${b.basis}.`,
  };

  let sPoints = 0;
  let sDetail: string;
  if (!main.cls || !partner.cls)
    sDetail = "Class not tagged for one of the two, so no points.";
  else {
    const [ga, gb] = [group(main.cls), group(partner.cls)];
    if (ga === "mono" || gb === "mono") {
      sPoints = 2;
      sDetail = "A code face is meant to look different from the text face.";
    } else if (ga !== gb) {
      sPoints = 3;
      sDetail = `${main.cls} against ${partner.cls}: serif against sans, the widest structural contrast.`;
    } else if (main.cls !== partner.cls) {
      sPoints = 1;
      sDetail = `${main.cls} against ${partner.cls}: the same kind of face with a different build.`;
    } else
      sDetail = `Both are ${main.cls}: near-twins compete rather than contrast.`;
  }
  const structure: Factor = {
    key: "structure",
    label: "Structural contrast",
    max: 3,
    points: sPoints,
    detail: sDetail,
  };

  const gap = Math.abs(main.xHeightEm - partner.xHeightEm);
  const xPoints = gap <= 0.02 ? 2 : gap <= 0.05 ? 1 : 0;
  const xheight: Factor = {
    key: "xheight",
    label: "Matching x-height",
    max: 2,
    points: xPoints,
    detail: `x-height ${main.xHeightEm.toFixed(3)} against ${partner.xHeightEm.toFixed(3)} of the em, a gap of ${gap.toFixed(3)}. Measured; no study shows matching helps, and a gap may not matter for display type.`,
  };

  const factors = [roles, structure, xheight];
  const sourced = [a, b].filter((x) => x.basis === "sourced").length;
  return {
    total: factors.reduce((n, f) => n + f.points, 0),
    max: factors.reduce((n, f) => n + f.max, 0),
    evidence:
      sourced === 2 ? "sourced" : sourced === 1 ? "partly sourced" : "inferred",
    factors,
  };
}
