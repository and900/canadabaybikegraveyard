import { mathsGame } from '@/lib/games/maths'

export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const nonce = request.headers.get('x-nonce') ?? ''
  return new Response(
    mathsGame.replace('<script>', () => `<script nonce="${nonce}">`),
    {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-cache' },
    },
  )
}
