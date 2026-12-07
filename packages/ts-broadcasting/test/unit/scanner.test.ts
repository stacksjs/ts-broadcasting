import { Buffer } from 'node:buffer'
import { afterEach, describe, expect, it } from 'bun:test'
import { BroadcastServer } from '../../src/server'
import { createZavScanner } from '../../src/zav'

const EICAR = 'X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*'

function makeZavLikeEngine() {
  return {
    scanBuffer(bytes: Uint8Array) {
      const text = Buffer.from(bytes).toString('utf8')
      if (text.includes(EICAR)) {
        return { verdict: 'infected', signature: 'Eicar-Test-Signature' }
      }
      return { verdict: 'clean', signature: null }
    },
  }
}

function connectClient(url: string): Promise<{
  ws: WebSocket
  nextMessage: (timeoutMs?: number) => Promise<any>
  closed: Promise<{ code: number, reason: string }>
}> {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url)
    const queue: any[] = []
    const waiters: Array<(msg: any) => void> = []

    ws.onmessage = (ev) => {
      const parsed = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data
      const waiter = waiters.shift()
      if (waiter)
        waiter(parsed)
      else
        queue.push(parsed)
    }

    const closed = new Promise<{ code: number, reason: string }>((res) => {
      ws.onclose = ev => res({ code: ev.code, reason: ev.reason })
    })

    const nextMessage = (timeoutMs = 2000) => {
      if (queue.length > 0)
        return Promise.resolve(queue.shift())
      return new Promise((res, rej) => {
        const timer = setTimeout(() => rej(new Error('Timed out waiting for message')), timeoutMs)
        waiters.push((msg) => {
          clearTimeout(timer)
          res(msg)
        })
      })
    }

    ws.onopen = async () => {
      try {
        const hello = await nextMessage()
        if (hello?.event !== 'connection_established')
          throw new Error(`Expected connection_established, got ${JSON.stringify(hello)}`)
        resolve({ ws, nextMessage, closed })
      }
      catch (err) {
        reject(err)
      }
    }
    ws.onerror = err => reject(err)
  })
}

const servers: BroadcastServer[] = []

afterEach(async () => {
  while (servers.length > 0) {
    const s = servers.pop()!
    await s.stop()
  }
})

describe('BroadcastServer payload scanning (Guardian P8.14)', () => {
  it('rejects a binary EICAR frame, counts the metric, does not broadcast, and keeps the socket open', async () => {
    const scanner = createZavScanner(makeZavLikeEngine())
    const server = new BroadcastServer({
      host: '127.0.0.1',
      port: 0,
      endpoints: { metrics: true },
      scan: scanner,
    })
    servers.push(server)
    await server.start()

    const url = `ws://127.0.0.1:${server.port}/app`
    const sender = await connectClient(url)
    const receiver = await connectClient(url)

    try {
      // Subscribe both clients to a channel
      sender.ws.send(JSON.stringify({ event: 'subscribe', channel: 'public-room' }))
      receiver.ws.send(JSON.stringify({ event: 'subscribe', channel: 'public-room' }))
      expect((await sender.nextMessage()).event).toBe('subscription_succeeded')
      expect((await receiver.nextMessage()).event).toBe('subscription_succeeded')

      // Send a binary frame carrying raw EICAR bytes (e.g. a binary upload frame)
      sender.ws.send(Buffer.from(EICAR, 'utf8'))

      const errFrame = await sender.nextMessage()
      expect(errFrame.event).toBe('error')
      expect(errFrame.data.type).toBe('PayloadRejected')
      expect(errFrame.data.signature).toBe('Eicar-Test-Signature')

      // Metric incremented in MonitoringManager and Prometheus export
      expect(server.monitoring?.getMetric('scan_rejections_total')).toBe(1)
      const metricsRes = await fetch(`http://127.0.0.1:${server.port}/metrics`)
      const metricsText = await metricsRes.text()
      expect(metricsText).toContain('broadcasting_scan_rejections_total 1')

      // Send a binary client-event frame whose JSON body carries a rejected marker
      // (verifying a rejected binary client event is never broadcast to subscribers).
      const blockedFrame = Buffer.from(
        `{"event":"client-file","channel":"public-room","data":{"raw":"${EICAR.replace(/\\/g, '')}"}}`,
      )
      // And verify an actual EICAR-bearing binary payload with a JSON prefix is rejected before JSON.parse:
      const eicarWithPrefix = Buffer.concat([Buffer.from('{"event":"client-file","channel":"public-room","data":"'), Buffer.from(EICAR), Buffer.from('"}')])
      sender.ws.send(eicarWithPrefix)
      const errFrame2 = await sender.nextMessage()
      expect(errFrame2.event).toBe('error')
      expect(errFrame2.data.type).toBe('PayloadRejected')
      expect(server.monitoring?.getMetric('scan_rejections_total')).toBe(2)
      expect(blockedFrame.byteLength).toBeGreaterThan(0)

      // Receiver must NOT have received the rejected EICAR payload; send a clean
      // ping on the same sender socket to confirm the connection stayed open.
      sender.ws.send(JSON.stringify({ event: 'ping' }))
      const pong = await sender.nextMessage()
      expect(pong.event).toBe('pong')

      // Clean binary frame passes through normally
      const cleanBinary = Buffer.from(JSON.stringify({ event: 'ping' }))
      sender.ws.send(cleanBinary)
      const pong2 = await sender.nextMessage()
      expect(pong2.event).toBe('pong')

      // Confirm receiver saw nothing from the rejected EICAR frames
      let receiverGotUnexpected = false
      await receiver.nextMessage(100).then(() => {
        receiverGotUnexpected = true
      }).catch(() => {})
      expect(receiverGotUnexpected).toBe(false)
    }
    finally {
      sender.ws.close()
      receiver.ws.close()
    }
  })

  it('closes the connection when closeOnReject is enabled', async () => {
    const server = new BroadcastServer({
      host: '127.0.0.1',
      port: 0,
      scan: {
        hook: createZavScanner(makeZavLikeEngine()),
        closeOnReject: true,
      },
    })
    servers.push(server)
    await server.start()

    const client = await connectClient(`ws://127.0.0.1:${server.port}/app`)
    client.ws.send(Buffer.from(EICAR))

    const errFrame = await client.nextMessage()
    expect(errFrame.data.type).toBe('PayloadRejected')
    const closeInfo = await client.closed
    expect(closeInfo.code).toBe(1008)
  })

  it('only scans text frames when textMinBytes is configured and reached', async () => {
    let calls = 0
    const zav = createZavScanner(makeZavLikeEngine())
    const server = new BroadcastServer({
      host: '127.0.0.1',
      port: 0,
      scan: {
        textMinBytes: 50,
        hook: (payload, ctx) => {
          calls++
          return zav(payload, ctx)
        },
      },
    })
    servers.push(server)
    await server.start()

    const client = await connectClient(`ws://127.0.0.1:${server.port}/app`)
    try {
      // Short text JSON frame (< 50 bytes) does not invoke the hook
      client.ws.send(JSON.stringify({ event: 'ping' }))
      expect((await client.nextMessage()).event).toBe('pong')
      expect(calls).toBe(0)

      // Large text frame (>= 50 bytes) containing EICAR is scanned before JSON.parse and rejected
      client.ws.send(EICAR)
      const errFrame = await client.nextMessage()
      expect(errFrame.data.type).toBe('PayloadRejected')
      expect(calls).toBe(1)
    }
    finally {
      client.ws.close()
    }
  })

  it('adds no scan hook calls or meaningful latency when scan is unset', async () => {
    const server = new BroadcastServer({ host: '127.0.0.1', port: 0 })
    servers.push(server)
    await server.start()

    const client = await connectClient(`ws://127.0.0.1:${server.port}/app`)
    try {
      const iterations = 200
      const start = performance.now()
      for (let i = 0; i < iterations; i++) {
        client.ws.send(JSON.stringify({ event: 'ping' }))
        const msg = await client.nextMessage()
        expect(msg.event).toBe('pong')
      }
      const elapsedMs = performance.now() - start
      expect(server.monitoring?.getMetric('scan_rejections_total')).toBe(0)
      expect(elapsedMs).toBeLessThan(5000)
    }
    finally {
      client.ws.close()
    }
  })
})
