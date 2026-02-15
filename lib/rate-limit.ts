// Simple in-memory rate limiter for serverless API routes
// Resets when the serverless function cold-starts

const rateMap = new Map<string, { count: number; resetTime: number }>()

export function rateLimit(
  ip: string,
  { maxRequests = 5, windowMs = 60_000 }: { maxRequests?: number; windowMs?: number } = {}
): { success: boolean; remaining: number } {
  const now = Date.now()
  const entry = rateMap.get(ip)

  if (!entry || now > entry.resetTime) {
    rateMap.set(ip, { count: 1, resetTime: now + windowMs })
    return { success: true, remaining: maxRequests - 1 }
  }

  if (entry.count >= maxRequests) {
    return { success: false, remaining: 0 }
  }

  entry.count++
  return { success: true, remaining: maxRequests - entry.count }
}

// Clean up old entries periodically to prevent memory leaks
setInterval(() => {
  const now = Date.now()
  rateMap.forEach((entry, key) => {
    if (now > entry.resetTime) {
      rateMap.delete(key)
    }
  })
}, 60_000)
