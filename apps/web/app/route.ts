import { starTunnelMenu } from '@/lib/games/star-tunnel'

// The home page: a small menu of its own, outside the site's layout (no header or footer). Its three choices are the
// Star Tunnel game, the Christmas card maker and the Community Watch map, which is at /map.
export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  return new Response(starTunnelMenu(request.headers.get('x-nonce') ?? ''), {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-cache' },
  })
}
