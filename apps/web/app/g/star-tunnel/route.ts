import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { starTunnelPage } from '@/lib/games/star-tunnel'

// A page of its own, outside the site's layout, so there is no header or footer: the whole screen is the game.
// Rendered per request because the Content-Security-Policy nonce (proxy.ts) is new each time.
export const dynamic = 'force-dynamic'

let source: Promise<string> | undefined

export async function GET(request: Request) {
  source ??= readFile(join(process.cwd(), 'lib/games/star-tunnel-game.html'), 'utf8')
  const html = starTunnelPage(await source, request.headers.get('x-nonce') ?? '')
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-cache',
    },
  })
}
