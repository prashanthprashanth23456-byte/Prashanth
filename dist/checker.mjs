export const states = {
 AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh',
 AS:'Assam', BR:'Bihar', CH:'Chandigarh', CT:'Chhattisgarh', CG:'Chhattisgarh',
 DD:'Daman and Diu', DN:'Dadra and Nagar Haveli', DH:'Dadra and Nagar Haveli and Daman and Diu',
 DL:'Delhi', GA:'Goa', GJ:'Gujarat', HR:'Haryana', HP:'Himachal Pradesh',
 JK:'Jammu and Kashmir', JH:'Jharkhand', KA:'Karnataka', KL:'Kerala', LA:'Ladakh',
 LD:'Lakshadweep', MP:'Madhya Pradesh', MH:'Maharashtra', MN:'Manipur',
 ML:'Meghalaya', MZ:'Mizoram', NL:'Nagaland', OR:'Odisha', OD:'Odisha',
 PY:'Puducherry', PB:'Punjab', RJ:'Rajasthan', SK:'Sikkim', TN:'Tamil Nadu',
 TG:'Telangana', TS:'Telangana', TR:'Tripura', UP:'Uttar Pradesh',
 UR:'Uttarakhand', UT:'Uttarakhand', UK:'Uttarakhand', UL:'Uttarakhand', WB:'West Bengal'
}
export const types = {
 PLC:'Public limited', PTC:'Private limited', OPC:'One person company',
 GOI:'Central government company', SGC:'State government company',
 NPL:'Not-for-profit company', FTC:'Foreign subsidiary (private)',
 FLC:'Financial lease company (public)', GAP:'General association (public)',
 GAT:'General association (private)', ULL:'Unlimited liability (public)',
 ULT:'Unlimited liability (private)'
}
export function check(input, line=1, now=new Date().getFullYear()) {
 const id=input.trim().replace(/[a-z]/g,c=>c.toUpperCase())
 const errors=[]
 const result={line,id,entity:'Unknown',errors}
 const length=Array.from(id).length
 if (/\s/.test(id)) errors.push('Remove internal spaces or put each ID on a separate line.')
 if (length<=12 && (/^[A-Z]{3}/.test(id)||id.includes('-')||length===8||/^[A-Z]{1,2}\d{4}$/.test(id))) {
   result.entity='LLP'
   if(length!==8) errors.push('LLPIN needs 8 characters including the hyphen. Found '+length+'.')
   if(!/^[A-Z]{3}/.test(id)) errors.push('Use three letters A–Z at positions 1–3.')
   if(id[3]!=='-') errors.push('Place a hyphen at position 4, as in AAA-1234.')
   const suffix=id.includes("-")?id.slice(id.indexOf("-")+1):id.slice(-4)
   if(!/^[0-9]{4}$/.test(suffix))
     errors.push('End with four digits at positions 5–8.')
   if(!errors.length) Object.assign(result,{type:'Limited liability partnership',listing:'N/A',state:'Not encoded',year:'Not encoded'})
   return result
 }
 if (length!==21 && !/^[LU]\d/.test(id) && length<15) {
   errors.push('Expected a 21-character CIN or an LLPIN like AAA-1234. Found '+length+' characters.')
   return result
 }
 result.entity='Company'
 if(length!==21) errors.push('CIN needs 21 characters. Found '+length+'.')
 const industry=id.slice(1,6), state=id.slice(6,8),year=id.slice(8,12),type=id.slice(12,15),registration=id.slice(15)
 if(!/^[LU]/.test(id)) errors.push('Position 1 must be L (listed) or U (unlisted).')
 if(id.length>=6&&!/^\d{5}$/.test(industry)) errors.push('Industry code at positions 2–6 must be five digits.')
 if(id.length>=8&&!Object.hasOwn(states,state)) errors.push('Unknown state code “'+state+'” at positions 7–8.')
 if(id.length>=12&&(!/^\d{4}$/.test(year)||+year<1850||+year>now)) errors.push('Use a four-digit year from 1850 to '+now+' at positions 9–12.')
 if(id.length>=15&&!Object.hasOwn(types,type)) errors.push('Unknown company type “'+type+'” at positions 13–15.')
 if(id.length>=15&&!/^\d{6}$/.test(registration)) errors.push('Registration number must end the CIN with exactly six digits (16–21).')
 if(!errors.length) Object.assign(result,{listing:id[0]==='L'?'Listed':'Unlisted',industry,state:states[state],year,type:types[type],registration})
 return result
}
export function batch(text){
 return text.split(/\r\n?|\n/).flatMap((s,i)=>s.trim()?[check(s,i+1)]:[])
}
export function csv(rows){
 const quote=value=>'"'+String(value??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"'
 return ['Line,Identifier,Format,Entity,Listing,State,Year,Type,Industry,Registration,Errors',
 ...rows.map(r=>[r.line,r.id,r.errors.length?'Invalid':'Valid',r.entity,r.listing,r.state,r.year,r.type,r.industry,r.registration,r.errors.join(' ')].map(quote).join(','))].join('\r\n')
}
