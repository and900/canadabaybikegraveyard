import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  STAR_TUNNEL_DESCRIPTION,
  STAR_TUNNEL_MENU_TITLE,
  STAR_TUNNEL_TITLE,
  starTunnelGame,
  starTunnelMenu,
} from './star-tunnel'

const source = readFileSync(join(import.meta.dirname, 'star-tunnel-game.html'), 'utf8')
const script = (text: string) => text.slice(text.indexOf('<script') + 1).match(/>\(\(\)=>[\s\S]*?<\/script>/)?.[0]

describe('Star Tunnel game page (/g/star-tunnel)', () => {
  const html = starTunnelGame(source, 'NONCE123')

  it('has its own title, description and picture', () => {
    expect(html).toContain(`<title>${STAR_TUNNEL_TITLE}</title>`)
    expect(html).toContain(`<meta name="description" content="${STAR_TUNNEL_DESCRIPTION}">`)
    expect(html).toContain('/g/star-tunnel-og.jpg')
    expect(html.match(/<title>/g)).toHaveLength(1)
  })

  it('puts the request nonce on the game script, and shows no menu', () => {
    expect(html.match(/<script[^>]*>/g)).toEqual(['<script nonce="NONCE123">'])
    expect(html).not.toContain('menuLaunch')
  })

  it('is still the supplied game, with only small changes made to its script', () => {
    const before = script(source)!
    const after = script(html)!
    expect(after.slice(0, 2000)).toBe(before.slice(0, 2000))
    expect(Math.abs(after.length - before.length)).toBeLessThan(before.length * 0.02)
  })

  it('adds no advertising, tracking or requests to other sites', () => {
    const added = html.replace(source.slice(source.indexOf('<script>')), '')
    expect(added).not.toMatch(/googletagmanager|google-analytics|gtag|adsbygoogle|doubleclick|facebook\.net|fbq\(/i)
    expect(added).not.toMatch(/src="https?:/i)
  })

  it('refuses a game file that is not the shape it expects', () => {
    expect(() => starTunnelGame('<html></html>', 'n')).toThrow()
  })
})

describe('Star Tunnel menu (the home page)', () => {
  const html = starTunnelMenu('NONCE123')

  it('has three choices: the games centre, the card maker and Community Watch', () => {
    expect(html).toContain('href="/g"')
    expect(html).toContain('href="/c/new"')
    expect(html).toContain('href="/map"')
    expect(html).toContain(`<title>${STAR_TUNNEL_MENU_TITLE}</title>`)
  })

  it('has no script and nothing from other sites', () => {
    expect(html).not.toMatch(/<script/i)
    expect(html).not.toMatch(/src="https?:|href="https?:\/\/(?!www\.allmythingsonline\.com)/i)
  })
})
