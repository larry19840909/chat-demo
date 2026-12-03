interface AssetsBinding {
  fetch(input: Request | string | URL, init?: RequestInit): Promise<Response>
}

export interface Env {
  ASSETS: AssetsBinding
  DB: unknown
}

const handleApi = (request: Request, url: URL): Response => {
  if (url.pathname === '/api/health' && request.method === 'GET') {
    return Response.json({ ok: true })
  }
  return Response.json({ error: 'Not Found' }, { status: 404 })
}

// eslint-disable-next-line import/no-default-export
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, url)
    }

    return env.ASSETS.fetch(request)
  },
}
