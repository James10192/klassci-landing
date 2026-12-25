"use client";

import {useEffect, useRef, type MouseEvent, type ReactNode} from "react";
import {usePathname} from "next/navigation";

/**
 * The first client transition must not race the initial document's metadata
 * hydration. While the document is becoming interactive, preserve the visitor's
 * first internal navigation intent and replay it once the initial page has
 * completed. Normal, subsequent navigation stays native to Next Link.
 *
 * Do not intercept external links, downloads, modified clicks, or anchor links.
 */
export function InitialNavigationBoundary({children}:{children:ReactNode}){
  const ready=useRef(false);
  const pending=useRef<HTMLAnchorElement|null>(null);
  const pathname=usePathname();

  useEffect(()=>{
    let firstFrame=0,secondFrame=0,settleTimer=0;
    const began=performance.now();
    const settle=()=>{
      if(ready.current)return;
      // React may still be attaching the initial head even after the load event.
      // Only defer the initial click during this short readiness window.
      const remaining=650-(performance.now()-began);
      if(remaining>0){window.clearTimeout(settleTimer);settleTimer=window.setTimeout(settle,remaining);return;}
      cancelAnimationFrame(firstFrame);cancelAnimationFrame(secondFrame);
      firstFrame=requestAnimationFrame(()=>{
        secondFrame=requestAnimationFrame(()=>{
          ready.current=true;
          const link=pending.current;pending.current=null;
          if(link?.isConnected)link.click();
        });
      });
    };
    // Bound the delay when a nonessential image or third-party resource is slow.
    const timeout=window.setTimeout(settle,900);
    if(document.readyState==="complete")settle();
    else window.addEventListener("load",settle,{once:true});
    return ()=>{
      window.clearTimeout(timeout);window.clearTimeout(settleTimer);window.removeEventListener("load",settle);
      cancelAnimationFrame(firstFrame);cancelAnimationFrame(secondFrame);
      pending.current=null;
    };
  },[]);

  const capture=(event:MouseEvent<HTMLDivElement>)=>{
    if(ready.current||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    const target=event.target;
    if(!(target instanceof Element))return;
    const link=target.closest<HTMLAnchorElement>("a[href]");
    if(!link||link.hasAttribute("download")||(link.target&&link.target!=="_self"))return;
    const destination=new URL(link.href,window.location.href);
    if(destination.origin!==window.location.origin||destination.pathname===pathname||!/^\/(fr|en)(?:\/|$)/.test(destination.pathname))return;
    event.preventDefault();event.stopPropagation();
    pending.current=link;
  };
  return <div className="contents" onClickCapture={capture}>{children}</div>;
}
