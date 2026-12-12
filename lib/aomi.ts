const AGENT_ID = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/;
const DEFAULT_BASE_URL = "https://aomi.chat";
const DEFAULT_AGENT = "aomi/main";

export type AomiPublicConfig = {
  baseUrl: string;
  agent: string;
  apiKey: string;
};

function readPublic(name: "NEXT_PUBLIC_AOMI_BASE_URL" | "NEXT_PUBLIC_AOMI_AGENT" | "NEXT_PUBLIC_AOMI_API_KEY") {
  return process.env[name]?.trim() ?? "";
}

/** Public guest defaults. Empty env values stay on aomi/main with no key. */
export function readAomiConfig(): AomiPublicConfig {
  const rawBase = readPublic("NEXT_PUBLIC_AOMI_BASE_URL");
  const rawAgent = readPublic("NEXT_PUBLIC_AOMI_AGENT");
  const apiKey = readPublic("NEXT_PUBLIC_AOMI_API_KEY");
  const baseUrl =
    rawBase && /^https?:\/\//.test(rawBase) && URL.canParse(rawBase)
      ? rawBase.replace(/\/+$/, "")
      : DEFAULT_BASE_URL;
  const agent = rawAgent && AGENT_ID.test(rawAgent) ? rawAgent : DEFAULT_AGENT;
  return { baseUrl, agent, apiKey };
}
