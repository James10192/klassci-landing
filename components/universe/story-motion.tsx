"use client";

import {m, useReducedMotion, useScroll, useTransform} from "framer-motion";
import {useRef, type ReactNode} from "react";

/** Scroll-linked visual layers, based on Motion's official React parallax
 * example. The content remains in normal flow; only non-interactive inner
 * art is translated. Nothing is pinned, scroll is not hijacked.
 * https://motion.dev/examples/react-parallax
 */
export function ScrollProgress() {
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll();
  return <m.div aria-hidden data-testid="home-scroll-progress" className="pointer-events-none fixed inset-x-0 top-0 z-[90] origin-left bg-[#f58220] h-[3px]"
    style={{scaleX:reduced?0:scrollYProgress}}/>;
}

export function HeroAtmosphere(){
  const ref=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[0,100]);
  const rotate=useTransform(scrollYProgress,[0,1],[-8,8]);
  return <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    <m.div data-testid="hero-parallax-art" className="absolute -right-32 -top-24 hidden h-[52rem] w-[52rem] rounded-full border border-blue-300/20 bg-[radial-gradient(circle_at_center,#235aaf_0%,transparent_65%)] lg:block"
      style={{y:reduced?0:y,rotate:reduced?0:rotate}}/>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,#173b78_0%,transparent_62%)] opacity-50"/>
    <div className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(#c2dcff_1px,transparent_1px),linear-gradient(90deg,#c2dcff_1px,transparent_1px)] [background-size:72px_72px]"/>
  </div>;
}

/** The SSR content is always readable; JS adds a subtle entrance rather than
 * requiring animation to reveal information. Motion preference restores
 * the static layout, via hook and CSS.
 */
export function Reveal({children,className="",delay=0}: {children:ReactNode;className?:string;delay?:number}){
  const reduced=useReducedMotion();
  return <m.div data-motion-reveal className={className}
    initial={reduced?false:{opacity:.82,y:24}}
    whileInView={{opacity:1,y:0}}
    viewport={{once:true,amount:.2}}
    transition={{duration:reduced?0:.55,delay:reduced?0:delay,ease:[.22,1,.36,1]}}>
    {children}
  </m.div>;
}

export function ParallaxMedia({children}: {children:ReactNode}){
  const target=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target,offset:["start end","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[30,-30]);
  return <div ref={target} className="story-parallax-frame relative overflow-hidden rounded-lg border border-border bg-bg-alt">
    <m.div data-testid="story-parallax-layer" className="story-parallax-layer" style={{y:reduced?0:y}}>
      {children}
    </m.div>
  </div>;
}
