import { createServerClient, type CookieMethodsServer } from '@supabase/ssr';

export const consolePath = '/console-x';
export const consoleLoginPath = `${consolePath}/login`;
export const consoleEmail = 'tapsamuhas2019@gmail.com';
export const consoleGrantCookie = 'tapsa-console-grant';
export const consoleSessionAge = 8 * 60 * 60;
const authCookie = 'tapsa-console-auth';
const encoder = new TextEncoder();

export const consoleCookieOptions = {
  path: consolePath,
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
};

export function isConsoleCookie(name: string) {
  return name === consoleGrantCookie || name === authCookie ||
    name.startsWith(`${authCookie}.`) || name.startsWith(`${authCookie}-`);
}

function readConsoleConfig() {
  const url = process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim() || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const secret = process.env.TAPSA_ADMIN_SESSION_SECRET?.trim();
  const issues: string[] = [];

  if (process.env.TAPSA_ADMIN_AUTH_ENABLED?.trim() !== 'true') issues.push('TAPSA_ADMIN_AUTH_ENABLED must be true.');
  if (!url || !URL.canParse(url) || new URL(url).protocol !== 'https:') issues.push('Set SUPABASE_URL to your HTTPS project URL.');
  if (!key || !/^(sb_publishable_|eyJ)/.test(key)) issues.push('Set SUPABASE_PUBLISHABLE_KEY or SUPABASE_ANON_KEY to the project’s public key.');
  if (!secret || !/^[a-f0-9]{64}$/i.test(secret)) issues.push('Set TAPSA_ADMIN_SESSION_SECRET to 64 random hex characters.');

  const config = !issues.length && url && key && secret ? { url, key, secret } : null;
  return { config, issues };
}

export function getConsoleSetupIssues() {
  return readConsoleConfig().issues;
}

export function createConsoleClient(cookies: CookieMethodsServer) {
  const { config } = readConsoleConfig();
  if (!config) return null;
  return createServerClient(config.url, config.key, {
    cookieOptions: { ...consoleCookieOptions, name: authCookie },
    cookies,
  });
}

type ConsoleClient = NonNullable<ReturnType<typeof createConsoleClient>>;
type ConsoleIdentity = { userId: string; sessionId: string };

export function isConsoleEmail(value: unknown) {
  return typeof value === 'string' && value.toLowerCase() === consoleEmail;
}

export async function getConsoleIdentity(client: ConsoleClient) {
  const { data, error } = await client.auth.getClaims();
  const claims = data?.claims;
  if (error || !claims || !isConsoleEmail(claims.email) ||
    typeof claims.sub !== 'string' || typeof claims.session_id !== 'string') return null;
  return { userId: claims.sub, sessionId: claims.session_id };
}

async function signingKey() {
  const { config } = readConsoleConfig();
  if (!config) return null;
  return crypto.subtle.importKey('raw', encoder.encode(config.secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

function grantPayload({ userId, sessionId }: ConsoleIdentity, expires: number) {
  return encoder.encode(JSON.stringify(['tapsa.console.google', userId, sessionId, expires]));
}

export async function createConsoleGrant(identity: ConsoleIdentity) {
  const key = await signingKey();
  if (!key) throw new Error('Console signing key is unavailable.');
  const expires = Math.floor(Date.now() / 1000) + consoleSessionAge;
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', key, grantPayload(identity, expires)));
  return `${expires}.${Array.from(signature, (byte) => byte.toString(16).padStart(2, '0')).join('')}`;
}

export async function verifyConsoleIdentity(client: ConsoleClient | null, grant?: string) {
  if (!client || !grant) return null;
  const format = /^(\d{1,12})\.([a-f0-9]{64})$/.exec(grant);
  if (!format) return null;
  const expires = Number(format[1]);
  if (expires <= Math.floor(Date.now() / 1000)) return null;

  try {
    const key = await signingKey();
    const identity = await getConsoleIdentity(client);
    if (!key || !identity) return null;
    const signature = Uint8Array.from(format[2].match(/../g) ?? [], (pair) => parseInt(pair, 16));
    const allowed = await crypto.subtle.verify('HMAC', key, signature, grantPayload(identity, expires));
    return allowed ? identity : null;
  } catch {
    return null;
  }
}
export async function hasConsoleAccess(client: ConsoleClient | null, grant?: string) {
  return Boolean(await verifyConsoleIdentity(client, grant));
}
