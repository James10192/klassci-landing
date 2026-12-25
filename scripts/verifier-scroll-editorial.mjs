import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const site=process.env.SITE_URL||"http://127.0.0.1:3100";
await mkdir("audit-scroll",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
// Real transforms across two scroll positions, not just existence of attributes.
// Avoid measuring the parent whose geometry is animated; use the stable trigger.
const stories=["finance","scolarite","gouvernance","enseignement"];
const cases=[
 ["dossiers","[data-folder-scroll]","[data-folder-sleeve]"],
 ...stories.flatMap(s=>[
  [`${s}-preuve`,`[data-story-scroll="${s}"] [data-story-visual]`,null],
  [`${s}-etape`,`[data-story-scroll="${s}"] [data-story-step]`,"[data-step-rule]"],
 ]),
 ["temoignage","[data-testimonial-scroll]","[data-testimonial-card]"],
 ["editions","[data-edition-scroll]","[data-edition-icon]"],
 ["odd-debut","[data-impact-scroll]","[data-impact-content]"],
 ["odd-fin","[data-impact-scroll]:last-child","[data-impact-content]"],
 ["outils","[data-tool-scroll]","[data-tool-arrow]"],
 ["cta","[data-close-scroll]","[data-close-orbit]"],
];
try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const mobile=viewport.width<1024;
  const page=await browser.newPage({viewport,reducedMotion:"no-preference"});
  const errors=[]; page.on("pageerror",e=>errors.push(e.message));
  try{
   await page.goto(site+"/fr",{waitUntil:"domcontentloaded"});
   await page.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="true");
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForTimeout(700);
   for(const [name,selector,child] of cases){
    const target=page.locator(selector).first();
    const motion=child?target.locator(child).first():target;
    // Go to the stable trigger's absolute position. Story proofs use their
    // non-animated containing frame; other cases use their parent/card.
    const coordinate=async()=>target.evaluate((el,child)=>{const e=child?el:el.parentElement;return Math.round(e.getBoundingClientRect().top+scrollY)},child);
    let at=await coordinate();
    await page.evaluate(y=>scrollTo({top:Math.max(0,y-innerHeight*.97),behavior:"instant"}),at);
    await page.waitForTimeout(1100);
    at=await coordinate();
    const before=await motion.evaluate(el=>({t:getComputedStyle(el).transform,o:getComputedStyle(el).opacity}));
    for(const fraction of [.64,.24]){
      await page.evaluate(({at,fraction})=>scrollTo({top:Math.max(0,at-innerHeight*fraction),behavior:"instant"}),{at,fraction});
      await page.waitForTimeout(750);
    }
    const after=await motion.evaluate(el=>({t:getComputedStyle(el).transform,o:getComputedStyle(el).opacity}));
    assert.notEqual(before.t,after.t,`${viewport.width} ${name}: actual scroll-linked transform ${before.t} → ${after.t}`);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${name}: no horizontal overflow`);
    console.log("PASS",viewport.width,name,before.t,"→",after.t);
    if(["finance-preuve","scolarite-preuve","gouvernance-preuve","enseignement-preuve","editions","odd-fin","cta"].includes(name))await page.screenshot({path:`audit-scroll/${viewport.width}-${name}.png`});
   }
   // Native interactions still work after the scroll timeline has played.
   await page.getByTestId("home-scene-finance").click();
   const dialog=page.getByTestId("problem-dossier-dialog");await dialog.waitFor({state:"visible"});
   await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});
   const testimonial=page.getByTestId("esbtp-testimonial-play");
   assert.equal(await page.getByTestId("esbtp-testimonial-video").count(),0,"no video download before opt-in");
   await testimonial.click();
   const testimonialDialog=page.getByTestId("esbtp-testimonial-dialog");
   await testimonialDialog.waitFor({state:"visible"});
   const video=page.getByTestId("esbtp-testimonial-video");
   await video.waitFor({state:"visible"});
   assert.equal(await video.getAttribute("src"),"/videos/testimonial.mp4");
   assert.equal(await video.evaluate(el=>el.controls),true);
   await page.screenshot({path:`audit-scroll/${viewport.width}-temoignage-video.png`});
   await page.keyboard.press("Escape");await testimonialDialog.waitFor({state:"hidden"});
   assert.equal(await video.count(),0,"video is removed on close");
   assert.equal(await testimonial.evaluate(el=>document.activeElement===el),true);
   // A live reduced-motion toggle reverts all editorial transforms and
   // returns the unanimated DOM, without remounting or losing content.
   await page.emulateMedia({reducedMotion:"reduce"});
   await page.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="reduced");
   await page.waitForTimeout(500);
   for(const [name,selector,child] of cases){
    const target=page.locator(selector).first(),motion=child?target.locator(child).first():target;
    assert.ok(await motion.evaluate(el=>{const t=getComputedStyle(el).transform;return (t==="none"||new DOMMatrix(t).isIdentity)&&Number(getComputedStyle(el).opacity)===1}),`reduced motion: ${name}`);
   }
   assert.equal(await page.locator("[data-testid=editorial-sdgs] article").count(),9);
   assert.equal(errors.length,0,errors.join("; "));
   console.log("PASS",viewport.width,"dialog, reduced-motion, nine ODD, no page errors");
  }finally{await page.close()}
 }
}finally{await browser.close()}
