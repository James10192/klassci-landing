"use client";

/*
 * MIT License
 * 
 * Copyright (c) 2025 Urvish Mali
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

// useLayouts Gooey Navbar (MIT), adapted from the official published source:
// https://uselayouts.com/docs/components/gooey-navbar
// Preserve existing navigational elements; geometry is measured from actual
// links rather than synthetic uppercase text widths. No synthetic anchors.
import {useEffect,useLayoutEffect,useMemo,useRef,useState,type ReactNode} from "react";
import {useReducedMotion} from "framer-motion";

// --- Number Formatter Helper ---
function $(n: number): string {
  if (isNaN(n) || !isFinite(n)) return "0";
  return (Math.round(n * 100) / 100).toString();
}

// --- Exact SVG Pill Path Generator ---
function getPillPath(rect: { x: number; y: number; width: number; height: number }, radius: number) {
  const rClamped = Math.min(radius, rect.width / 2, rect.height / 2);
  const { x, y, width: w, height: h } = rect;
  return [
    `M${$(x)} ${$(y + rClamped)}`,
    `A${$(rClamped)} ${$(rClamped)} 0 0 1 ${$(x + rClamped)} ${$(y)}`,
    `L${$(x + w - rClamped)} ${$(y)}`,
    `A${$(rClamped)} ${$(rClamped)} 0 0 1 ${$(x + w)} ${$(y + rClamped)}`,
    `L${$(x + w)} ${$(y + h - rClamped)}`,
    `A${$(rClamped)} ${$(rClamped)} 0 0 1 ${$(x + w - rClamped)} ${$(y + h)}`,
    `L${$(x + rClamped)} ${$(y + h)}`,
    `A${$(rClamped)} ${$(rClamped)} 0 0 1 ${$(x)} ${$(y + h - rClamped)}`,
    `Z`,
  ].join(" ");
}

// --- Exact Tangent-Arc Liquid Gooey Bridge Generator ---
function getGooeyBridgePath(
  e: { x: number; y: number; width: number; height: number },
  t: { x: number; y: number; width: number; height: number },
  cornerRadius: number,
  neckHeight: number,
  pushFactor: number
) {
  if (pushFactor <= 0.02) return null;
  const a = e.height;
  const o = e.y + a / 2;
  const s = Math.min(cornerRadius, a / 2, e.width / 2, t.width / 2);
  if (s <= 0) return null;
  const c = e.x + e.width;
  const l = t.x;
  const u = l - c;
  if (u < 0) return null;
  const d = Math.min((neckHeight / 2) * pushFactor, a / 2 - 0.5);
  const f = u / 2 + s;
  const p = d - a / 2 + s;
  const m = 2 * (p - s);
  if (Math.abs(m) < 1e-4) return null;
  const h = (s * s - f * f - p * p) / m;
  if (!(h > 0) || s + h < f) return null;
  const g = Math.sqrt(Math.max(0, (s + h) * (s + h) - f * f));
  const mid = (c + l) / 2;
  const v = c - s;
  const y = e.y + s;
  const ee = mid - v;
  const b = e.y + s - g - y;
  const hyp = Math.hypot(ee, b) || 1;
  const te = v + (s * ee) / hyp;
  const S = y + (s * b) / hyp;
  const C = 2 * mid - te;
  return [
    `M${$(te)} ${$(S)}`,
    `A${$(h)} ${$(h)} 0 0 0 ${$(C)} ${$(S)}`,
    `L${$(C)} ${$(2 * o - S)}`,
    `A${$(h)} ${$(h)} 0 0 0 ${$(te)} ${$(2 * o - S)}`,
    `Z`,
  ].join(" ");
}


type Rect={x:number;y:number;width:number;height:number};
type Item={key:string;active:boolean;content:ReactNode};

export function GooeyNavigation({items,className}:{items:Item[];className:string}){
 const ref=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 const [rects,setRects]=useState<Rect[]>([]);
 const [hovered,setHovered]=useState<number|null>(null);
 const [focused,setFocused]=useState<number|null>(null);
 const focusIndex=hovered??focused;
 const activeIndex=items.findIndex(item=>item.active);
 const read=()=>{
   const el=ref.current;if(!el||!el.getClientRects().length)return;
   const container=el.getBoundingClientRect();
   const next=Array.from(el.querySelectorAll<HTMLElement>(":scope > [data-gooey-slot]")).map(slot=>{
      const box=slot.getBoundingClientRect();return {x:box.x-container.x,y:box.y-container.y,width:box.width,height:box.height};
   });
   if(next.every(r=>r.width>0))setRects(previous=>JSON.stringify(previous)===JSON.stringify(next)?previous:next);
 };
 const key=items.map(item=>item.key).join("|");
 useLayoutEffect(()=>{
   const el=ref.current;if(!el)return;
   const ro=new ResizeObserver(read);ro.observe(el);
   el.querySelectorAll(":scope > [data-gooey-slot]").forEach(slot=>ro.observe(slot));
   read();return()=>ro.disconnect();
 },[key]);
 const target=useMemo(()=>rects.slice(0,-1).map((_,i)=>focusIndex===i||focusIndex===i+1||activeIndex===i||activeIndex===i+1?1:0),[rects,focusIndex,activeIndex]);
 const [factors,setFactors]=useState<number[]>([]);
 const current=useRef<number[]>([]),velocity=useRef<number[]>([]);
 useEffect(()=>{
   if(reduced){current.current=target;setFactors(target);return;}
   let id:number,last=performance.now();
   const tick=(now:number)=>{
     // Original useLayouts spring solver; tuned for compact enterprise nav.
     const dt=Math.min((now-last)/1000,1/30);last=now;
     let moving=false;
     const positions=target.map((goal,i)=>{
       const p=current.current[i]??0,v=velocity.current[i]??0;
       const nv=v+(-260*(p-goal)-30*v)*dt,np=p+nv*dt;
       if(Math.abs(np-goal)<.001&&Math.abs(nv)<.01){velocity.current[i]=0;return goal;}
       moving=true;velocity.current[i]=nv;return Math.max(0,Math.min(1,np));
     });
     current.current=positions;setFactors(positions);if(moving)id=requestAnimationFrame(tick);
   };
   id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id);
 },[target,reduced]);
 const offsets=useMemo(()=>{
   // Tiny reserved movement; actual link hit area remains in its layout slot.
   // A bridge opens into 5px of separation without pushing logo or CTA.
   if(reduced)return rects.map(()=>0);
   const increments=rects.slice(0,-1).map((_,i)=>5*(factors[i]??0));
   const total=increments.reduce((a,b)=>a+b,0);
   return rects.map((_,i)=>increments.slice(0,i).reduce((a,b)=>a+b,0)-total/2);
 },[rects,factors,reduced]);
 const transformed=rects.map((box,i)=>({...box,x:box.x+(offsets[i]??0)}));
 const radius=Math.min(11,(rects[0]?.height??36)/2);
 const pillPath=transformed.map(rect=>getPillPath(rect,radius)).join(" ");
 const bridgePath=transformed.slice(0,-1).map((rect,i)=>getGooeyBridgePath(rect,transformed[i+1],radius,rect.height*.66,factors[i]??0)).filter(Boolean).join(" ");
 return <div ref={ref} className={className+" gooey-nav-rail relative isolate"}
   data-testid="gooey-nav-rail" onPointerLeave={()=>setHovered(null)} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setFocused(null);}}>
   <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] h-full w-full overflow-visible" data-testid="gooey-nav-svg">
     <path d={pillPath} fill="var(--gooey-pill)"/>
     <path d={bridgePath} fill="var(--gooey-pill)" data-testid="gooey-nav-bridge"/>
   </svg>
   {items.map((item,i)=><div key={item.key} data-gooey-slot className="relative shrink-0" onPointerEnter={event=>{if(event.pointerType!=="touch")setHovered(i);}} onFocusCapture={()=>setFocused(i)}>
      <div style={{transform:offsets[i]?`translateX(${offsets[i]}px)`:undefined}} className="relative" data-gooey-active={item.active||undefined}>
        {item.content}
        {item.active&&<span aria-hidden="true" className="pointer-events-none absolute bottom-[1px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-[#f58220]"/>}
      </div>
   </div>)}
 </div>;
}
