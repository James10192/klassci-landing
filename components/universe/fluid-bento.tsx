"use client";

import { LayoutGroup, LazyMotion, MotionConfig, domMax, m, useReducedMotion } from "framer-motion";
import { useId, useState, type ReactNode } from "react";

/**
 * Fluid Expanding Grid pattern by useLayouts, adapted for four fixed-order
 * semantic controls rather than its reordering gallery:
 * https://uselayouts.com/docs/components/fluid-expanding-grid
 * Motion's layout engine projects the new grid geometry via transforms. No
 * per-frame grid-template transition, no custom animation loop.
 */
export function FluidBento({items, children, label, variant, testId, defaultActive=null}: {
  items: readonly string[];
  children: (key: string, index: number, expanded: boolean) => ReactNode;
  defaultActive?: number|null;
  label: string;
  variant: "scenes" | "editions";
  testId: string;
}) {
  const group = useId();
  const reduced = useReducedMotion();
  const [hovered,setHovered] = useState<number|null>(null);
  const [focused,setFocused] = useState<number|null>(null);
  const expanded = hovered ?? focused ?? defaultActive;
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user"><LayoutGroup id={group}>
        <m.div
          role={variant==="editions"?"navigation":"group"}
          aria-label={label}
          data-testid={testId}
          data-active={expanded===null?"none":String(expanded)}
          className={`fluid-bento fluid-bento--${variant} grid min-w-0 gap-3`}
          onPointerLeave={()=>setHovered(null)}
          onPointerCancel={()=>setHovered(null)}
          onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setFocused(null)}}
        >
          {items.map((key,i)=>(
            <m.div key={key} layout={!reduced} layoutDependency={expanded}
              data-testid={`${testId}-cell-${key}`}
              onPointerEnter={event=>{if(event.pointerType==="mouse")setHovered(i)}}
              onFocusCapture={()=>setFocused(i)}
              transition={{layout: reduced?{duration:0}:{type:"spring",stiffness:210,damping:27,mass:.8}}}
              className="relative min-w-0 min-h-0"
              style={{borderRadius:16,zIndex:expanded===i?1:0}}
            >
              {children(key,i,expanded===i)}
            </m.div>
          ))}
        </m.div>
      </LayoutGroup></MotionConfig>
    </LazyMotion>
  );
}
