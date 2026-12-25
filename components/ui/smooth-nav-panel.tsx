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
// useLayouts Smooth Dropdown (MIT), adapted from its measured spring surface,
// staggered content and eased row indicator. Existing real links stay intact.
// https://uselayouts.com/docs/components/smooth-dropdown
import {useLayoutEffect,useRef,useState,type ReactNode} from "react";
import {m,useIsPresent,useReducedMotion,type Transition} from "framer-motion";
const spring:Transition={type:"spring",damping:34,stiffness:380,mass:.8};
const indicatorSpring:Transition={type:"spring",damping:30,stiffness:520,mass:.8};
export function SmoothNavPanel({id,children,triggerWidth}:{id:string;children:ReactNode;triggerWidth:number}){
 const content=useRef<HTMLDivElement>(null),reduced=useReducedMotion(),present=useIsPresent();
 const [size,setSize]=useState({width:triggerWidth,height:38});
 const [indicator,setIndicator]=useState<{y:number;height:number}|null>(null);
 const measure=()=>{const el=content.current;if(el){const rect=el.getBoundingClientRect();setSize({width:Math.ceil(rect.width),height:Math.ceil(rect.height)});}};
 useLayoutEffect(()=>{const el=content.current;if(!el)return;measure();const ro=new ResizeObserver(measure);ro.observe(el);return()=>ro.disconnect();},[]);
 function moveIndicator(target:EventTarget|null){
   const el=content.current;if(!el||!(target instanceof Element))return;
   const row=target.closest<HTMLElement>("[data-smooth-nav-row]");if(!row||!el.contains(row))return;
   setIndicator({y:row.offsetTop,height:row.offsetHeight});
 }
 return <m.div id={id} inert={!present} aria-hidden={!present||undefined} style={{pointerEvents:present?"auto":"none"}} data-testid="smooth-nav-panel" className="absolute left-1/2 top-full z-[101] mt-1 -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-bg-card shadow-xl" 
   initial={reduced?false:{width:triggerWidth,height:38,opacity:.6,borderRadius:10}}
   animate={{width:size.width+2,height:size.height+2,opacity:1,borderRadius:14}}
   exit={{opacity:0,height:38,width:triggerWidth,transition:{duration:reduced?0:.16}}}
   transition={reduced?{duration:0}:spring}>
    <m.div ref={content} className="relative w-max min-w-[17rem] max-w-[22rem] p-2" initial={reduced?false:{opacity:0,y:-5}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.18,delay:reduced?0:.06}} onPointerMove={event=>moveIndicator(event.target)} onPointerLeave={()=>setIndicator(null)} onFocusCapture={event=>moveIndicator(event.target)} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setIndicator(null)}}>
      {indicator&&<m.div aria-hidden className="pointer-events-none absolute left-2 right-2 rounded-lg bg-[var(--accent-light)]" initial={false} animate={indicator} transition={reduced?{duration:0}:indicatorSpring}><span className="absolute inset-y-[20%] left-0 w-[3px] rounded bg-accent"/></m.div>}
      {children}
    </m.div>
 </m.div>;
}
