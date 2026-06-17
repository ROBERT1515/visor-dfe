import { createClient, type InsForgeClient, type UserSchema } from "@insforge/sdk";

const insforgeBaseUrl = process.env.NEXT_PUBLIC_INSFORGE_BASE_URL?.trim();
const insforgeAnonKey = process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY?.trim();

export const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const isInsForgeConfigured = Boolean(insforgeBaseUrl && insforgeAnonKey);

export const insforge: InsForgeClient | null = isInsForgeConfigured
  ? createClient({
      baseUrl: insforgeBaseUrl,
      anonKey: insforgeAnonKey,
    })
  : null;

type AuthCandidate = {
  getCurrentUser?: () => Promise<unknown>;
  getUser?: () => Promise<unknown>;
  user?: () => Promise<unknown>;
};

function extractUser(response: unknown): UserSchema | null {
  if (!response || typeof response !== "object") {
    return null;
  }

  const payload = response as {
    data?: unknown;
    user?: unknown;
    error?: unknown;
  };

  if (payload.error) {
    return null;
  }

  if (payload.user && typeof payload.user === "object") {
    return payload.user as UserSchema;
  }

  if (payload.data && typeof payload.data === "object") {
    const data = payload.data as { user?: unknown };

    if (data.user && typeof data.user === "object") {
      return data.user as UserSchema;
    }

    return payload.data as UserSchema;
  }

  return null;
}

export async function getCurrentUserSafe(): Promise<UserSchema | null> {
  const client = insforge;

  if (!client?.auth) {
    return null;
  }

  const auth = client.auth as AuthCandidate;
  const getUser =
    typeof auth.getCurrentUser === "function"
      ? auth.getCurrentUser
      : typeof auth.getUser === "function"
        ? auth.getUser
        : typeof auth.user === "function"
          ? auth.user
          : null;

  if (!getUser) {
    return null;
  }

  try {
    return extractUser(await getUser.call(auth));
  } catch {
    return null;
  }
}
