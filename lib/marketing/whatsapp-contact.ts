// Business line only. No fallback to a staff member or a tenant verification phone.
export function whatsappContactUrl(phone:string|undefined,locale:"fr"|"en",purpose:"general"|"demo"="general"): string|undefined {
 const normalized=phone?.trim().replace(/^\+/,"").replace(/[\s()-]/g,"");
 if(!normalized || !/^[1-9]\d{7,14}$/.test(normalized))return undefined;
 const text=purpose==="demo"?(locale==="fr"?"Bonjour, je souhaite convenir d’un créneau de diagnostic gratuit KLASSCI pour mon établissement.":"Hello, I would like to arrange a free KLASSCI consultation for my institution."):(locale==="fr"?"Bonjour, je souhaite en savoir plus sur KLASSCI pour mon établissement.":"Hello, I would like to learn more about KLASSCI for my institution.");
 return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}
