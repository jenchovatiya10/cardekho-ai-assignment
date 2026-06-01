'use client'

import { useState, useEffect } from 'react'
import { getSessionId } from '@/lib/session'

export function useSession() {
  const [sessionId, setSessionId] = useState<string>('')

  useEffect(() => {
    // Client-only session ID — must run after mount to avoid SSR hydration mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-mount read from localStorage
    setSessionId(getSessionId())
  }, [])

  return sessionId
}
