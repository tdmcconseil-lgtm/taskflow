import { randomBytes, createHash } from "node:crypto";

// Compte commun getRIDA (connexion unique de toutes les applis getRIDA).
//
// Quand ACCOUNT_ISSUER, ACCOUNT_CLIENT_ID et ACCOUNT_CLIENT_SECRET sont définis,
// getRIDA ne gère plus de mot de passe : la connexion, l'inscription et le mot de
// passe oublié se font sur compte.getrida.com (OpenID Connect, code + PKCE), qui
// renvoie ici avec l'identité de la personne. Sans ces variables, l'ancienne
// connexion locale (email + mot de passe) reste en place.

export type AccountConfig = {
  issuer: string;
  clientId: string;
  clientSecret: string;
  /** Adresse interne pour les appels serveur à serveur (facultative). */
  backchannel: string;
};

export function accountConfig(): AccountConfig | null {
  const issuer = process.env.ACCOUNT_ISSUER?.replace(/\/+$/, "");
  const clientId = process.env.ACCOUNT_CLIENT_ID;
  const clientSecret = process.env.ACCOUNT_CLIENT_SECRET;
  if (!issuer || !clientId || !clientSecret) return null;
  const backchannel = process.env.ACCOUNT_BACKCHANNEL_URL?.replace(/\/+$/, "") || issuer;
  return { issuer, clientId, clientSecret, backchannel };
}

export function accountEnabled(): boolean {
  return accountConfig() !== null;
}

/** Cookie temporaire (10 min) qui relie le départ vers le compte commun et le retour. */
export const OIDC_COOKIE = "tf_oidc";
/** Jeton d'identité gardé pour la déconnexion commune (id_token_hint). */
export const ID_TOKEN_COOKIE = "tf_idt";

/** N'accepte qu'un chemin interne (« /app/… »), jamais une autre adresse. */
export function safeNext(value: string | null | undefined, fallback = "/app"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}

export function appUrl(): string {
  return (process.env.APP_URL ?? "http://localhost:3001").replace(/\/+$/, "");
}

export function callbackUrl(): string {
  return `${appUrl()}/auth/callback`;
}

export function loggedOutUrl(): string {
  return `${appUrl()}/auth/logged-out`;
}

export type OidcStart = { state: string; verifier: string; next: string };

/** Prépare le départ vers le compte commun : adresse d'autorisation + données à garder en cookie. */
export function buildAuthorizeUrl(
  config: AccountConfig,
  opts: { next: string; locale?: string; loginHint?: string; signup?: boolean },
): { url: string; start: OidcStart } {
  const state = randomBytes(24).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const params = new URLSearchParams({
    client_id: config.clientId,
    response_type: "code",
    redirect_uri: callbackUrl(),
    scope: "openid profile email offline_access",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  });
  if (opts.locale) params.set("ui_locales", opts.locale);
  if (opts.loginHint) params.set("login_hint", opts.loginHint);
  if (opts.signup) params.set("prompt", "create");
  return {
    url: `${config.issuer}/oauth2/authorize?${params.toString()}`,
    start: { state, verifier, next: opts.next },
  };
}

export type AccountIdentity = {
  sub: string;
  email: string;
  emailVerified: boolean;
  firstName: string;
  lastName: string;
};

/** Échange le code reçu contre les jetons, puis lit l'identité de la personne. */
export async function exchangeCode(
  config: AccountConfig,
  code: string,
  verifier: string,
): Promise<{ identity: AccountIdentity; idToken: string | null }> {
  const tokenRes = await fetch(`${config.backchannel}/oauth2/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: callbackUrl(),
      client_id: config.clientId,
      client_secret: config.clientSecret,
      code_verifier: verifier,
    }),
    cache: "no-store",
  });
  if (!tokenRes.ok) throw new Error(`Compte commun : échange du code refusé (${tokenRes.status})`);
  const tokens = (await tokenRes.json()) as { access_token?: string; id_token?: string };
  if (!tokens.access_token) throw new Error("Compte commun : jeton d'accès absent");

  const infoRes = await fetch(`${config.backchannel}/oauth2/userinfo`, {
    headers: { authorization: `Bearer ${tokens.access_token}` },
    cache: "no-store",
  });
  if (!infoRes.ok) throw new Error(`Compte commun : profil illisible (${infoRes.status})`);
  const info = (await infoRes.json()) as Record<string, unknown>;
  const sub = typeof info.sub === "string" ? info.sub : "";
  const email = typeof info.email === "string" ? info.email.trim().toLowerCase() : "";
  if (!sub || !email) throw new Error("Compte commun : identité incomplète");

  const name = typeof info.name === "string" ? info.name.trim() : "";
  const firstName = typeof info.given_name === "string" && info.given_name ? info.given_name : name.split(" ")[0] ?? "";
  const lastName =
    typeof info.family_name === "string" && info.family_name ? info.family_name : name.split(" ").slice(1).join(" ");

  return {
    identity: { sub, email, emailVerified: info.email_verified === true, firstName, lastName },
    idToken: tokens.id_token ?? null,
  };
}

/** Adresse de déconnexion commune (déconnecte aussi des autres applis getRIDA). */
export function endSessionUrl(config: AccountConfig, idToken: string | null, next: string): string {
  const params = new URLSearchParams({
    client_id: config.clientId,
    post_logout_redirect_uri: loggedOutUrl(),
    state: next,
  });
  if (idToken) params.set("id_token_hint", idToken);
  return `${config.issuer}/oauth2/end-session?${params.toString()}`;
}

/** Page du compte commun pour changer de mot de passe, qui ramène ensuite à `returnPath` sur getRIDA. */
export function accountPasswordUrl(config: AccountConfig, returnPath: string): string {
  const origin = new URL(config.issuer).origin;
  return `${origin}/nouveau-mot-de-passe?next=${encodeURIComponent(appUrl() + returnPath)}`;
}

/** Page « Compte getRIDA » (profil du compte commun et liste des applis getRIDA). */
export function accountHomeUrl(config: AccountConfig, locale: string): string {
  return `${new URL(config.issuer).origin}/compte?ui_locales=${encodeURIComponent(locale)}`;
}
