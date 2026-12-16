import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestPost } from '../functions/api/waitlist.js'

const email = 'fixture@example.invalid'
function signup(body, env = {}) {
  const request = new Request('https://ediblefactor.com/api/waitlist', {
    method: 'POST', body: JSON.stringify(body),
  })
  return onRequestPost({request, env})
}
function store() {
  const rows = new Map()
  return {rows, get: async k=>rows.get(k), put: async (k,v)=>rows.set(k,v)}
}

test('missing storage, invalid input, challenge and rate limit', async () => {
  assert.equal((await signup({email})).status, 503)
  assert.equal((await signup({email:'bad'})).status, 400)
  assert.equal((await signup({phone:'-------'})).status, 400)
  assert.equal((await signup({email},{TURNSTILE_SECRET:'fixture'})).status,403)
  const env = {RATE_LIMIT:store()}
  for (let i=0;i<3;i++) await signup({email},env)
  assert.equal((await signup({email},env)).status,429)
})

test('existing contact with no position is never subscribed or emailed again', async t => {
  const calls = t.mock.method(globalThis, 'fetch', async ()=>new Response(null,{status:409}))
  const env = {LOOPS_API_KEY:'fixture',LOOPS_CONFIRMATION_ID:'local',WAITLIST_KV:store()}
  assert.deepEqual(await (await signup({email},env)).json(),{ok:true,existing:true})
  assert.equal(calls.mock.callCount(),1)
  assert.equal(env.WAITLIST_KV.rows.size,0)
  assert.deepEqual(await (await signup({email},{LOOPS_API_KEY:'fixture'})).json(),{ok:true,existing:true})
})

test('reject a failed provider result even with HTTP 200', async t => {
  t.mock.method(globalThis,'fetch',async ()=>Response.json({success:false}))
  const env = {LOOPS_API_KEY:'fixture',WAITLIST_KV:store()}
  assert.equal((await signup({email},env)).status,502)
  assert.equal(env.WAITLIST_KV.rows.size,0)
})

test('phone-only signup needs storage and repeated input keeps one record', async ()=>{
  const phone = '+1 202 555 0111'
  assert.equal((await signup({phone})).status,503)
  const env = {WAITLIST_KV:store()}
  for(let i=0;i<2;i++) assert.equal((await signup({phone},env)).status,200)
  assert.equal(env.WAITLIST_KV.rows.size,1)
  const [[key, value]] = env.WAITLIST_KV.rows
  assert.equal(key.includes(phone),false)
  assert.equal(JSON.parse(value).phone,phone)
})
