// Offline only. No real environment, database, mail or HTTP transport is used.
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript')
function load(file,deps,fetch){
 const exports={}
 const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText
 vm.runInNewContext(js,{exports,require:k=>{assert.ok(k in deps,k);return deps[k]},fetch,crypto:{randomUUID:()=> 'synthetic'},console:{warn(){},error(){}},process:{env:{BEEHIIV_API_KEY:true,RESEND_API_KEY:true,SUPABASE_SERVICE_ROLE_KEY:true}},URL,URLSearchParams,AbortSignal,TextDecoder})
 return exports
}
const db={supabaseEnv:()=>({url:'https://storage.invalid',key:null})}
const miller=load('lib/miller.ts',{})
const {search}=load('lib/editorial-search.ts',{'./miller':miller,'./magazine':{storyHref:r=>'/magazine/'+r.slug}})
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
async function mock(kind,results,data=payload){
 const calls=[]
 const route=load('app/api/'+kind+'/route.ts',{'next/server':{NextResponse:Response},'@/lib/supabase/env':db,'@/lib/beehiiv':{CITYAGE_PUBLICATION_ID:'fixture'},nodemailer:{}},async (url,init)=>{
  calls.push({method:init.method,stored:new URL(url).hostname==='storage.invalid',body:JSON.parse(init.body)})
  return new Response('{}',{status:results[calls.length-1]||500})
 })
 const result=await route.POST(new Request('https://test.invalid/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}))
 return {calls,status:result.status,body:await result.json()}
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
test('Notification result recorded separately from contact storage',async()=>{
 for(const code of [200,500]){
  const x=await mock('contact',[201,code,200])
  assert.equal(x.status,200);assert.equal(x.calls[0].stored,true);assert.equal(x.calls[2].body.email_sent,code===200)
 }
})
test('Subscription distinguishes accepted, pending and failed outcomes',async()=>{
 assert.equal((await mock('subscribe',[200,201])).body.destination,'beehiiv')
 assert.equal((await mock('subscribe',[500,201])).body.destination,'pending')
 assert.equal((await mock('subscribe',[500,500])).status,503)
})
