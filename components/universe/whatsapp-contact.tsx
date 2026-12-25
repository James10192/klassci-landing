type Locale="fr"|"en";
export function WhatsAppContact({href,locale}:{href?:string;locale:Locale}){
 if(!href)return null;
 const label=locale==="fr"?"Écrire à KLASSCI sur WhatsApp":"Message KLASSCI on WhatsApp";
 return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} data-testid="home-whatsapp" className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-[#147b3f] text-white shadow-lg transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0453cb] motion-reduce:transform-none">
 <svg width="27" height="27" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.6.2-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.3A7 7 0 0 1 9.5 11c-.1-.3 0-.4.1-.5l.4-.5.2-.4c.1-.2 0-.4 0-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.2-.8.8-.8 2s.9 2.3 1 2.5c.1.2 1.7 2.7 4.2 3.8.6.3 1 .4 1.4.5.6.2 1.1.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.3-.1Z"/></svg>
 </a>
}
