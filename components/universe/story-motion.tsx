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
  const y=useTransform(scrollYProgress,[0,1],[0,210]);
  const x=useTransform(scrollYProgress,[0,1],[0,-110]);
  const rotate=useTransform(scrollYProgress,[0,1],[-8,8]);
  return <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    <m.div data-testid="hero-parallax-art" className="absolute -right-32 -top-24 hidden h-[52rem] w-[52rem] rounded-full border border-blue-300/20 bg-[radial-gradient(circle_at_center,#235aaf_0%,transparent_65%)] lg:block"
      style={{x:reduced?0:x,y:reduced?0:y,rotate:reduced?0:rotate}}/>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,#173b78_0%,transparent_62%)] opacity-50"/>
    <m.div aria-hidden className="absolute -bottom-44 -left-24 hidden h-[24rem] w-[24rem] rounded-full border border-[#f58220]/35 bg-[#f58220]/5 lg:block"
      style={{x:reduced?0:x,y:reduced?0:y}}/>

  </div>;
}

/** The SSR content is always readable; JS adds a subtle entrance rather than
 * requiring animation to reveal information. Motion preference restores
 * the static layout, via hook and CSS.
 */
export function Reveal({children,className="",delay=0,direction="up"}: {children:ReactNode;className?:string;delay?:number;direction?:"up"|"left"|"right"}){
  const reduced=useReducedMotion();
  return <m.div data-motion-reveal className={className}
    initial={reduced?false:{y:56,x:direction==="left"?-44:direction==="right"?44:0}}
    whileInView={{y:0,x:0}}
    viewport={{once:true,amount:.2}}
    transition={{duration:reduced?0:.82,delay:reduced?0:delay,ease:[.22,1,.36,1]}}>
    {children}
  </m.div>;
}

export function ParallaxMedia({children}: {children:ReactNode}){
  const target=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target,offset:["start end","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[24,-24]);
  return <div ref={target} className="story-parallax-frame relative overflow-hidden rounded-lg border border-border bg-bg-alt">
    <m.div data-testid="story-parallax-layer" className="story-parallax-layer" style={{y:reduced?0:y}}>
      {children}
    </m.div>
  </div>;
}

/** Image-only parallax: deliberately visible, without moving the labels or
 * obscuring content. No scroll hijacking. The image has overscan so it
 * never reveals empty edges. */
export function SceneParallax({children}: {children:ReactNode}){
  const target=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target,offset:["start end","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[62,-62]);
  return <div ref={target} className="absolute inset-0 overflow-hidden">
    <m.div data-testid="scene-parallax-layer" className="scene-parallax-layer absolute inset-[-12%_0]" style={{y:reduced?0:y}}>
      {children}
    </m.div>
  </div>;
}

/** The orange line tracks entry into the next scene; content remains fully
 * readable with JS unavailable or reduced motion enabled. */
export function ChapterProgress({children,className=""}: {children:ReactNode;className?:string}){
  const target=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target,offset:["start end","start .35"]});
  const scaleX=useTransform(scrollYProgress,[0,1],[0,1]);
  return <div ref={target} className={className}>
    <div aria-hidden className="mb-7 h-1 w-28 overflow-hidden rounded-full bg-border">
      <m.div data-testid="story-chapter-progress" className="story-chapter-progress h-full w-full origin-left rounded-full bg-[#f58220]" style={{scaleX:reduced?1:scaleX}}/>
    </div>
    {children}
  </div>;
}

export function HeroFeatureMotion({children}: {children:ReactNode}){
  const target=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target,offset:["start start","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[0,100]);
  const rotate=useTransform(scrollYProgress,[0,1],[0,6]);
  const scale=useTransform(scrollYProgress,[0,1],[1,1.1]);
  return <div ref={target} className="absolute inset-0 overflow-hidden rounded-[2rem]"><m.div data-testid="hero-feature-parallax" className="hero-feature-parallax absolute inset-0" style={{y:reduced?0:y,rotate:reduced?0:rotate,scale:reduced?1:scale}}>{children}</m.div></div>;
}
