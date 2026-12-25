import assert from "node:assert/strict";
import {questions,dimensions,evaluateDiagnostic} from "../lib/marketing/diagnostic.ts";
const all=n=>Object.fromEntries(questions.map(q=>[q.id,n]));
assert.equal(questions.length,12);
assert.equal(new Set(questions.map(q=>q.id)).size,12);
assert.equal(dimensions.length,6);
assert.equal(evaluateDiagnostic({}),null);
assert.equal(evaluateDiagnostic({...all(3),[questions[0].id]:4}),null);
assert.equal(evaluateDiagnostic({...all(3),[questions[0].id]:null}),null);
assert.equal(evaluateDiagnostic(all(0)).score,0);
assert.equal(evaluateDiagnostic(all(1)).score,33);
assert.equal(evaluateDiagnostic(all(2)).score,67);
assert.equal(evaluateDiagnostic(all(3)).score,100);
assert.equal(evaluateDiagnostic(all(3)).priorities.length,0);
const mixed=all(3);
for(const q of dimensions[1].questions)mixed[q.id]=0;
for(const q of dimensions[3].questions)mixed[q.id]=1;
const r=evaluateDiagnostic(mixed);
assert.equal(r.score,72);
assert.deepEqual(r.priorities.map(x=>x.id),["finance","governance"]);
assert.equal(r.scores.find(x=>x.id==="finance").score,0);
assert.equal(r.scores.find(x=>x.id==="governance").score,33);
assert.equal(evaluateDiagnostic(all(0)).priorities.length,3);
console.log("PASS diagnostic scoring: boundaries, incomplete/invalid answers, dimensions and priorities");
const zero=evaluateDiagnostic(all(0));
const max=evaluateDiagnostic(all(3));
assert.equal(zero.maturity,"foundation");
assert.equal(max.maturity,"controlled");
assert.deepEqual(zero.plan.map(x=>x.day),[30,60,90]);
assert.equal(zero.plan.every(x=>x.items.length===3),true);
assert.equal(max.plan.every(x=>x.items.length===2),true);
assert.equal(new Set(max.plan.flatMap(x=>x.items.map(y=>y.id))).size,6);
for(const type of ["university","college","school"]){
 for(const q of questions){
  for(const locale of ["fr","en"]){
   assert.ok(q.prompt[type][locale]);
   assert.equal(q.options.length,4);
   assert.ok(q.options.every(a=>a[locale]));
  }
 }
}
assert.equal(r.priorities[0].gaps[0].id,"finance-1");
assert.equal(r.priorities[0].gaps[0].options[mixed["finance-1"]].fr,"Reçus papier et vérification de mémoire");
assert.ok(r.plan.every(stage=>stage.items.every(a=>a.title.fr&&a.title.en&&a.owner.fr&&a.measure.en)));
console.log("PASS diagnostic v2: all contexts, qualitative levels, gap evidence, 30/60/90 and verification-only maximum");
