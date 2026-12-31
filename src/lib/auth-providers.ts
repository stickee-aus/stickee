import 'server-only'

export interface AuthProviderFlags {
  google: boolean
  apple: boolean
}

function flagEnabled(name: 'NEXT_PUBLIC_AUTH_GOOGLE' | 'NEXT_PUBLIC_AUTH_APPLE') {
  return process.env[name] === '1'
}

/**
 * Show a social button only when Supabase says that provider is enabled.
 * If the settings endpoint cannot be read, fall back to the public flag so a
 * local screenshot can still show the buttons. A reachable "disabled" setting
 * always wins, so the page does not offer a button that would fail.
 */
export async function getEnabledAuthProviders(): Promise<AuthProviderFlags> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    return {
      google: flagEnabled('NEXT_PUBLIC_AUTH_GOOGLE'),
      apple: flagEnabled('NEXT_PUBLIC_AUTH_APPLE'),
    }
  }

  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/auth/v1/settings`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: 'no-store',
    })
    if (!response.ok) {
      return {
        google: flagEnabled('NEXT_PUBLIC_AUTH_GOOGLE'),
        apple: flagEnabled('NEXT_PUBLIC_AUTH_APPLE'),
      }
    }
    const settings = await response.json() as { external?: { google?: boolean; apple?: boolean } }
    return {
      google: settings.external?.google === true,
      apple: settings.external?.apple === true,
    }
  } catch {
    return {
      google: flagEnabled('NEXT_PUBLIC_AUTH_GOOGLE'),
      apple: flagEnabled('NEXT_PUBLIC_AUTH_APPLE'),
    }
  }
}
