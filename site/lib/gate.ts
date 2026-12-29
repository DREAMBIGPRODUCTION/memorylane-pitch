export const GATE_COOKIE = "ml-gate";

const PREFIX = "memory-lane:";

/** Shared gate for the confidential pages and the PDF downloads. */
export function proposalPassword(): string {
  const fromEnv = process.env.PROPOSAL_PASSWORD;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "lane-200";
}

export async function gateToken(password = proposalPassword()): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(PREFIX + password));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function tokensMatch(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let index = 0; index < left.length; index += 1) {
    diff |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return diff === 0;
}

export async function passwordMatches(input: string): Promise<boolean> {
  return tokensMatch(await gateToken(input), await gateToken());
}

/** Local path only. Drops off-site and protocol-relative targets. */
export function safeNext(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) {
    return "/";
  }
  return value;
}
