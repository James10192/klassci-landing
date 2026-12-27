import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const site = process.env.SITE_URL || "http://127.0.0.1:3100";
await mkdir("audit-accueil",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
try {
 for(const locale of ["fr","en"]){
  for(const [name,width,height] of [["desktop",1440,900],["tablet",768,1024],["mobile",390,844],["small",320,700]]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   try{
    const response=await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});
    assert.equal(response.status(),200);
    const schools=page.locator('section[aria-labelledby="etablissements-titre"]');
    assert.equal(await schools.count(),1,"school banner retained");
    assert.equal(await schools.locator("h2").count(),1,"school banner title retained");
    assert.ok(await schools.locator("li:not([aria-hidden=true])").count(),"school cards retained");
    assert.equal(await schools.locator(":scope > .container > p").count(),0,"school banner has no eyebrow or explanatory paragraph");
    const hero=page.getByTestId("home-demo");
    await hero.waitFor({state:"visible"});
    await page.waitForFunction(()=>document.querySelector('nav[aria-label="Principale"]')?.getAttribute("data-navigation-ready")==="true");
    const explorer=page.getByTestId("hero-editorial-feature");
    assert.equal(await explorer.getByTestId("illustrative-proof").count(),1,"exactly one active role");
    assert.equal(await explorer.locator("img").count(),0,"hero must not show raw screenshots");
    for(const role of ["finance","scolarite","enseignement","gouvernance"]){
      await explorer.getByTestId("hero-role-"+role).click();
      assert.equal(await explorer.getByTestId("hero-role-"+role).getAttribute("aria-pressed"),"true");
      assert.equal(await explorer.getByTestId("illustrative-proof").count(),1,"exactly one active role after switch");
      const opener=explorer.getByTestId("hero-story-proof-open-"+role);
      await opener.click();
      const dialog=explorer.getByTestId("hero-story-proof-dialog-"+role);
      await dialog.waitFor({state:"visible"});
      await dialog.locator("img").evaluate(img=>img.decode());
      assert.match(await dialog.locator("img").getAttribute("src"),/^\/img\/proofs\/.+\.webp$/);
      await page.keyboard.press("Escape");
      await dialog.waitFor({state:"hidden"});
    }
    await explorer.getByTestId("hero-role-finance").click();
    await page.evaluate(()=>window.scrollTo(0,0));
    assert.equal(await page.locator("h1").evaluate(el=>getComputedStyle(el).color),"rgb(255, 255, 255)","hero headline remains legible on dark background");
    assert.equal(await page.getByTestId("problem-bento").locator("button").count(),4);
    assert.equal(await page.getByTestId("problem-bento").locator("img").count(),0,"editorial folders use typography, not recycled photos");
    assert.equal(await page.getByTestId("home-sdg-impact").count(),1,"SDG section retained on homepage");
    assert.equal(await page.getByTestId("editorial-sdgs").locator("article").count(),9,"all nine SDGs retained");
    const portrait=page.getByTestId("problem-questions").locator('img[src*="portrait.webp"]');
    assert.equal(await portrait.count(),1,"generated portrait is present");
    await portrait.scrollIntoViewIfNeeded();
    await portrait.evaluate(el=>el.decode());
    assert.ok(await portrait.evaluate(el=>el.naturalWidth>0));
    const sdgPhotos=page.getByTestId("editorial-sdgs").locator("img");
    assert.equal(await sdgPhotos.count(),9,"nine newly generated ODD photos");
    for(const img of await sdgPhotos.all()){
      assert.match(decodeURIComponent(await img.getAttribute("src")),/\/img\/editorial\/odd-\d{2}\.webp/,"no recycled ODD photos in homepage");
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el=>el.decode());
      assert.ok(await img.evaluate(el=>el.naturalWidth>0));
    }
    assert.ok((await page.getByTestId("home-scene-finance").boundingBox()).height>=90,"folder has a usable touch target");
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-hero.png",animations:"disabled"});
    assert.equal(await page.locator("h1").count(),1);
    assert.ok(await page.locator("#benefices-kl").count());
    assert.ok(await page.locator('a[href="/'+locale+'/inscription"]').count());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"horizontal overflow");
    const navAction=page.getByTestId("nav-diagnostic").first();
    assert.ok(await navAction.first().isVisible(),"demo nav CTA hidden");
    const flow=page.getByTestId("connected-school");
    assert.ok(await flow.getByTestId("workflow-logo").locator('img[alt="KLASSCI"]').isVisible(),"the brand mark is the convergence hub");
    assert.equal(await flow.getByTestId("workflow-outcomes").locator("li").count(),5);
    await flow.getByTestId("workflow-logo").scrollIntoViewIfNeeded();
    if(width>=768){
      await page.waitForFunction(()=>[...document.querySelectorAll('[data-testid="workflow-stage"] svg > path[d]')].filter(el=>el.getAttribute("d").startsWith("M ")).length>=12);
    }
    assert.equal(await page.getByTestId("hidden-cost").count(),0,"the rejected calculator is absent from homepage");
    assert.ok(await page.locator('a[href$="/outils/charge-administrative"]').count(),"the independent tool remains reachable");
    const adminCost=page.getByTestId("home-administrative-cost-cta");
    assert.equal(await adminCost.count(),1,"a concise cost CTA is visible after the problem folders");
    assert.equal(await adminCost.locator("form").count(),0,"do not embed the calculator on the homepage");
    const costLink=page.getByTestId("home-administrative-cost-link");
    assert.equal(await costLink.getAttribute("href"),"/"+locale+"/outils/charge-administrative");
    assert.ok(await costLink.isVisible());
    assert.match(await adminCost.innerText(),locale==="fr"?/Combien d’heures perdez-vous chaque année/:/How many hours do you lose each year/);

    assert.equal(await page.getByTestId("home-whatsapp").count(),0,"no WhatsApp link without an approved business line");
    if(name==="desktop"){
      const hiddenNav=await page.addStyleTag({content:'nav[aria-label="Principale"]{visibility:hidden!important}'});
      await flow.screenshot({path:"audit-accueil/"+locale+"-convergence.png",animations:"disabled"});
      await page.getByTestId("problem-questions").screenshot({path:"audit-accueil/"+locale+"-dossiers.png",animations:"disabled"});
      await hiddenNav.evaluate(el=>el.remove());
    }
    const chapters=["finance","scolarite","gouvernance","enseignement"];
    const layouts=await page.locator("[data-layout]").evaluateAll(elements=>elements.map(el=>el.getAttribute("data-layout")).filter(v=>["finance-console","jury-dossier","audit-investigation","teaching-planning"].includes(v)));
    assert.equal(new Set(layouts).size,4,"distinct editorial layouts");
    for(const key of chapters){
      const choice=page.getByTestId("home-scene-"+key);
      const overflowBeforeDossier=await page.evaluate(()=>document.body.style.overflow);
      await choice.click();
      const dossier=page.getByTestId("problem-dossier-dialog");
      await dossier.waitFor({state:"visible"});
      assert.equal(await dossier.evaluate(el=>el.open),true,"click opens an actual native dialog");
      const screenshot=dossier.getByTestId("dossier-proof");
      await screenshot.evaluate(img=>img.decode());
      assert.match(await screenshot.getAttribute("src"),/^\/img\/proofs\/.+\.webp$/);
      assert.ok(await dossier.getByTestId("problem-dossier-detail").isVisible());
      assert.equal(await dossier.getByTestId("problem-dossier-detail").getAttribute("href"),"#probleme-"+key);
      if(name==="desktop")await page.screenshot({path:`audit-accueil/${locale}-dossier-dialog-${key}.png`});
      await page.keyboard.press("Escape");
      await dossier.waitFor({state:"hidden"});
      assert.equal(await choice.evaluate(el=>document.activeElement===el),true,"focus returns to dossier");
      await page.waitForFunction(v=>document.body.style.overflow===v,overflowBeforeDossier);
      assert.equal(await choice.getAttribute("aria-pressed"),"true");
      assert.equal(await page.getByTestId("home-scene-link").getAttribute("href"),"#probleme-"+key);
      assert.equal(await page.getByTestId("home-problem-"+key).count(),1);
      assert.ok(await page.getByTestId("home-scene-preview").innerText());
      const problem=page.getByTestId("story-problem-"+key),solution=page.getByTestId("story-solution-"+key);
      assert.equal(await page.getByTestId("story-practical-"+key).locator("li").count(),3,"three explained workflows");
      assert.ok(await page.getByTestId("story-outcome-"+key).locator("a").count(),"outcome has a relevant CTA");
      const picture=problem.locator("img");
      assert.equal(await picture.count(),1,"new context photograph is required");
      {
        await picture.scrollIntoViewIfNeeded();
        await picture.evaluate(img=>img.decode());
        assert.ok(await picture.evaluate(img=>img.naturalWidth>0));
        assert.match(decodeURIComponent(await picture.getAttribute("src")),/\/img\/editorial\/problem-[a-z]+\.webp/,"new contextual imagery");
        assert.equal(await problem.getByTestId("scene-parallax-layer").evaluate(el=>getComputedStyle(el).transform),"none","reduced motion disables image parallax");
      }
      {
        assert.equal(await solution.locator("img").count(),0,"real screenshot is only mounted in dialog");
        assert.ok(await solution.getByTestId("illustrative-proof").isVisible(),"illustration is visible");
        const gallery=solution.getByTestId("story-gallery-"+key);
        const tabs=gallery.getByRole("group").getByRole("button");
        assert.ok(await tabs.count()>=2);
        for(const tab of await tabs.all()){
          await tab.click();
          assert.equal(await tab.getAttribute("aria-pressed"),"true");
          assert.equal(await gallery.locator("img").count(),0,"no screenshot before interaction");
          const proofId=(await tab.getAttribute("data-testid")).replace("proof-"+key+"-","");
          const opener=gallery.getByTestId("story-proof-open-"+key);
          const dialog=gallery.getByTestId("story-proof-dialog-"+key);
          const originalUrl=page.url(), tabsBefore=page.context().pages().length, overflowBefore=await page.evaluate(()=>document.body.style.overflow);
          await opener.click();
          await dialog.waitFor({state:"visible"});
          assert.equal(await dialog.evaluate(el=>el.open),true,"native modal opens");
          assert.equal(page.url(),originalUrl,"no navigation");
          assert.equal(page.context().pages().length,tabsBefore,"no new tab");
          const modalImage=dialog.locator("img");
          await modalImage.evaluate(image=>image.decode());
          assert.equal(await modalImage.getAttribute("src"),"/img/proofs/"+proofId+".webp");
          assert.match(await modalImage.getAttribute("src"),/^\/img\/proofs\/.+\.webp$/);
          const zoom=dialog.getByTestId("proof-dialog-zoom");
          await zoom.click();
          assert.equal(await zoom.getAttribute("aria-pressed"),"true");
          await zoom.click();
          assert.equal(await zoom.getAttribute("aria-pressed"),"false");
          await page.keyboard.press("Escape");
          await dialog.waitFor({state:"hidden"});
          assert.equal(await opener.evaluate(el=>document.activeElement===el),true,"focus restored");
          await page.waitForFunction(v=>document.body.style.overflow===v,overflowBefore);
          assert.equal(await page.evaluate(()=>document.body.style.overflow),overflowBefore,"body scroll restored");

        }
        await tabs.first().click();
        const trigger=gallery.getByTestId("story-proof-open-"+key);
        await trigger.focus();
        await page.keyboard.press("Enter");
        const modal=gallery.getByTestId("story-proof-dialog-"+key);
        await modal.waitFor({state:"visible"});
        await modal.locator("img").evaluate(image=>image.decode());
        if(key==="finance") await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-proof-dialog.png"});
        await modal.getByTestId("proof-dialog-close").click();
        await modal.waitFor({state:"hidden"});
        assert.equal(await trigger.evaluate(el=>document.activeElement===el),true);
      }
      assert.equal(await page.getByTestId("story-tutorial-"+key).count(),0,"no tutorial CTA before a published link");
      await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-"+key+".png",animations:"disabled"});
      if(name==="desktop"){
        const hideNav=await page.addStyleTag({content:'nav[aria-label="Principale"]{visibility:hidden!important}'});
        await page.getByTestId("home-problem-"+key).screenshot({path:"audit-accueil/"+locale+"-chapter-"+key+".png",animations:"disabled"});
        await hideNav.evaluate(el=>el.remove());
      }
    }
    assert.equal(await page.getByTestId("hero-explorer-play").isVisible(),false,"reduced motion disables autoplay");
    await page.getByTestId("home-scene-link").click();
    await page.waitForFunction(()=>location.hash==="#probleme-enseignement");
    const learning=page.getByTestId("home-learning-vision");
    assert.match(await learning.innerText(),locale==="fr"?/Classe en direct/:/Live class/);
    for(const mode of ["resources","activity","live"]){
      const button=learning.getByTestId("learn-view-"+mode);
      await button.click();
      assert.equal(await button.getAttribute("aria-pressed"),"true");
      const content=learning.getByTestId("learn-mode-content");
      assert.ok(await content.isVisible());
      if(mode==="resources")assert.match(await content.innerText(),locale==="fr"?/Exercices d’application/:/Practice exercises/);
      if(mode==="activity")assert.match(await content.innerText(),locale==="fr"?/À faire/:/To do/);
    }
    assert.doesNotMatch(await page.getByTestId("home-problem-enseignement").innerText(),/formateur indépendant|Independent trainer|cohortes|cohort programmes/i);
    assert.equal(await page.getByTestId("learning-mode-1").count(),0);
    assert.ok(await page.evaluate(()=>document.querySelector("#probleme-enseignement").getBoundingClientRect().top<document.querySelector("#univers").getBoundingClientRect().top),"editions must follow situations");
    const bento=page.getByTestId("hero-bento");
    assert.equal(await bento.locator("a").count(),4);
    for(const key of ["universite","grande-ecole","college","lms"]){
      const card=page.getByTestId("hero-bento-"+key);
      assert.equal(await card.getAttribute("href"),"/"+locale+"/"+key);
      assert.ok(await card.isVisible());
    }
    assert.match(await page.getByTestId("hero-bento-lms").innerText(),/KLASSCI Learn/);
    assert.match(await page.getByTestId("hero-bento-universite").innerText(),/LMD/);
    assert.match(await page.getByTestId("hero-bento-grande-ecole").innerText(),/BTS/);
    assert.doesNotMatch(await page.getByTestId("hero-bento-grande-ecole").innerText(),/LMD/);
    if(width===1440){
      const card=page.getByTestId("hero-bento-universite");
      await card.scrollIntoViewIfNeeded();
      await page.mouse.move(0,0);
      await page.evaluate(()=>document.activeElement?.blur());
      const before=await card.boundingBox();
      await card.hover();
      await page.waitForFunction(()=>document.querySelector("[data-testid=hero-bento]")?.getAttribute("data-active")==="0");
      const after=await card.boundingBox();
      assert.ok(after.width>before.width&&after.height>before.height,"hover expands the selected card");
      await page.mouse.move(0,0);
      await hero.focus();
      await card.focus();
      await page.waitForFunction(()=>document.querySelector("[data-testid=hero-bento]")?.getAttribute("data-active")==="0");
      const focused=await card.boundingBox();
      assert.ok(focused.width>before.width,"keyboard focus expands card");
      await hero.focus();
    }
    assert.equal(await hero.getAttribute("href"),"/"+locale+"/demonstration");
    await hero.click();
    await page.waitForURL("**/"+locale+"/demonstration");
    assert.equal(await page.locator("main form").count(),0,"no qualification form");
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-demo.png",animations:"disabled"});
    await page.goto(site+"/"+locale,{waitUntil:"domcontentloaded"});
    assert.equal(errors.length,0,errors.join("; "));
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-full.png",fullPage:true,animations:"disabled"});
    console.log("PASS",locale,name);
   }finally{await page.close()}
  }
 }
 for(const locale of ["fr","en"]){
  for(const route of ["universite","college"]){
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
    try{
      assert.equal((await page.goto(site+"/"+locale+"/"+route,{waitUntil:"domcontentloaded"})).status(),200);
      const photos=page.locator("#impact img");
      assert.equal(await photos.count(),9,route+" has nine ODD photos");
      const paths=[];
      for(const img of await photos.all()){
        const src=decodeURIComponent(await img.getAttribute("src"));
        assert.match(src,/\/img\/editorial\/odd-\d{2}\.webp/,route+" uses newly generated imagery");
        paths.push(src.match(/odd-\d{2}\.webp/)[0]);
        await img.scrollIntoViewIfNeeded();
        await img.evaluate(el=>el.decode());
        assert.ok(await img.evaluate(el=>el.naturalWidth>0));
      }
      assert.equal(new Set(paths).size,9,route+" images are distinct");
    }finally{await page.close()}
  }
 }
 const animated=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
 try{
   const errors=[];animated.on("pageerror",error=>errors.push(error.message));
   await animated.goto(site+"/fr",{waitUntil:"domcontentloaded"});
   await animated.waitForFunction(()=>document.querySelector('nav[aria-label="Principale"]')?.getAttribute("data-navigation-ready")==="true");
   await animated.waitForFunction(()=>document.querySelector("main")?.dataset.gsapReady==="true");
   const learnScene=animated.getByTestId("learn-scroll-scene");
   await learnScene.evaluate(el=>window.scrollTo(0,window.scrollY+el.getBoundingClientRect().top-innerHeight+80));
   await animated.waitForTimeout(900);
   const sceneBefore=await learnScene.evaluate(el=>getComputedStyle(el).transform);
   await learnScene.evaluate(el=>window.scrollTo(0,window.scrollY+el.getBoundingClientRect().top-innerHeight*.25));
   await animated.waitForTimeout(900);
   const sceneAfter=await learnScene.evaluate(el=>getComputedStyle(el).transform);
   assert.notEqual(sceneBefore,sceneAfter,"actual GSAP scrub moves the Learn scene");
   await animated.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
   await animated.waitForTimeout(1000);
   const flow=animated.getByTestId("workflow-stage");
   await animated.waitForFunction(()=>document.querySelector('[data-testid="workflow-stage"]')?.parentElement?.classList.contains("pin-spacer"));
   // ScrollTrigger recalculates positions after SplitText/font/layout refresh.
   // Sample well inside the real pin interval, not a stale natural-position estimate.
   await animated.waitForFunction(()=>{const el=document.querySelector('[data-testid="workflow-stage"]');return Number(el?.dataset.flowScrollEnd)>Number(el?.dataset.flowScrollStart);});
   const sample=async fraction=>{
     await flow.evaluate((el,fraction)=>{
       const start=Number(el.dataset.flowScrollStart),end=Number(el.dataset.flowScrollEnd);
       window.scrollTo({top:Math.round(start+(end-start)*fraction),behavior:"instant"});
     },fraction);
     await animated.waitForFunction(()=>getComputedStyle(document.querySelector('[data-testid="workflow-stage"]')).position==="fixed");
     await animated.waitForTimeout(1200);
     const sample=await flow.evaluate(el=>({top:el.getBoundingClientRect().top,expected:innerHeight*.2,position:getComputedStyle(el).position,progress:getComputedStyle(el.querySelector("[data-flow-progress]")).transform}));
     assert.equal(sample.position,"fixed","real pin remains active inside measured interval");
     assert.ok(Math.abs(sample.top-sample.expected)<4,`pin holds its designed viewport position (${JSON.stringify(sample)})`);
     return sample;
   };
   const pinStart=await sample(.18),a=pinStart.progress,pinned1=pinStart.top;
   await animated.screenshot({path:"audit-accueil/fr-flow-start.png"});
   await sample(.38);
   await sample(.58);
   const pinEnd=await sample(.82),b=pinEnd.progress,pinned2=pinEnd.top;
   assert.notEqual(a,b,`actual scroll changes the animated progress (${a} → ${b})`);
   const diagram=await flow.evaluate(stage=>{
     const bounds=stage.getBoundingClientRect();
     const sources=[...stage.querySelectorAll("[data-flow-source]")];
     const paths=[...stage.querySelectorAll(".flow-convergence-beam > path:first-child")];
     const outcomes=[...stage.querySelectorAll("[data-flow-outcome]")];
     const track=stage.querySelector("[data-flow-progress-track]").getBoundingClientRect();
     const caption=stage.querySelector("[data-flow-caption]").getBoundingClientRect();
     return {
       starts:sources.map((node,i)=>{
         const port=node.querySelector("[data-flow-source-port]").getBoundingClientRect(), label=node.querySelector("span:nth-child(2)").getBoundingClientRect();
         const p=paths[i].getPointAtLength(0);
         return {portX:port.left+port.width/2,portY:port.top+port.height/2,pathX:bounds.left+p.x,pathY:bounds.top+p.y,labelRight:label.right};
       }),
       outcomes:outcomes.map(node=>{
          const text=node.lastElementChild, box=text.getBoundingClientRect(), range=document.createRange();
          range.selectNodeContents(text);
          const content=range.getBoundingClientRect();
          return {clip:getComputedStyle(node).clipPath,visible:getComputedStyle(node).opacity,contentRight:content.right,boxRight:box.right};
       }),
       captionGap:caption.top-track.bottom
     };
   });
   assert.equal(diagram.starts.length,6);
   for(const start of diagram.starts){
     assert.ok(Math.abs(start.portX-start.pathX)<3&&Math.abs(start.portY-start.pathY)<3,`beam must begin at its fixed port: ${JSON.stringify(start)}`);
     assert.ok(start.pathX>start.labelRight+2,`beam must not cross a source label: ${JSON.stringify(start)}`);
   }
   for(const item of diagram.outcomes){
     assert.equal(item.clip,"none","an outcome never clips its text");
     assert.ok(Number(item.visible)>=.69,"the complete outcome remains readable during the animation");
     assert.ok(item.contentRight<=item.boxRight+1,"output text fits within its container");
   }
   assert.ok(diagram.captionGap>=8,`caption stays clear of progress (${diagram.captionGap}px)`);
   assert.ok(Math.abs(pinned1-pinned2)<4,`story remains pinned while scrolling (${pinned1} → ${pinned2})`);
   await animated.screenshot({path:"audit-accueil/fr-flow-end.png"});
   await animated.evaluate(()=>window.scrollTo(0,0));
   const grid=animated.getByTestId("problem-bento");
   const box=await grid.boundingBox();
   const first=animated.getByTestId("home-scene-finance");
   const second=animated.getByTestId("home-scene-scolarite");
   await animated.mouse.move(0,0);
   const before=await second.boundingBox();
   const paper=second.locator(".folder-paper--front"),flap=second.locator(".folder-flap");
   const closed=await paper.evaluate(el=>getComputedStyle(el).transform);
   const flapClosed=await flap.evaluate(el=>getComputedStyle(el).transform);
   await second.hover();
   await animated.waitForTimeout(650);
   const opened=await paper.evaluate(el=>getComputedStyle(el).transform);
   const flapOpened=await flap.evaluate(el=>getComputedStyle(el).transform);
   assert.notEqual(opened,closed,"paper slides out of folder at hover");
   assert.notEqual(flapOpened,flapClosed,"front flap opens at hover");
   const openedBounds=await second.boundingBox();
   assert.ok(Math.abs(openedBounds.width-before.width)<1,"opening a folder does not expand the card");
   await animated.getByTestId("problem-questions").screenshot({path:"audit-accueil/fr-dossier-ouvert.png"});
   await animated.mouse.move(0,0);
   await animated.waitForTimeout(650);
   assert.equal(await paper.evaluate(el=>getComputedStyle(el).transform),closed,"folder closes when the pointer leaves");
   // Cross cards quickly while springs are settling; the hero never changes size.
   for(const key of ["scolarite","gouvernance","enseignement","finance"]){
     await animated.getByTestId("home-scene-"+key).hover();
     await animated.waitForTimeout(100);
   }
   await animated.waitForTimeout(650);
   const after=await grid.boundingBox();
   assert.ok(Math.abs(after.height-box.height)<1,"desktop grid must not shift the hero");
   assert.ok(Math.abs(after.width-box.width)<1,"desktop grid width remains stable");
   await first.click();
   const modal=animated.getByTestId("problem-dossier-dialog");
   await modal.waitFor({state:"visible"});
   await animated.waitForTimeout(800);
   await animated.screenshot({path:"audit-accueil/fr-dossier-animated.png"});
   await modal.getByTestId("problem-dossier-close").click();
   await modal.waitFor({state:"hidden"});
   assert.equal(await first.getAttribute("aria-pressed"),"true");
   assert.equal(await first.getAttribute("data-open"),"true","click opens selected folder persistently");
   await animated.mouse.move(0,0);
   await animated.waitForTimeout(650);
   assert.notEqual(await first.locator(".folder-paper--front").evaluate(el=>getComputedStyle(el).transform),closed,"click keeps folder open after pointer leaves");
   await second.click();
   await modal.waitFor({state:"visible"});
   await animated.keyboard.press("Escape");
   await modal.waitFor({state:"hidden"});
   assert.equal(await first.getAttribute("data-open"),"false","previous folder closes on selection");
   assert.equal(await second.getAttribute("data-open"),"true");
   await first.click();
   await modal.waitFor({state:"visible"});
   await animated.keyboard.press("Escape");
   await modal.waitFor({state:"hidden"});
   assert.equal(await animated.getByTestId("home-scene-link").getAttribute("href"),"#probleme-finance");
   assert.ok(await animated.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.equal(errors.length,0,errors.join("; "));
   await animated.screenshot({path:"audit-accueil/fr-desktop-motion.png"});
   // Scroll-linked proof: an actual non-interactive image moves while its
   // section stays in normal document flow. Reduced motion is tested below.
   const sceneLayer=animated.getByTestId("scene-parallax-layer").first();
   if(await sceneLayer.count()){
     await sceneLayer.scrollIntoViewIfNeeded();
     await animated.waitForTimeout(200);
     const beforeScene=await sceneLayer.evaluate(el=>getComputedStyle(el).transform);
     await animated.evaluate(()=>window.scrollBy(0,280));
     await animated.waitForTimeout(300);
     const afterScene=await sceneLayer.evaluate(el=>getComputedStyle(el).transform);
     assert.notEqual(beforeScene,afterScene,"context image has independent scroll-linked parallax");
   }
   const progress=animated.getByTestId("home-scroll-progress");
   const initial=await progress.evaluate(el=>getComputedStyle(el).transform);
   await animated.evaluate(()=>window.scrollBy(0,220));
   await animated.waitForTimeout(300);
   const shifted=await progress.evaluate(el=>getComputedStyle(el).transform);
   assert.notEqual(initial,shifted,"scroll progress responds to real scroll");
   const heroExplorer=animated.getByTestId("hero-editorial-feature");
   await heroExplorer.getByTestId("hero-role-scolarite").click();
   assert.equal(await heroExplorer.getByTestId("hero-role-scolarite").getAttribute("aria-pressed"),"true");
   await animated.screenshot({path:"audit-accueil/fr-desktop-parallax.png"});
   assert.equal(errors.length,0,errors.join("; "));
 }finally{await animated.close()}
}finally{await browser.close()}

// Scroll editorial: desktop/mobile, measurable scrub and reduced-motion.
await import("./verifier-scroll-editorial.mjs");
