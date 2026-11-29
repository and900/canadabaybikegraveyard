import { notFound } from 'next/navigation'
import { GET as alphabet } from '@/lib/games/handlers/alphabet'
import { GET as centre } from '@/lib/games/handlers/centre'
import { GET as mathsGame } from '@/lib/games/handlers/maths-page'
import { GET as starTunnel } from '@/lib/games/handlers/star-tunnel-page'
import { GET as touchIcon } from '@/lib/games/handlers/touch-icon'

// Every page under /g in one server function: the Games Centre (/g), Star Tunnel, the maths and alphabet games and the
// Home Screen icons. Each page used to be its own function, and every function is stored in full with each deployment.
// A new game is one more line here.
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type Handler = (request: Request) => Response | Promise<Response>

const GAMES: Record<string, Handler> = {
  '': centre,
  alphabet,
  maths: mathsGame,
  'star-tunnel': starTunnel,
  'touch-icon': touchIcon,
}

export async function GET(request: Request, { params }: { params: Promise<{ game?: string[] }> }) {
  const { game = [] } = await params
  const handler = game.length <= 1 && Object.hasOwn(GAMES, game[0] ?? '') ? GAMES[game[0] ?? ''] : undefined
  if (!handler) notFound()
  return handler(request)
}
