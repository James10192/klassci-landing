"use client";

import type { ReactNode } from "react";

// Declarative markers understood by the single, route-scoped GSAP controller.
// No pre-hydration hiding; reduced motion/no JS keeps the static presentation.
export function Reveal({children,className="",delay=0,direction="up"}:{children:ReactNode;className?:string;delay?:number;direction?:"up"|"left"|"right"}){
 return <div data-motion-reveal data-gsap-reveal data-gsap-delay={delay} data-gsap-direction={direction} className={className}>{children}</div>
}
export function ParallaxMedia({children}:{children:ReactNode}){
 return <div data-gsap-stage className="story-parallax-frame relative overflow-hidden rounded-lg border border-border bg-bg-alt"><div data-testid="story-parallax-layer" data-gsap-scrub="image" className="story-parallax-layer">{children}</div></div>
}
export function SceneParallax({children}:{children:ReactNode}){
 return <div data-gsap-stage className="absolute inset-0 overflow-hidden"><div data-testid="scene-parallax-layer" data-gsap-scrub="image" className="scene-parallax-layer absolute inset-[-12%_0]">{children}</div></div>
}
export function ChapterProgress({children,className=""}:{children:ReactNode;className?:string}){
 return <div className={className}><div aria-hidden className="mb-7 h-1 w-28 overflow-hidden rounded-full bg-border"><div data-testid="story-chapter-progress" data-gsap-line className="story-chapter-progress h-full w-full origin-left rounded-full bg-[#f58220]"/></div>{children}</div>
}
