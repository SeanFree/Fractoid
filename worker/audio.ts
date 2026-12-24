import type { Context } from 'hono'

import type { AppEnv } from './types'

import { getTrackKey } from './tracks'

interface RangeFields {
  length?: number
  offset?: number
  suffix?: number
}

const getContentRange = (range: R2Range, size: number): string => {
  const { length, offset, suffix } = range as RangeFields
  const start = offset ?? (suffix !== undefined ? size - suffix : 0)
  const end = start + (length ?? suffix ?? size - start) - 1

  return `bytes ${start}-${end}/${size}`
}

export const handleAudio = async (c: Context<AppEnv>): Promise<Response> => {
  const key = getTrackKey(c.req.param('name'))

  if (!key) return c.notFound()

  const requestHeaders = c.req.raw.headers
  const object = await c.env.FRACTOID.get(key, {
    onlyIf: requestHeaders,
    range: requestHeaders,
  })

  if (!object) return c.notFound()

  const headers = new Headers()

  object.writeHttpMetadata(headers)
  headers.set('etag', object.httpEtag)
  headers.set('accept-ranges', 'bytes')
  headers.set('cache-control', 'private, max-age=86400')

  // R2 returns the object without a body when an onlyIf condition fails
  if (!('body' in object)) {
    const status = requestHeaders.has('If-None-Match') ? 304 : 412

    return new Response(null, { headers, status })
  }

  if (object.range && requestHeaders.has('Range')) {
    headers.set('content-range', getContentRange(object.range, object.size))

    return new Response(object.body, { headers, status: 206 })
  }

  return new Response(object.body, { headers })
}
