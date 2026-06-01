function requireEnv(key: string): string {
  const val = process.env[key]
  // During build, env vars may not be present — only throw at runtime
  if (!val && process.env.NODE_ENV !== 'test') {
    if (typeof window === 'undefined' && process.env.NEXT_PHASE === 'phase-production-build') {
      return ''
    }
    throw new Error(`Missing required env var: ${key}. Add it to .env.local`)
  }
  return val ?? ''
}

export const env = {
  MONGODB_URI: requireEnv('MONGODB_URI'),
  ANTHROPIC_API_KEY: requireEnv('ANTHROPIC_API_KEY'),
}
