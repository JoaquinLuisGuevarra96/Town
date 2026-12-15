import { createServer } from 'vite'
import { expect, test } from 'vitest'

test('T-003 dev server serves the game root element', async () => {
  const server = await createServer({
    configFile: false,
    logLevel: 'silent',
    server: { host: '127.0.0.1', port: 0 },
  })

  try {
    await server.listen()

    const url = server.resolvedUrls?.local[0]
    if (!url) {
      throw new Error('Vite did not report a local URL')
    }

    const response = await fetch(url)
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toContain('id="game"')
  } finally {
    await server.close()
  }
}, 15000)
