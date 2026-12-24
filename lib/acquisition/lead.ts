// Server-side only; no values from this module are imported by client components.
export type Config={origin:string;endpoint:string;token:string;siteKey:string;secret:string};
export function acquisitionConfig(env:Record<string,string|undefined>=process.env):Config|null{
 if(env.ACQUISITION_ENABLED!=="true")return null;
 const {ACQUISITION_PUBLIC_ORIGIN:origin,ACQUISITION_MASTER_URL:endpoint,ACQUISITION_LANDING_TOKEN:token,TURNSTILE_SITE_KEY:siteKey,TURNSTILE_SECRET_KEY:secret}=env;
 if(!origin||!endpoint||!token||token.length<32||!siteKey||!secret)return null;
 try{const o=new URL(origin),e=new URL(endpoint);if(o.protocol!=="https:"||o.origin!==origin||e.protocol!=="https:"||e.username||e.password||e.search||e.hash||e.pathname!=="/api/v1/acquisition/leads")return null;}catch{return null;}
 return {origin,endpoint,token,siteKey,secret};
}
const allowed={product:["universite","grande-ecole","college","lms","autre"],role:["direction","administration","finance","enseignant","formateur","autre"],size:["1-100","101-500","501-2000","2001+","unknown"],needs:["finance","scolarite","gouvernance","communication","lms","autre"],locale:["fr","en"]};
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function validateLead(input:unknown){
 if(!input||typeof input!=="object"||Array.isArray(input))return null;
 const x=input as Record<string,unknown>;
 const field=(k:string,min:number,max:number)=>typeof x[k]==="string"&&(x[k] as string).trim().length>=min&&(x[k] as string).trim().length<=max&&!/[\u0000-\u001f\u007f]/.test(x[k] as string)?(x[k] as string).trim():null;
 const school=field("school",2,160),name=field("name",2,120),email=field("email",3,254),challenge=field("challenge",1,2048);
 if(!school||!name||!email||!challenge||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||x.consent!==true||typeof x.key!=="string"||!uuid.test(x.key))return null;
 for(const k of ["product","role","size","locale"] as const)if(typeof x[k]!=="string"||!allowed[k].includes(x[k] as string))return null;
 if(!Array.isArray(x.needs)||x.needs.length<1||x.needs.length>6||new Set(x.needs).size!==x.needs.length||!x.needs.every(n=>typeof n==="string"&&allowed.needs.includes(n)))return null;
 return {key:x.key,challenge,payload:{product:x.product,school,name,email:email.toLowerCase(),role:x.role,size:x.size,needs:[...x.needs].sort(),locale:x.locale,consent:true}};
}
const reply=(status:number,body:Record<string,unknown>)=>Response.json(body,{status,headers:{"Cache-Control":"no-store"}});
async function boundedJson(request:Request){
 if(Number(request.headers.get("content-length"))>8192)throw new RangeError();
 const reader=request.body?.getReader();if(!reader)throw new SyntaxError();
 const chunks:Uint8Array[]=[];let size=0;
 try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>8192){await reader.cancel();throw new RangeError();}chunks.push(value);}}finally{reader.releaseLock();}
 const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
 return JSON.parse(new TextDecoder().decode(bytes));
}
export async function submitLead(request:Request,config:Config|null,send:typeof fetch=fetch){
 if(!config)return reply(503,{error:"unavailable"});
 if(request.headers.get("origin")!==config.origin)return reply(403,{error:"origin"});
 if(!/^application\/json(?:;|$)/i.test(request.headers.get("content-type")??""))return reply(415,{error:"media_type"});
 let body:unknown;try{body=await boundedJson(request);}catch(e){return reply(e instanceof RangeError?413:422,{error:"invalid_request"});}
 const lead=validateLead(body);if(!lead)return reply(422,{error:"invalid_request"});
 try{
  const verification=await send("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:config.secret,response:lead.challenge}),cache:"no-store",redirect:"error",signal:AbortSignal.timeout(8000)});
  if(!verification.ok)return reply(503,{error:"unavailable"});
  const result=await verification.json();
  if(result.success!==true||result.hostname!==new URL(config.origin).hostname||result.action!=="demo_request")return reply(422,{error:"challenge"});
  const master=await send(config.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json",Authorization:"Bearer "+config.token,"Idempotency-Key":lead.key},body:JSON.stringify(lead.payload),cache:"no-store",redirect:"error",signal:AbortSignal.timeout(10000)});
  if(master.status===429)return reply(429,{error:"rate_limit"});
  if(master.status===409)return reply(409,{error:"idempotency_conflict"});
  if(master.status!==200&&master.status!==201)return reply(503,{error:"unavailable"});
  const saved=await master.json();
  if(typeof saved.id!=="string"||!uuid.test(saved.id)||saved.status!=="requested")return reply(503,{error:"unavailable"});
  return reply(master.status,{id:saved.id,status:"requested"});
 }catch{return reply(503,{error:"unavailable"});}
}
