import {acquisitionConfig,submitLead} from "@/lib/acquisition/lead";
export const runtime="nodejs";
export async function POST(request:Request){return submitLead(request,acquisitionConfig());}
