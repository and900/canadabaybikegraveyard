import { starTunnelMenu } from '@/lib/games/star-tunnel'

// The Junior Space Academy menu: a small page of its own, outside the site's layout (no header or footer).
export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  return new Response(starTunnelMenu(request.headers.get('x-nonce') ?? ''), {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-cache' },
  })
}
