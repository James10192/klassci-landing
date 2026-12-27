import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {readFile,mkdir} from "node:fs/promises";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
const out=process.env.DIAGNOSTIC_OUTPUT||"audit-diagnostic";
await mkdir(out,{recursive:true});
const axe=await readFile(require.resolve("axe-core/axe.min.js"),"utf8");
const scenarios=[
 {locale:"fr",type:"university",vals:Array(12).fill(0),score:"0/100",width:1440,theme:"light"},
 {locale:"en",type:"college",vals:Array(12).fill(3),score:"100/100",width:390,theme:"dark"},
 {locale:"fr",type:"school",vals:[3,3,0,0,3,3,1,1,3,3,3,3],score:"72/100",width:1440,theme:"dark"}
];
for(const s of scenarios){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage",...(process.env.CHROMIUM_PATH?["--single-process"]:[])]});
  const id=s.locale+"-"+s.type+"-"+s.theme;
  const page=await browser.newPage({viewport:{width:s.width,height:900},colorScheme:s.theme,reducedMotion:"reduce"});
  const errors=[],network=[];page.on("pageerror",e=>errors.push(e.message));page.on("request",r=>{if(r.method()==="POST")network.push({url:r.url(),data:r.postData()});});
  try{
   await page.goto(site+"/"+s.locale+"/diagnostic",{waitUntil:"domcontentloaded"});
   await page.evaluate(()=>document.fonts.ready);
   await page.getByTestId("diagnostic-type-"+s.type).check();
   await page.addScriptTag({content:axe});
   const audit=async name=>{
    const r=await page.evaluate(async()=>await axe.run("main",{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]}}));
    assert.deepEqual(r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],id+" "+name+" axe");
   };
   await audit("intro");
   await page.screenshot({path:out+"/"+id+"-intro.png",fullPage:true,animations:"disabled"});
   await page.getByTestId("diagnostic-start").click();
   assert.ok(await page.getByTestId("diagnostic-next").isDisabled());
   await audit("question");
   await page.screenshot({path:out+"/"+id+"-question.png",fullPage:true,animations:"disabled"});
   for(let i=0;i<12;i++){
    await page.getByTestId("diagnostic-answer-"+s.vals[i]).check();
    if(i===1){await page.getByTestId("diagnostic-prev").click();assert.ok(await page.getByTestId("diagnostic-answer-"+s.vals[0]).isChecked());await page.getByTestId("diagnostic-next").click();assert.ok(await page.getByTestId("diagnostic-answer-"+s.vals[1]).isChecked());}
    await page.getByTestId("diagnostic-next").click();
   }
   assert.equal(await page.getByTestId("diagnostic-score").innerText(),s.score);
   assert.equal(await page.getByTestId("diagnostic-roadmap").locator("article").count(),3);
   if(s.score==="100/100")assert.equal(await page.getByTestId("diagnostic-priorities").locator("article").count(),0);
   if(s.score==="72/100"){assert.match(await page.getByTestId("diagnostic-priorities").innerText(),/Finances/);assert.match(await page.getByTestId("diagnostic-priorities").innerText(),/Gouvernance/);}
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await audit("result");
   await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
   await page.screenshot({path:out+"/"+id+"-result.png",fullPage:true,animations:"disabled"});
   if(s.locale==="fr"&&s.type==="university"){await page.pdf({path:out+"/diagnostic-example.pdf",format:"A4",printBackground:true,margin:{top:"12mm",bottom:"12mm",left:"12mm",right:"12mm"}});}
   assert.equal(await page.getByTestId("diagnostic-contact").getAttribute("href"),"/"+s.locale+"/demonstration");
   assert.equal(await page.evaluate(()=>Object.keys(localStorage).filter(x=>/diagnostic/i.test(x)).length),0);
   assert.ok(network.every(r=>!(/diagnostic.*(?:answers|score|institution)/i.test(r.data||""))),"diagnostic payload includes answers");
   await page.getByTestId("diagnostic-reset").click();assert.ok(await page.getByTestId("diagnostic-start").isDisabled());assert.equal(errors.length,0,errors.join(";"));
   console.log("PASS",id,s.score,"axe intro/question/result, 90-day plan, no persisted answers, reset, navigation");
  }finally{await browser.close();}
 }
