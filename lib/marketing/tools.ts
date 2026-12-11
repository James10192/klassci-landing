// Integer XOF amounts, percentages expressed as whole percentages, minutes and weeks.
// No data persistence; no assumed performance uplift.
export const toolKeys = ["recettes","charge-administrative"] as const;
export type ToolKey = typeof toolKeys[number];
export const toolPath = (key:ToolKey)=>"/outils/"+key;
export function validInteger(n:number,min:number,max:number){return Number.isSafeInteger(n)&&n>=min&&n<=max;}
export function revenue(students:number,fee:number,current:number,target:number){
 if(!validInteger(students,1,1000000)||!validInteger(fee,0,100000000)||!validInteger(current,0,100)||!validInteger(target,0,100))return null;
 const billed=students*fee, collected=Math.round(billed*current/100), projected=Math.round(billed*target/100);
 return {billed,collected,outstanding:billed-collected,projected,delta:projected-collected};
}
export function workload(people:number,minutes:number,days:number,weeks:number,reduction:number){
 if(!validInteger(people,1,10000)||!validInteger(minutes,0,1440)||!validInteger(days,1,7)||!validInteger(weeks,1,52)||!validInteger(reduction,0,100))return null;
 const annualMinutes=people*minutes*days*weeks, savedMinutes=Math.round(annualMinutes*reduction/100);
 return {annualMinutes,savedMinutes,remainingMinutes:annualMinutes-savedMinutes};
}
