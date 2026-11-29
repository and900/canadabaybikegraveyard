import { createElement as h } from 'react'
import { ImageResponse } from 'next/og'
export const runtime = 'nodejs'
export async function GET(request: Request) {
  const icons = [
    ['star-tunnel', '#10213b', '🚀', ''],
    ['maths', '#23834e', '🦕', '1 2 3'],
    ['alphabet', '#7650ad', '🦕', 'A B C'],
    ['centre', '#17334e', '🎮', ''],
  ]
  const key = new URL(request.url).searchParams.get('game')
  const [, bg, symbol, label] = icons.find((i) => i[0] === key) ?? ['centre', '#17334e', '🎮', '']
  return new ImageResponse(
    h(
      'div',
      {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: bg,
          color: 'white',
        },
      },
      h('div', { style: { display: 'flex', fontSize: label ? 100 : 126, lineHeight: 1.15 } }, symbol),
      label ? h('div', { style: { display: 'flex', fontSize: 29, fontWeight: 700 } }, label) : null,
    ),
    { width: 180, height: 180, emoji: 'twemoji' },
  )
}
