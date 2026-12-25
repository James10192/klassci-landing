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
    const hero=page.getByTestId("home-demo");
    await hero.waitFor({state:"visible"});
    await page.getByTestId("hero-editorial-feature").locator("img").evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
    assert.equal(await page.locator("h1").evaluate(el=>getComputedStyle(el).color),"rgb(255, 255, 255)","hero headline remains legible on dark background");
    assert.equal(await page.getByTestId("problem-bento").locator("button").count(),4);
    assert.equal(await page.getByTestId("problem-bento").locator("img").count(),0,"editorial folders use typography, not recycled photos");
    assert.equal(await page.getByTestId("home-sdg-impact").count(),1,"SDG section retained on homepage");
    assert.equal(await page.getByTestId("editorial-sdgs").locator("article").count(),9,"all nine SDGs retained");
    assert.ok(await page.getByTestId("editorial-sdgs").locator("img").evaluateAll(images=>images.every(img=>!img.getAttribute("src").includes("odd-"))),"no recycled ODD photos in homepage");
    assert.ok((await page.getByTestId("home-scene-finance").boundingBox()).height>=140,"folder cards retain useful area");
    await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-hero.png",animations:"disabled"});
    assert.equal(await page.locator("h1").count(),1);
    assert.ok(await page.locator("#benefices-kl").count());
    assert.ok(await page.locator('a[href="/'+locale+'/inscription"]').count());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"horizontal overflow");
    const navAction=page.locator("nav[aria-label=Principale] a").filter({hasText:locale==="fr"?"Démo":"Demo"});
    assert.ok(await navAction.first().isVisible(),"demo nav CTA hidden");
    const chapters=["finance","scolarite","gouvernance","enseignement"];
    for(const key of chapters){
      const choice=page.getByTestId("home-scene-"+key);
      await choice.click();
      assert.equal(await choice.getAttribute("aria-pressed"),"true");
      assert.equal(await page.getByTestId("home-scene-link").getAttribute("href"),"#probleme-"+key);
      assert.equal(await page.getByTestId("home-problem-"+key).count(),1);
      assert.ok(await page.getByTestId("home-scene-preview").innerText());
      const problem=page.getByTestId("story-problem-"+key),solution=page.getByTestId("story-solution-"+key);
      assert.equal(await page.getByTestId("story-practical-"+key).locator("li").count(),3,"three explained workflows");
      assert.ok(await page.getByTestId("story-outcome-"+key).locator("a").count(),"outcome has a relevant CTA");
      const context=problem.getByTestId("scene-parallax-layer");
      await context.scrollIntoViewIfNeeded();
      const picture=problem.locator("img");
      if(await picture.count()){
        await picture.evaluate(img=>img.decode());
        assert.ok(await picture.evaluate(img=>img.naturalWidth>0));
        assert.doesNotMatch(await picture.getAttribute("src"),/odd-|scenarios%2F.*svg/,"no recycled imagery");
      }else assert.ok(await problem.getByTestId("story-text-"+key).isVisible(),"text-only story until new generated photo arrives");
      assert.equal(await problem.getByTestId("scene-parallax-layer").evaluate(el=>getComputedStyle(el).transform),"none","reduced motion disables image parallax");
      {
        const evidence=solution.locator("img");
        await evidence.scrollIntoViewIfNeeded();
        await evidence.evaluate(img=>img.decode());
        if(await picture.count()) assert.notEqual(await picture.getAttribute("src"),await evidence.getAttribute("src"),"problem and solution remain distinct");
        const gallery=solution.getByTestId("story-gallery-"+key);
        const tabs=gallery.getByRole("button");
        assert.ok(await tabs.count()>=2);
        for(const tab of await tabs.all()){
          await tab.click();
          assert.equal(await tab.getAttribute("aria-pressed"),"true");
          const img=gallery.locator("img");
          await img.evaluate(image=>image.decode());
          assert.ok(await img.evaluate(image=>image.naturalWidth>0));
          assert.match(await gallery.locator("a").getAttribute("href"),/^\/img\/proofs\/.+\.webp$/);
        }
        await tabs.first().click();
      }
      assert.equal(await page.getByTestId("story-tutorial-"+key).count(),0,"no tutorial CTA before a published link");
      await page.screenshot({path:"audit-accueil/"+locale+"-"+name+"-"+key+".png",animations:"disabled"});
    }
    assert.equal(await page.getByTestId("story-parallax-layer").first().evaluate(el=>getComputedStyle(el).transform),"none","reduced motion disables parallax");
    await page.getByTestId("home-scene-link").click();
    await page.waitForFunction(()=>location.hash==="#probleme-enseignement");
    const learning=page.getByTestId("home-learning-vision");
    assert.match(await learning.innerText(),locale==="fr"?/Classe en direct/:/Live class/);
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
 const animated=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
 try{
   const errors=[];animated.on("pageerror",error=>errors.push(error.message));
   await animated.goto(site+"/fr",{waitUntil:"domcontentloaded"});
   const grid=animated.getByTestId("problem-bento");
   const box=await grid.boundingBox();
   const first=animated.getByTestId("home-scene-finance");
   const second=animated.getByTestId("home-scene-scolarite");
   await animated.mouse.move(0,0);
   const before=await second.boundingBox();
   await second.hover();
   await animated.waitForFunction(()=>document.querySelector("[data-testid=problem-bento]")?.getAttribute("data-active")==="1");
   await animated.waitForTimeout(700);
   const expanded=await second.boundingBox();
   assert.ok(expanded.width>before.width*1.25,"spring visibly expands hovered scene");
   assert.equal(await second.getAttribute("data-featured"),"true");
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
   assert.equal(await first.getAttribute("aria-pressed"),"true");
   assert.equal(await animated.getByTestId("home-scene-link").getAttribute("href"),"#probleme-finance");
   assert.ok(await animated.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.equal(errors.length,0,errors.join("; "));
   await animated.screenshot({path:"audit-accueil/fr-desktop-motion.png"});
   // Scroll-linked proof: an actual non-interactive image moves while its
   // section stays in normal document flow. Reduced motion is tested below.
   const sceneLayer=animated.getByTestId("scene-parallax-layer").first();
   await sceneLayer.scrollIntoViewIfNeeded();
   await animated.waitForTimeout(200);
   const beforeScene=await sceneLayer.evaluate(el=>getComputedStyle(el).transform);
   await animated.evaluate(()=>window.scrollBy(0,280));
   await animated.waitForTimeout(300);
   const afterScene=await sceneLayer.evaluate(el=>getComputedStyle(el).transform);
   assert.notEqual(beforeScene,afterScene,"context image has independent scroll-linked parallax");
   const layer=animated.getByTestId("story-parallax-layer").first();
   await layer.scrollIntoViewIfNeeded();
   await animated.waitForTimeout(200);
   const initial=await layer.evaluate(el=>getComputedStyle(el).transform);
   await animated.evaluate(()=>window.scrollBy(0,220));
   await animated.waitForTimeout(300);
   const shifted=await layer.evaluate(el=>getComputedStyle(el).transform);
   assert.notEqual(shifted,initial,"parallax responds to real scroll");
   await animated.screenshot({path:"audit-accueil/fr-desktop-parallax.png"});
   assert.equal(errors.length,0,errors.join("; "));
 }finally{await animated.close()}
}finally{await browser.close()}
