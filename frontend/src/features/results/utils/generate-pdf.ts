import { jsPDF } from "jspdf"
import { getSeverityContent, getSeverityNumber } from "../result-data"
import type { AssessmentFormData } from "@/features/assessment/assessment-wizard"

interface PDFReportData {
  severity: string
  overallAssessment: string | null
  immediateConcerns: string[] | null
  recommendedActions: string[] | null
  possibleRisks: string[] | null
  informationNeeded: string[] | null
  assessmentData: AssessmentFormData | null
  assessmentId: string
  timestamp: string
}

// ── Page & layout constants ──
const PW = 210, PH = 297, ML = 20, MR = 20, MT = 28, MB = 24, CW = PW - ML - MR
const FT = "helvetica"
const PAD = 12, GAP = 6
const LS = 5.4

// Card internal layout (all values relative to card top)
const P_TITLE = 10
const P_BODY = 19
const L_TITLE = 9
const L_BODY = 16
const BOT_PAD = 7
const MIN_H = 38

const SV_BG: Record<string,[number,number,number]> = {
  NORMAL:[237,248,242],LOW:[232,245,237],MEDIUM:[250,248,235],
  HIGH:[252,240,228],CRITICAL:[252,232,232],
}
const SV_BDR: Record<string,[number,number,number]> = {
  NORMAL:[208,228,216],LOW:[198,225,208],MEDIUM:[232,224,190],
  HIGH:[232,208,182],CRITICAL:[232,195,195],
}
const SV_TXT: Record<string,[number,number,number]> = {
  NORMAL:[35,90,50],LOW:[40,85,55],MEDIUM:[110,95,35],
  HIGH:[140,72,32],CRITICAL:[145,48,48],
}
const SV_CIR: Record<string,[number,number,number]> = {
  NORMAL:[50,130,75],LOW:[60,120,75],MEDIUM:[145,128,55],
  HIGH:[175,100,55],CRITICAL:[180,68,68],
}

const C_RED_BG:[number,number,number]=[253,242,242];const C_RED_BDR:[number,number,number]=[243,205,205]
const C_BLU_BG:[number,number,number]=[240,246,253];const C_BLU_BDR:[number,number,number]=[205,220,238]
const C_ORG_BG:[number,number,number]=[252,246,238];const C_ORG_BDR:[number,number,number]=[238,218,192]
const C_GRY_BG:[number,number,number]=[248,248,250];const C_GRY_BDR:[number,number,number]=[222,222,230]
const C_WHT_BG:[number,number,number]=[250,250,252];const C_WHT_BDR:[number,number,number]=[222,224,232]
const C_DTL_BG:[number,number,number]=[248,249,251];const C_DTL_BDR:[number,number,number]=[220,222,230]

// ── Font helpers ──
function fl(d:jsPDF,v:number){d.setFontSize(v);d.setFont(FT,"bold");d.setTextColor(30,30,40)}
function nf(d:jsPDF,v:number){d.setFontSize(v);d.setFont(FT,"normal");d.setTextColor(75,75,85)}
function ct(d:jsPDF,c:[number,number,number]){d.setFontSize(10);d.setFont(FT,"bold");d.setTextColor(c[0],c[1],c[2])}
function cb(d:jsPDF){d.setFontSize(8.5);d.setFont(FT,"normal");d.setTextColor(75,75,85)}
function vl(d:jsPDF){d.setFontSize(8.5);d.setFont(FT,"normal");d.setTextColor(50,50,60)}
function lb(d:jsPDF){d.setFontSize(8.5);d.setFont(FT,"bold");d.setTextColor(72,72,82)}
function meta(d:jsPDF){d.setFontSize(7);d.setFont(FT,"normal");d.setTextColor(145,145,155)}
function sub(d:jsPDF){d.setFontSize(10);d.setFont(FT,"normal");d.setTextColor(108,108,118)}
function s2(d:jsPDF){d.setFontSize(10.5);d.setFont(FT,"bold");d.setTextColor(50,50,60)}

// ── Page management ──
function needPage(d:jsPDF,y:number,need:number):number{
  if(y+need>PH-MB){d.addPage();fl(d,22);d.text("PulseGuard AI",PW/2,MT-6,{align:"center"})
    sub(d);d.text("Emergency Assessment Report",PW/2,MT+2,{align:"center"});return MT}
  return y
}

function fitCard(d:jsPDF,y:number,h:number):number{
  if(y+h>PH-MB){d.addPage();fl(d,22);d.text("PulseGuard AI",PW/2,MT-6,{align:"center"})
    sub(d);d.text("Emergency Assessment Report",PW/2,MT+2,{align:"center"});return MT}
  return y
}

function savePageNums(d:jsPDF){
  const t=d.getNumberOfPages()
  for(let i=1;i<=t;i++){d.setPage(i);d.setFont(FT,"normal");d.setFontSize(7)
    d.setTextColor(145,145,155);d.text("Page "+i+" of "+t,PW-MR,PH-12,{align:"right"})}
}

function drawCard(d:jsPDF,y:number,h:number,bg:[number,number,number],bdr:[number,number,number]){
  d.setFillColor(bg[0],bg[1],bg[2]);d.setDrawColor(bdr[0],bdr[1],bdr[2]);d.setLineWidth(0.4)
  d.roundedRect(ML,y,CW,h,4,4,"FD")
}

// ── Unified text measurement pipeline ──
// Handles word wrapping, long word character-breaking, and width enforcement

function breakLongLine(d:jsPDF,line:string,maxWidth:number):string[]{
  const r:string[]=[];let cur=""
  for(const ch of line){
    const test=cur+ch
    if(d.getTextWidth(test)>maxWidth&&cur.length>0){r.push(cur);cur=ch}else{cur=test}}
  if(cur)r.push(cur)
  return r
}

function measureLines(d:jsPDF,text:string,width:number):string[]{
  const lines=d.splitTextToSize(text,width)
  const out:string[]=[]
  for(const l of lines){
    if(d.getTextWidth(l)>width){out.push(...breakLongLine(d,l,width))}else{out.push(l)}}
  return out
}

function renderCardBody(d:jsPDF,lines:string[],x:number,startY:number):number{
  let iy=startY
  for(const l of lines){d.text(l,x,iy);iy+=LS}
  return iy
}

// ── Shared paragraph card ──
// Used by: Overall Assessment and any future single-text-block section
// Measures text → wraps → calculates height → checks page fit → draws card → renders text
// Supports automatic multi-page splitting when content exceeds one page

function renderParagraphCard(
  d:jsPDF,title:string,text:string|null|undefined,y:number,
  bg:[number,number,number]=C_DTL_BG,
  bdr:[number,number,number]=C_DTL_BDR,
  tc:[number,number,number]=[50,50,60],
):number{
  if(!text)return y
  const w=CW-PAD*2;cb(d);const lines=measureLines(d,text,w)
  if(!lines.length)return y
  const pageAvail=PH-MT-MB
  const maxPerPage=Math.floor((pageAvail-(P_BODY+BOT_PAD))/LS)
  let idx=0;let cy=y;let first=true
  while(idx<lines.length){
    const n=Math.min(lines.length-idx,maxPerPage)
    const chunk=lines.slice(idx,idx+n)
    const h=Math.max(n*LS+P_BODY+BOT_PAD,MIN_H)
    if(first){cy=fitCard(d,cy,h)}else{d.addPage()
      fl(d,22);d.text("PulseGuard AI",PW/2,MT-6,{align:"center"})
      sub(d);d.text("Emergency Assessment Report",PW/2,MT+2,{align:"center"});cy=MT}
    drawCard(d,cy,h,bg,bdr)
    if(first){
      ct(d,tc);d.text(title,ML+PAD,cy+P_TITLE)
      d.setDrawColor(226,227,234);d.setLineWidth(0.3)
      d.line(ML+PAD,cy+P_TITLE+3,ML+CW-PAD,cy+P_TITLE+3)
    }else{
      meta(d);d.setTextColor(78,78,88)
      d.text(title+" (continued)",ML+PAD,cy+P_TITLE)}
    cb(d);d.setTextColor(78,78,88)
    renderCardBody(d,chunk,ML+PAD,cy+P_BODY)
    cy=cy+h+GAP;idx+=n;first=false
  }
  return cy
}

// ── Summary card (delegates to shared pipeline) ──
function summaryCard(d:jsPDF,text:string|null|undefined,y:number):number{
  return renderParagraphCard(d,"Overall Assessment",text,y)
}

// ── Color-coded bullet list card with multi-page split ──
function addBulletCard(d:jsPDF,title:string,items:string[],y:number,bg:[number,number,number],bdr:[number,number,number],tc:[number,number,number]):number{
  cb(d);const w=CW-PAD*2-4
  const prep:{lines:string[]}[]=items.map(i=>({lines:measureLines(d,"\u2022 "+i,w)}))
  const pageAvail=PH-MT-MB
  const maxBodyPerPage=Math.floor((pageAvail-(L_BODY+BOT_PAD))/LS)
  let idx=0;let cy=y;let first=true
  while(idx<prep.length){
    let cl=0;let cc=0
    for(let j=idx;j<prep.length;j++){
      if(cl+prep[j].lines.length>maxBodyPerPage&&cc>0)break
      cl+=prep[j].lines.length;cc++
    }
    if(!cc){cc=1;cl=prep[idx].lines.length}
    const h=Math.max(cl*LS+L_BODY+BOT_PAD,MIN_H)
    if(first){cy=fitCard(d,cy,h)}else{d.addPage()
      fl(d,22);d.text("PulseGuard AI",PW/2,MT-6,{align:"center"})
      sub(d);d.text("Emergency Assessment Report",PW/2,MT+2,{align:"center"});cy=MT}
    drawCard(d,cy,h,bg,bdr)
    if(first){ct(d,tc);d.text(title,ML+PAD,cy+L_TITLE);cb(d)}
    else{meta(d);d.text(title+" (continued)",ML+PAD,cy+L_TITLE);cb(d)}
    let iy=cy+L_BODY
    for(let j=idx;j<idx+cc;j++){iy=renderCardBody(d,prep[j].lines,ML+PAD+3,iy)}
    cy=cy+h+GAP;idx+=cc;first=false
  }
  return cy
}

// ── Numbered list card with multi-page split ──
function addNumberedCard(d:jsPDF,title:string,items:string[],y:number):number{
  cb(d);const w=CW-PAD*2-4
  const prep:{lines:string[]}[]=items.map((item,i)=>({lines:measureLines(d,(i+1)+". "+item,w)}))
  const pageAvail=PH-MT-MB
  const maxBodyPerPage=Math.floor((pageAvail-(L_BODY+BOT_PAD))/LS)
  let idx=0;let cy=y;let first=true
  while(idx<prep.length){
    let cl=0;let cc=0
    for(let j=idx;j<prep.length;j++){
      if(cl+prep[j].lines.length>maxBodyPerPage&&cc>0)break
      cl+=prep[j].lines.length;cc++
    }
    if(!cc){cc=1;cl=prep[idx].lines.length}
    const h=Math.max(cl*LS+L_BODY+BOT_PAD,MIN_H)
    if(first){cy=fitCard(d,cy,h)}else{d.addPage()
      fl(d,22);d.text("PulseGuard AI",PW/2,MT-6,{align:"center"})
      sub(d);d.text("Emergency Assessment Report",PW/2,MT+2,{align:"center"});cy=MT}
    drawCard(d,cy,h,C_BLU_BG,C_BLU_BDR)
    if(first){ct(d,[42,80,138]);d.text(title,ML+PAD,cy+L_TITLE);cb(d)}
    else{meta(d);d.text(title+" (continued)",ML+PAD,cy+L_TITLE);cb(d)}
    let iy=cy+L_BODY
    for(let j=idx;j<idx+cc;j++){iy=renderCardBody(d,prep[j].lines,ML+PAD+3,iy)}
    cy=cy+h+GAP;idx+=cc;first=false
  }
  return cy
}

// ── Detail card (label-value rows) ──
function addDetailCard(d:jsPDF,title:string,rows:{l:string;v:string}[],y:number):number{
  const LG=3
  let bodyLines=0
  const prep:{lines:string[];valX:number}[]=[]
  lb(d)
  for(const r of rows){
    const lw=d.getTextWidth(r.l);const rem=CW-PAD*2-lw-LG
    const ww=rem>12?rem:CW-PAD*2-LG
    const lines=measureLines(d,r.v,ww)
    prep.push({lines,valX:ML+PAD+lw+LG})
    bodyLines+=lines.length<=1?1:lines.length+1
  }
  const h=Math.max(bodyLines*LS+L_BODY+BOT_PAD,38);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text(title,ML+PAD,y2+L_TITLE);let iy=y2+L_BODY
  for(let i=0;i<rows.length;i++){
    const r=rows[i];const p=prep[i];const lw=d.getTextWidth(r.l)
    lb(d);d.text(r.l,ML+PAD,iy)
    if(p.lines.length<=1){vl(d);d.text(p.lines[0]||r.v,ML+PAD+lw+LG,iy);iy+=LS}
    else{iy+=LS;for(const l of p.lines){vl(d);d.text(l,p.valX,iy);iy+=LS}}
  }
  return y2+h+GAP
}

// ── Detail bullet card ──
function addDetailBulletCard(d:jsPDF,title:string,items:string[],fb:string,y:number):number{
  cb(d);const w=CW-PAD*2-4;let bodyLines=0
  if(items.length>0){for(const i of items){bodyLines+=measureLines(d,"\u2022 "+i,w).length}}
  const h=Math.max(bodyLines*LS+L_BODY+BOT_PAD,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text(title,ML+PAD,y2+L_TITLE);let iy=y2+L_BODY
  if(items.length===0){cb(d);d.text(fb,ML+PAD+3,iy)}
  else{for(const i of items){iy=renderCardBody(d,measureLines(d,"\u2022 "+i,w),ML+PAD+3,iy)}}
  return y2+h+GAP
}

// ── Vitals card (two-column) ──
function addVitalsCard(d:jsPDF,v:AssessmentFormData["vitals"],y:number):number{
  const LG=2
  const vr:{l:string;v:string;ok:boolean}[]=[
    {l:"Heart Rate:",v:v?.heart_rate!=null?v.heart_rate+" bpm":"",ok:v?.heart_rate!=null},
    {l:"Systolic BP:",v:v?.systolic_bp!=null?v.systolic_bp+" mmHg":"",ok:v?.systolic_bp!=null},
    {l:"Diastolic BP:",v:v?.diastolic_bp!=null?v.diastolic_bp+" mmHg":"",ok:v?.diastolic_bp!=null},
    {l:"SpO2:",v:v?.oxygen_saturation!=null?v.oxygen_saturation+"%":"",ok:v?.oxygen_saturation!=null},
    {l:"Temperature:",v:v?.temperature!=null?v.temperature+"\u00B0C":"",ok:v?.temperature!=null},
  ]
  const any=vr.some(r=>r.ok)
  const cw=(CW-PAD*2-6)/2
  const lc=vr.filter((_,i)=>i%2===0&&_.ok)
  const rc=vr.filter((_,i)=>i%2===1&&_.ok)
  const bodyH=any?Math.max(lc.length,rc.length)*LS+6:8
  const h=Math.max(bodyH+L_BODY+BOT_PAD,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text("Vital Signs",ML+PAD,y2+L_TITLE);let iy=y2+L_BODY
  if(!any){cb(d);d.text("None reported",ML+PAD+3,iy)}
  else{
    lb(d)
    for(let i=0;i<vr.length;i+=2){const l=vr[i],r=vr[i+1]
      if(l.ok){lb(d);d.text(l.l,ML+PAD,iy);vl(d);d.text(l.v,ML+PAD+d.getTextWidth(l.l)+LG,iy)}
      if(r&&r.ok){const rx=ML+PAD+cw+6;lb(d);d.text(r.l,rx,iy);vl(d);d.text(r.v,rx+d.getTextWidth(r.l)+LG,iy)}
      iy+=LS}}
  return y2+h+GAP
}

// ── Severity Hero ──
function sevHero(d:jsPDF,data:PDFReportData,y:number):number{
  const sv=getSeverityContent(data.severity);const nu=getSeverityNumber(data.severity)
  const bg=SV_BG[data.severity]||SV_BG.NORMAL;const bdr=SV_BDR[data.severity]||SV_BDR.NORMAL
  const tc=SV_TXT[data.severity]||SV_TXT.NORMAL;const cc=SV_CIR[data.severity]||SV_CIR.NORMAL
  const P=16
  nf(d,8.5);const dl=measureLines(d,sv.description,CW-P*2)
  const descH=dl.length*4+6;const h=Math.max(48,34+descH)
  drawCard(d,y,h,bg,bdr)
  const cx=ML+P+18,cy=y+22
  d.setFillColor(cc[0],cc[1],cc[2]);d.circle(cx,cy,15,"F")
  fl(d,13);d.setTextColor(255,255,255);d.text(String(nu),cx,cy+1,{align:"center"})
  const tx=cx+24
  d.setTextColor(tc[0],tc[1],tc[2]);fl(d,15);d.text(sv.label.toUpperCase(),tx,cy-5)
  nf(d,8);d.text(nu+"/4",tx,cy+5)
  nf(d,8.5);d.setTextColor(90,90,100)
  let dy=y+h-descH+4
  for(const l of dl){d.text(l,ML+P,dy);dy+=4}
  return y+h+7
}

// ── Timeline ──
function timeline(d:jsPDF,steps:string[],y:number):number{
  const P=12;const TL_LS=5.2
  cb(d);const w=CW-P-24;let totalH=6
  const prepLines:string[][]=[]
  for(const s of steps){const ls=measureLines(d,s,w);prepLines.push(ls);totalH+=ls.length*TL_LS+1.5}
  const h=Math.max(totalH+20,40);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_WHT_BG,C_WHT_BDR)
  ct(d,[60,60,72]);d.text("Emergency Timeline",ML+P,y2+9)
  const lx=ML+P+7
  d.setDrawColor(182,188,198);d.setLineWidth(0.5);d.line(lx,y2+17,lx,y2+h-8);let iy=y2+17
  for(let i=0;i<steps.length;i++){
    const last=i===steps.length-1;const dc=last?[60,130,200]:[162,172,188]
    d.setFillColor(dc[0],dc[1],dc[2]);d.circle(lx,iy+1,last?2.5:2,"F")
    cb(d);const lines=prepLines[i]
    for(const l of lines){d.text(l,ML+P+16,iy);iy+=TL_LS}
    iy+=last?0:2.5}
  return y2+h+GAP
}

// ── Symptoms card ──
function symptomsCard(d:jsPDF,ad:AssessmentFormData,y:number):number{
  const P=12;cb(d);const w=CW-P*2-4
  const sym:Record<string,string>={chest_pain:"Chest Pain",breathing_difficulty:"Breathing Difficulty",unconscious:"Unconscious",
    severe_bleeding:"Severe Bleeding",seizure:"Seizure",fever:"Fever",dizziness:"Dizziness",swelling:"Swelling",
    face_drooping:"Face Drooping",arm_weakness:"Arm Weakness",speech_difficulty:"Speech Difficulty",confusion:"Confusion",
    vision_loss:"Vision Loss",loss_of_balance:"Loss of Balance"}
  const active=Object.entries(sym).filter(([k])=>ad.symptoms?.[k as keyof typeof ad.symptoms]).map(([,v])=>v)
  let bodyLines=0
  if(active.length>0){for(const s of active){bodyLines+=measureLines(d,"\u2022 "+s,w).length}}
  if(ad.symptoms?.pain_level!=null){bodyLines+=1.5}
  const h=Math.max(bodyLines*LS+L_BODY+BOT_PAD,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text("Symptoms",ML+P,y2+L_TITLE);let iy=y2+L_BODY
  if(active.length===0){cb(d);d.text("None reported",ML+P+3,iy);iy+=6}
  else{for(const s of active){iy=renderCardBody(d,measureLines(d,"\u2022 "+s,w),ML+P+3,iy)}}
  if(ad.symptoms?.pain_level!=null){iy+=1;lb(d);d.text("Pain Level: ",ML+P+3,iy)
    vl(d);d.text(ad.symptoms.pain_level+"/10",ML+P+3+d.getTextWidth("Pain Level: "),iy)}
  return y2+h+GAP
}

export function generatePDF(data:PDFReportData):void{
  const d=new jsPDF();d.setCharSpace(0);let y=MT
  fl(d,22);d.text("PulseGuard AI",ML,y);y+=9
  sub(d);d.text("Emergency Assessment Report",ML,y);y+=6
  meta(d);d.text("Assessment ID: "+(data.assessmentId||""),ML,y);y+=3.5
  d.text("Assessment Date: "+(data.timestamp||""),ML,y);y+=3.5
  d.text("Report Generated: "+new Date().toLocaleString(),ML,y);y+=6
  y=sevHero(d,data,y);y=summaryCard(d,data.overallAssessment,y)
  if(data.immediateConcerns?.length){y=addBulletCard(d,"Immediate Concerns",data.immediateConcerns,y,C_RED_BG,C_RED_BDR,[155,50,50])}
  if(data.recommendedActions?.length){y=addNumberedCard(d,"Recommended Actions",data.recommendedActions,y)}
  if(data.possibleRisks?.length){y=addBulletCard(d,"Possible Risks",data.possibleRisks,y,C_ORG_BG,C_ORG_BDR,[142,78,35])}
  if(data.informationNeeded?.length){y=addBulletCard(d,"Information Needed",data.informationNeeded,y,C_GRY_BG,C_GRY_BDR,[100,100,112])}
  y=timeline(d,["Assessment Submitted","Rule Engine Evaluation","AI Analysis",
    "Severity Generated","Recommendations Ready","Result Delivered"],y)
  const ad=data.assessmentData
  if(ad){
    y=needPage(d,y,6);s2(d);d.text("Assessment Details",ML,y);y+=1
    d.setDrawColor(182,182,192);d.setLineWidth(0.3);d.line(ML,y,ML+50,y);y+=6
    y=addDetailCard(d,"Incident Details",[
      {l:"Type:",v:ad.incident?.incident_type||"Not specified"},
      {l:"Description:",v:ad.incident?.description||"Not provided"},
      {l:"Time Since:",v:ad.incident?.time_since_incident!=null?ad.incident.time_since_incident+" min":"Unknown"},
      {l:"Location:",v:ad.incident?.location_type||"Not specified"},],y)
    y=addDetailCard(d,"Patient Information",[
      {l:"Age:",v:ad.patient?.age!=null?String(ad.patient.age):"Not provided"},
      {l:"Gender:",v:ad.patient?.gender||"Not specified"},
      {l:"Conditions:",v:ad.patient?.known_conditions?.length?ad.patient.known_conditions.join(", "):"None reported"},
      {l:"Allergies:",v:ad.patient?.allergies?.length?ad.patient.allergies.join(", "):"None reported"},
      {l:"Pregnant:",v:ad.patient?.pregnant===null?"Unknown":ad.patient.pregnant==="yes"?"Yes":"No"},],y)
    y=symptomsCard(d,ad,y);y=addVitalsCard(d,ad.vitals||{},y)
    y=addDetailBulletCard(d,"Environmental Hazards",
      [{l:"Fire",v:ad.environment?.fire_present},{l:"Gas Leak",v:ad.environment?.gas_leak},
       {l:"Electrical Hazard",v:ad.environment?.electrical_hazard},{l:"Water Hazard",v:ad.environment?.water_hazard},
       {l:"Traffic Hazard",v:ad.environment?.traffic_hazard},{l:"Chemical Exposure",v:ad.environment?.chemical_exposure},
       {l:"Unsafe Structure",v:ad.environment?.unsafe_structure}].filter(e=>e.v).map(e=>e.l),"None reported",y)
    y=addDetailBulletCard(d,"Available Resources",
      [{l:"Another Adult Present",v:ad.resources?.another_adult_present},{l:"First Aid Kit",v:ad.resources?.first_aid_kit_available},
       {l:"AED Available",v:ad.resources?.aed_available},{l:"CPR-Trained Person",v:ad.resources?.cpr_trained_person_present},
       {l:"Vehicle Available",v:ad.resources?.vehicle_available},{l:"Phone Available",v:ad.resources?.phone_available}].filter(r=>r.v).map(r=>r.l),"None reported",y)
  }
  y=needPage(d,y,6)
  d.setDrawColor(210,210,216);d.setLineWidth(0.2);d.line(ML,y,PW-MR,y);y+=5
  d.setFont(FT,"italic");d.setFontSize(7);d.setTextColor(152,152,162)
  for(const l of measureLines(d,
    "This report is AI-assisted emergency guidance only and is not a medical diagnosis. Always seek professional medical care.",CW
  )){d.text(l,ML,y);y+=3}
  savePageNums(d)
  d.save("PulseGuard_AI_Report_"+(data.assessmentId||"unknown")+".pdf")
}
