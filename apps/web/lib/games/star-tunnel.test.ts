import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { STAR_TUNNEL_DESCRIPTION, STAR_TUNNEL_TITLE, starTunnelPage } from './star-tunnel'

const source = readFileSync(join(import.meta.dirname, 'star-tunnel-game.html'), 'utf8')

describe('Star Tunnel page', () => {
  const html = starTunnelPage(source, 'NONCE123')

  it('has its own title, description and picture', () => {
    expect(html).toContain(`<title>${STAR_TUNNEL_TITLE}</title>`)
    expect(html).toContain(`<meta name="description" content="${STAR_TUNNEL_DESCRIPTION}">`)
    expect(html).toContain('/g/star-tunnel-og.jpg')
    expect(html.match(/<title>/g)).toHaveLength(1)
  })

  it('puts the request nonce on every inline script', () => {
    const tags = html.match(/<script[^>]*>/g) ?? []
    expect(tags).toHaveLength(2)
    for (const tag of tags) expect(tag).toBe('<script nonce="NONCE123">')
  })

  it('shows the menu with the three choices', () => {
    expect(html).toContain('id="menuLaunch"')
    expect(html).toContain('href="/c/new"')
    expect(html).toContain('href="/"')
  })

  it('keeps the game as supplied: its script is untouched', () => {
    const script = (text: string) => text.slice(text.indexOf('<script') + 1).match(/>\(\(\)=>[\s\S]*?<\/script>/)?.[0]
    expect(script(html)).toBe(script(source))
  })

  it('adds no advertising, tracking or requests to other sites', () => {
    const added = html.replace(source.slice(source.indexOf('<script>')), '')
    expect(added).not.toMatch(/googletagmanager|google-analytics|gtag|adsbygoogle|doubleclick|facebook\.net|fbq\(/i)
    expect(added).not.toMatch(/src="https?:/i)
  })

  it('refuses a game file that is not the shape it expects', () => {
    expect(() => starTunnelPage('<html></html>', 'n')).toThrow()
  })
})
