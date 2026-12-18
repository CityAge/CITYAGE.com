// Offline only. No real environment, database, mail or HTTP transport is used.
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript')
function load(file,deps,fetch,env={},events=[]){
 const exports={}
 const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText
 vm.runInNewContext(js,{exports,require:k=>{assert.ok(k in deps,k);return deps[k]},fetch,crypto:{randomUUID:()=> 'synthetic'},console:{warn:(...v)=>events.push(v),info:(...v)=>events.push(v),error:(...v)=>events.push(v)},process:{env:{BEEHIIV_API_KEY:true,RESEND_API_KEY:true,SUPABASE_SERVICE_ROLE_KEY:true,...env}},URL,URLSearchParams,AbortSignal,TextDecoder})
 return exports
}
const db={supabaseEnv:()=>({url:'https://storage.invalid',key:null})}
const miller=load('lib/miller.ts',{})
const {search}=load('lib/editorial-search.ts',{'./cartoons':load('lib/cartoons.ts',{}),'./miller':miller,'./magazine':{storyHref:r=>'/magazine/'+r.slug}})
test('Cartoon search includes title, series, handle, caption and backstory',()=>{
 for(const term of ['Mr. Ed v AI','CityAge Cartoons','@MiroC','Are you listening','Calypso']){
  assert.ok(search(term,[]).some(entry=>entry.href==='/cartoons/mr-ed-v-ai'))
 }
})
test('Miller can be found by name, headline, alternate titles, and interview text',()=>{
 for(const q of ['Charles Miller','The Business of Leaving Earth','Spaceflight','SHIP of STATE','Space and the City','Miro Cernetig']) assert.equal(search(q,[])[0].href,miller.miller.href)
})
test('No unpublished links, stray Q matches or duplicate results',()=>{
 const q={headline:'Equity markets today',vertical:'Money',slug:'equity'}
 assert.equal(search('Q-Day',[q]).length,0)
 assert.equal(search('Which Canada Will the World See?',[]).length,0)
 assert.equal(search('equity',[q,q]).length,1)
 assert.equal(search('—',[]).length,0)
})
test('Pagination works when a database page is shorter than requested',async()=>{
 let i=0
 const {fetchSearchRows}=load('lib/search-rows.ts',{'./supabase/env':db},async url=>{
  const q=new URL(url).searchParams
  assert.equal(q.get('status'),'eq.published')
  assert.equal(q.get('id'),i?'gt.'+i:null)
  return Response.json(i<3?[{id:String(++i)}]:[])
 })
 assert.equal((await fetchSearchRows()).length,3)
})
test('Outage does not masquerade as an empty search',async()=>{
 const {fetchSearchRows}=load('lib/search-rows.ts',{'./supabase/env':db},async()=>new Response('',{status:500}))
 assert.equal(await fetchSearchRows(),null)
})
const payload={name:'Test',email:'test@example.invalid',subject:'sponsoring',message:'Offline test'}
async function mock(kind,results,data=payload,env={}){
 const calls=[],events=[]
 const route=load('app/api/'+kind+'/route.ts',{'next/server':{NextResponse:Response},'@/lib/supabase/env':db,'@/lib/beehiiv':{CITYAGE_PUBLICATION_ID:'fixture'},nodemailer:{}},async (url,init)=>{
  calls.push({method:init.method,stored:new URL(url).hostname==='storage.invalid',body:JSON.parse(init.body)})
  const reply=results[calls.length-1]??500
  if(reply==='offline') throw new Error('network unavailable')
  return new Response(JSON.stringify(typeof reply==='object'?reply:{}),{status:typeof reply==='number'?reply:200})
 },env,events)
 const result=await route.POST(new Request('https://test.invalid/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}))
 return {calls,events,status:result.status,body:await result.json()}
}
test('Missing fields fail before storage or delivery',async()=>{
 for(const action of ['contact','subscribe']){
  const x=await mock(action,[],{})
  assert.equal(x.status,400);assert.equal(x.calls.length,0)
 }
})
test('A failed contact write stops the notification',async()=>{
 const x=await mock('contact',[500]); assert.equal(x.status,500);assert.equal(x.calls.length,1)
})
test('Mail acceptance needs a receipt and is recorded separately from storage',async()=>{
 for(const reply of [{id:'receipt-1'},200,500,'offline']){
  const accepted=typeof reply==='object'
  const x=await mock('contact',[201,reply,200])
  assert.equal(x.status,accepted?200:202)
  assert.equal(x.body.notification,accepted?'accepted':'follow_up')
  assert.equal(x.calls[0].stored,true)
  assert.equal(x.calls[2].body.email_sent,accepted)
  assert.equal(x.events[0][1].receipt,accepted?'receipt-1':null)
  assert.ok(!JSON.stringify(x.events).includes(payload.email))
 }
})
test('Preview can flag follow-up without a privileged database connection',async()=>{
 for(const reply of [{id:'receipt-2'},503]){
  const x=await mock('contact',[201,reply],payload,{SUPABASE_SERVICE_ROLE_KEY:undefined})
  assert.equal(x.calls.length,2)
  assert.equal(x.events[0][1].rowId,x.calls[0].body.id)
  assert.equal(x.events[0][1].notification,reply===503?'follow_up':'accepted')
 }
})
test('Tracking outage after acceptance does not ask the sender to send twice',async()=>{
 const x=await mock('contact',[201,{id:'receipt-3'},'offline'])
 assert.equal(x.body.notification,'accepted')
 assert.ok(x.events.some(([label])=>label.includes('tracking update failed')))
})
test('Signup only writes to CityAge storage, even when a newsletter provider is configured',async()=>{
 for(const environment of ['preview','production']){
  const x=await mock('subscribe',[201],{...payload,interests:'Transit',source:'preview-test'},{VERCEL_ENV:environment})
  assert.equal(x.status,201)
  assert.equal(x.body.destination,'saved')
  assert.equal(x.calls.length,1)
  assert.equal(x.calls[0].method,'POST')
  assert.ok(x.calls[0].stored)
  assert.equal(x.calls[0].body.source,environment==='preview'?'preview-test':'subscribe')
  const note=JSON.parse(x.calls[0].body.message)
  assert.equal(note.signup_status,'collected')
  assert.equal(note.interests,'Transit')
  assert.ok(fs.readFileSync('app/subscribe/subscribe-form.tsx','utf8').includes(note.consent_text))
 }
})
test('A failed signup write never confirms success or contacts a mailing service',async()=>{
 for(const reply of [500,403,'offline']){
  const x=await mock('subscribe',[reply])
  assert.equal(x.status,503)
  assert.equal(x.calls.length,1)
  assert.ok(x.calls[0].stored)
  assert.ok(!x.body.ok)
 }
})
test('The form and handler are provider independent and use POST',()=>{
 for(const path of ['app/subscribe/page.tsx','app/subscribe/subscribe-form.tsx','app/api/subscribe/route.ts']){
  const code=fs.readFileSync(path,'utf8')
  assert.doesNotMatch(code,/beehiiv/i)
  if(path.endsWith('form.tsx'))assert.match(code,/method="post"/)
 }
})
test('Bot trap avoids all writes and notifications',async()=>{
 for(const action of ['subscribe','contact']){
  const x=await mock(action,[],{...payload,website:'bot'})
  assert.equal(x.calls.length,0)
 }
})

test('Miller interview keeps the cover title and all six selected exchanges searchable',()=>{
 assert.equal(miller.miller.headline,'The Business of Leaving Earth')
 assert.equal(miller.exchanges.length,6)
 for(const term of ['asteroid resources','rapid reusability','airmail','world leadership in space']){
  assert.equal(search(term,[])[0]?.href,miller.miller.href)
 }
 assert.equal(search('Artemis',[]).length,0)
 assert.equal(miller.exchanges[5].a.split('\n\n').length,3)
})

const {presentArticle}=load('lib/story-presentation.ts',{})
test('The two repeated lines are suppressed without changing the original record',()=>{
 const headline="Jet Fuel Has Doubled. Air Travel's Urban Connective Tissue Is Tearing."
 const row=Object.freeze({slug:'jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing',headline,body:'## '+headline+'\n\nFirst paragraph.'})
 const flight=presentArticle(row)
 assert.equal(flight.body,'First paragraph.')
 assert.equal(flight.headline,'When a City Loses Its Last Direct Flight')
 const canada=presentArticle({slug:'canada-is-in-the-global-spotlight-which-country-will-the-world-see',author:'Bob Pickard',body:'Editor note\n\nBy Bob Pickard\n\nEssay.\n\nPermission note.'})
 assert.equal(canada.body.trim().replace(/\n+/g,' '),'Editor note Essay. Permission note.')
})
test('Preserve credited photography on news stories without custom artwork',()=>{
 const row={slug:'golden-domes-next-test-is-procurement',image_url:'/photo.jpg',image_credit:'Photographer',image_credit_url:'https://example.org',headline:'Golden Dome',body:'First paragraph.'}
 const story=presentArticle(row)
 for(const key of Object.keys(row)) assert.equal(story[key],row[key])
})
test('All six illustration credits use local artwork and have descriptive alt text',()=>{
 for(const slug of ['jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing','iran-war-sends-borrowing-costs-surging-squeezing-city-budgets','q-day-by-2029-cities-must-encrypt-or-crack-open','ras-laffan-strike-cuts-17-of-qatars-lng-for-half-a-decade','cyclone-knocks-out-8-of-global-lng-asian-cities-now-exposed','institutional-capital-floods-space-and-cities-are-why-it-matters']){
  const story=presentArticle({slug,headline:'News',image_credit_url:'https://example.org'})
  assert.ok(fs.existsSync('public'+story.image_url),slug)
  assert.ok(story.illustration.alt.length>20)
  assert.match(story.image_credit,/CityAge.*AI/)
  assert.equal(story.image_credit_url,null)
 }
})
