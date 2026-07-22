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

const PAGE_W = 210
const PAGE_H = 297
const ML = 20
const MR = 20
const MT = 28
const MB = 24
const CW = PAGE_W - ML - MR
const FONT = "helvetica"

const SV_BG: Record<string, [number,number,number]> = {
  NORMAL:[237,248,242],LOW:[232,245,237],MEDIUM:[250,248,235],
  HIGH:[252,240,228],CRITICAL:[252,232,232],
}
const SV_BDR: Record<string, [number,number,number]> = {
  NORMAL:[208,228,216],LOW:[198,225,208],MEDIUM:[232,224,190],
  HIGH:[232,208,182],CRITICAL:[232,195,195],
}
const SV_TXT: Record<string, [number,number,number]> = {
  NORMAL:[35,90,50],LOW:[40,85,55],MEDIUM:[110,95,35],
  HIGH:[140,72,32],CRITICAL:[145,48,48],
}
const SV_CIR: Record<string, [number,number,number]> = {
  NORMAL:[50,130,75],LOW:[60,120,75],MEDIUM:[145,128,55],
  HIGH:[175,100,55],CRITICAL:[180,68,68],
}

const C_RED_BG:[number,number,number]=[253,242,242]; const C_RED_BDR:[number,number,number]=[243,205,205]
const C_BLU_BG:[number,number,number]=[240,246,253]; const C_BLU_BDR:[number,number,number]=[205,220,238]
const C_ORG_BG:[number,number,number]=[252,246,238]; const C_ORG_BDR:[number,number,number]=[238,218,192]
const C_GRY_BG:[number,number,number]=[248,248,250]; const C_GRY_BDR:[number,number,number]=[222,222,230]
const C_WHT_BG:[number,number,number]=[250,250,252]; const C_WHT_BDR:[number,number,number]=[222,224,232]
const C_DTL_BG:[number,number,number]=[248,249,251]; const C_DTL_BDR:[number,number,number]=[220,222,230]

function fl(d:jsPDF,v:number){d.setFontSize(v);d.setFont(FONT,"bold");d.setTextColor(30,30,40)}
function nf(d:jsPDF,v:number){d.setFontSize(v);d.setFont(FONT,"normal");d.setTextColor(75,75,85)}
function sm(d:jsPDF){d.setFontSize(7);d.setFont(FONT,"normal");d.setTextColor(145,145,155)}
function ct(d:jsPDF,c:[number,number,number]){d.setFontSize(10);d.setFont(FONT,"bold");d.setTextColor(c[0],c[1],c[2])}
function cb(d:jsPDF){d.setFontSize(8.5);d.setFont(FONT,"normal");d.setTextColor(75,75,85)}
function vl(d:jsPDF){d.setFontSize(8.5);d.setFont(FONT,"normal");d.setTextColor(50,50,60)}
function lb(d:jsPDF){d.setFontSize(8.5);d.setFont(FONT,"bold");d.setTextColor(72,72,82)}

function meta(d:jsPDF){d.setFontSize(7);d.setFont(FONT,"normal");d.setTextColor(145,145,155)}
function sub(d:jsPDF){d.setFontSize(10);d.setFont(FONT,"normal");d.setTextColor(108,108,118)}

function s2(d:jsPDF){d.setFontSize(10.5);d.setFont(FONT,"bold");d.setTextColor(50,50,60)}

function needPage(d:jsPDF,y:number,need:number):number{
  if(y+need>PAGE_H-MB){
    const n=d.getNumberOfPages()
    d.setPage(n);sm(d)
    d.text("Page "+n+" of --",PAGE_W-MR,PAGE_H-12,{align:"right"})
    d.addPage()
    fl(d,22);d.text("PulseGuard AI",PAGE_W/2,MT-6,{align:"center"})
    sub(d);d.text("Emergency Assessment Report",PAGE_W/2,MT+2,{align:"center"})
    return MT
  }
  return y
}

function fitCard(d:jsPDF,y:number,h:number):number{
  if(y+h>PAGE_H-MB){
    const n=d.getNumberOfPages()
    d.setPage(n);sm(d)
    d.text("Page "+n+" of --",PAGE_W-MR,PAGE_H-12,{align:"right"})
    d.addPage()
    fl(d,22);d.text("PulseGuard AI",PAGE_W/2,MT-6,{align:"center"})
    sub(d);d.text("Emergency Assessment Report",PAGE_W/2,MT+2,{align:"center"})
    return MT
  }
  return y
}

function savePageNums(d:jsPDF){
  const t=d.getNumberOfPages()
  for(let i=1;i<=t;i++){d.setPage(i);d.setFont(FONT,"normal");d.setFontSize(7);d.setTextColor(145,145,155);d.text("Page "+i+" of "+t,PAGE_W-MR,PAGE_H-12,{align:"right"})}
}

function drawCard(d:jsPDF,y:number,h:number,bg:[number,number,number],bdr:[number,number,number]){
  d.setFillColor(bg[0],bg[1],bg[2]);d.setDrawColor(bdr[0],bdr[1],bdr[2]);d.setLineWidth(0.4)
  d.roundedRect(ML,y,CW,h,4,4,"FD")
}

function addDetailCard(d:jsPDF,title:string,rows:{l:string;v:string}[],y:number):number{
  const P=12,RH=5.4
  let cH=6
  for(const r of rows){cH+=Math.max(d.splitTextToSize(r.v,CW-P*2-4).length,1)*RH}
  const h=Math.max(cH+18,36);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text(title,ML+P,y2+9);let iy=y2+16
  for(const r of rows){
    lb(d);d.text(r.l,ML+P,iy);const lw=d.getTextWidth(r.l)
    if(CW-P*2-lw-4>12){vl(d);d.text(r.v,ML+P+lw+3,iy);iy+=RH}
    else{iy+=RH-1;vl(d);const wl=d.splitTextToSize(r.v,CW-P*2-4);for(const l of wl){d.text(l,ML+P+5,iy);iy+=RH-0.5};iy+=1}
  }
  return y2+h+5
}

function addDetailBulletCard(d:jsPDF,title:string,items:string[],fb:string,y:number):number{
  const P=12
  let cH=6
  if(items.length===0){cH=8}else{for(const i of items){cH+=d.splitTextToSize("\u2022 "+i,CW-P*2-4).length*5.4}}
  const h=Math.max(cH+18,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text(title,ML+P,y2+9);let iy=y2+16
  if(items.length===0){cb(d);d.text(fb,ML+P+3,iy)}
  else{for(const i of items){for(const l of d.splitTextToSize("\u2022 "+i,CW-P*2-4)){cb(d);d.text(l,ML+P+3,iy);iy+=5.4}}}
  return y2+h+5
}

function addVitalsCard(d:jsPDF,v:AssessmentFormData["vitals"],y:number):number{
  const P=12,RH=5.4
  const vr:{l:string;v:string;ok:boolean}[]=[
    {l:"Heart Rate:",v:v?.heart_rate!=null?v.heart_rate+" bpm":"",ok:v?.heart_rate!=null},
    {l:"Systolic BP:",v:v?.systolic_bp!=null?v.systolic_bp+" mmHg":"",ok:v?.systolic_bp!=null},
    {l:"Diastolic BP:",v:v?.diastolic_bp!=null?v.diastolic_bp+" mmHg":"",ok:v?.diastolic_bp!=null},
    {l:"SpO\u2082:",v:v?.oxygen_saturation!=null?v.oxygen_saturation+"%":"",ok:v?.oxygen_saturation!=null},
    {l:"Temperature:",v:v?.temperature!=null?v.temperature+"\u00B0C":"",ok:v?.temperature!=null},
  ]
  const any=vr.some(r=>r.ok)
  const cw=(CW-P*2-6)/2
  const lc=vr.filter((_,i)=>i%2===0&&_.ok)
  const rc=vr.filter((_,i)=>i%2===1&&_.ok)
  const cH=any?Math.max(lc.length,rc.length)*RH+6:8
  const h=Math.max(cH+18,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text("Vital Signs",ML+P,y2+9);let iy=y2+16
  if(!any){cb(d);d.text("None reported",ML+P+3,iy)}
  else{
    for(let i=0;i<vr.length;i+=2){
      const l=vr[i],r=vr[i+1]
      if(l.ok){lb(d);d.text(l.l,ML+P,iy);vl(d);d.text(l.v,ML+P+d.getTextWidth(l.l)+2,iy)}
      if(r&&r.ok){const rx=ML+P+cw+6;lb(d);d.text(r.l,rx,iy);vl(d);d.text(r.v,rx+d.getTextWidth(r.l)+2,iy)}
      iy+=RH
    }
  }
  return y2+h+5
}

function addBulletCard(d:jsPDF,title:string,items:string[],y:number,bg:[number,number,number],bdr:[number,number,number],tc:[number,number,number]):number{
  const P=12
  let cH=4
  for(const i of items){cH+=d.splitTextToSize("\u2022 "+i,CW-P*2-4).length*5.4}
  const h=Math.max(cH+18,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,bg,bdr)
  ct(d,tc);d.text(title,ML+P,y2+9);cb(d);let iy=y2+16
  for(const i of items){for(const l of d.splitTextToSize("\u2022 "+i,CW-P*2-4)){d.text(l,ML+P+3,iy);iy+=5.4}}
  return y2+h+5
}

function addNumberedCard(d:jsPDF,title:string,items:string[],y:number):number{
  const P=12
  let cH=4
  for(const i of items){cH+=d.splitTextToSize(i,CW-P*2-4).length*5.4}
  const h=Math.max(cH+18,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_BLU_BG,C_BLU_BDR)
  ct(d,[42,80,138]);d.text(title,ML+P,y2+9);cb(d);let iy=y2+16
  items.forEach((i,idx)=>{for(const l of d.splitTextToSize((idx+1)+". "+i,CW-P*2-4)){d.text(l,ML+P+3,iy);iy+=5.4}})
  return y2+h+5
}

function sevHero(d:jsPDF,data:PDFReportData,y:number):number{
  const sv=getSeverityContent(data.severity)
  const nu=getSeverityNumber(data.severity)
  const bg=SV_BG[data.severity]||SV_BG.NORMAL
  const bdr=SV_BDR[data.severity]||SV_BDR.NORMAL
  const tc=SV_TXT[data.severity]||SV_TXT.NORMAL
  const cc=SV_CIR[data.severity]||SV_CIR.NORMAL
  const h=48,P=16
  drawCard(d,y,h,bg,bdr)
  const cx=ML+P+18,cy=y+h/2
  d.setFillColor(cc[0],cc[1],cc[2]);d.circle(cx,cy,15,"F")
  fl(d,13);d.setTextColor(255,255,255);d.text(String(nu),cx,cy+1,{align:"center"})
  const tx=cx+24
  d.setTextColor(tc[0],tc[1],tc[2]);fl(d,15);d.text(sv.label.toUpperCase(),tx,cy-5)
  nf(d,8);d.text(nu+"/4",tx,cy+5)
  nf(d,8.5);d.setTextColor(90,90,100)
  const dl=d.splitTextToSize(sv.description,CW-P*2);let dy=y+h-11
  for(const l of dl){d.text(l,ML+P,dy);dy+=4}
  return y+h+7
}

function summaryCard(d:jsPDF,text:string|null|undefined,y:number):number{
  if(!text)return y
  const P=14
  cb(d);const lines=d.splitTextToSize(text,CW-P*2)
  const h=Math.max(lines.length*5+22,34)
  drawCard(d,y,h,[248,249,252],[218,220,228])
  fl(d,10);d.setTextColor(50,50,60);const hy=y+10
  d.text("Overall Assessment",ML+P,hy)
  d.setDrawColor(226,227,234);d.setLineWidth(0.3)
  d.line(ML+P,hy+3,ML+CW-P,hy+3)
  nf(d,9);d.setTextColor(78,78,88);let ty=hy+9
  for(const l of lines){d.text(l,ML+P,ty);ty+=5}
  return y+h+7
}

function timeline(d:jsPDF,steps:string[],y:number):number{
  const P=12
  let cH=6
  for(const s of steps){cH+=d.splitTextToSize(s,CW-P-24).length*5.2+1.5}
  const h=Math.max(cH+18,40);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_WHT_BG,C_WHT_BDR)
  ct(d,[60,60,72]);d.text("Emergency Timeline",ML+P,y2+9)
  const lx=ML+P+7
  d.setDrawColor(182,188,198);d.setLineWidth(0.5)
  d.line(lx,y2+17,lx,y2+h-8);let iy=y2+17
  for(let i=0;i<steps.length;i++){
    const last=i===steps.length-1
    const dc=last?[60,130,200]:[162,172,188]
    d.setFillColor(dc[0],dc[1],dc[2]);d.circle(lx,iy+1,last?2.5:2,"F")
    cb(d);const lines=d.splitTextToSize(steps[i],CW-P-24)
    d.text(lines,ML+P+16,iy);iy+=lines.length*5.2+(last?0:2.5)
  }
  return y2+h+5
}

function symptomsCard(d:jsPDF,ad:AssessmentFormData,y:number):number{
  const P=12
  const sym:Record<string,string>={
    chest_pain:"Chest Pain",breathing_difficulty:"Breathing Difficulty",unconscious:"Unconscious",
    severe_bleeding:"Severe Bleeding",seizure:"Seizure",fever:"Fever",
    dizziness:"Dizziness",swelling:"Swelling",face_drooping:"Face Drooping",
    arm_weakness:"Arm Weakness",speech_difficulty:"Speech Difficulty",confusion:"Confusion",
    vision_loss:"Vision Loss",loss_of_balance:"Loss of Balance",
  }
  const active=Object.entries(sym).filter(([k])=>ad.symptoms?.[k as keyof typeof ad.symptoms]).map(([,v])=>v)
  let cH=6
  if(active.length===0){cH=8}else{for(const s of active){cH+=d.splitTextToSize("\u2022 "+s,CW-P*2-4).length*5.4}}
  if(ad.symptoms?.pain_level!=null){cH+=8}
  const h=Math.max(cH+18,34);let y2=fitCard(d,y,h)
  drawCard(d,y2,h,C_DTL_BG,C_DTL_BDR)
  ct(d,[60,60,72]);d.text("Symptoms",ML+P,y2+9);let iy=y2+16
  if(active.length===0){cb(d);d.text("None reported",ML+P+3,iy);iy+=6}
  else{for(const s of active){for(const l of d.splitTextToSize("\u2022 "+s,CW-P*2-4)){cb(d);d.text(l,ML+P+3,iy);iy+=5.4}}}
  if(ad.symptoms?.pain_level!=null){
    iy+=1;lb(d);d.text("Pain Level: ",ML+P+3,iy)
    vl(d);d.text(ad.symptoms.pain_level+"/10",ML+P+3+d.getTextWidth("Pain Level: "),iy)
  }
  return y2+h+5
}

export function generatePDF(data:PDFReportData):void{
  const d=new jsPDF()
  let y=MT

  // First page header
  fl(d,22);d.text("PulseGuard AI",ML,y);y+=9
  sub(d);d.text("Emergency Assessment Report",ML,y);y+=6
  meta(d)
  d.text("Assessment ID: "+(data.assessmentId||""),ML,y);y+=3.5
  d.text("Assessment Date: "+(data.timestamp||""),ML,y);y+=3.5
  d.text("Report Generated: "+new Date().toLocaleString(),ML,y);y+=6

  y=sevHero(d,data,y)
  y=summaryCard(d,data.overallAssessment,y)
  if(y!==MT){y+=1}

  if(data.immediateConcerns&&data.immediateConcerns.length>0){
    y=addBulletCard(d,"Immediate Concerns",data.immediateConcerns,y,C_RED_BG,C_RED_BDR,[155,50,50])
  }
  if(data.recommendedActions&&data.recommendedActions.length>0){
    y=addNumberedCard(d,"Recommended Actions",data.recommendedActions,y)
  }
  if(data.possibleRisks&&data.possibleRisks.length>0){
    y=addBulletCard(d,"Possible Risks",data.possibleRisks,y,C_ORG_BG,C_ORG_BDR,[142,78,35])
  }
  if(data.informationNeeded&&data.informationNeeded.length>0){
    y=addBulletCard(d,"Information Needed",data.informationNeeded,y,C_GRY_BG,C_GRY_BDR,[100,100,112])
  }

  y=timeline(d,[
    "Assessment Submitted","Rule Engine Evaluation","AI Analysis",
    "Severity Generated","Recommendations Ready","Result Delivered",
  ],y)

  const ad=data.assessmentData
  if(ad){
    y=needPage(d,y,6)
    s2(d);d.text("Assessment Details",ML,y);y+=1
    d.setDrawColor(182,182,192);d.setLineWidth(0.3);d.line(ML,y,ML+50,y);y+=6

    y=addDetailCard(d,"Incident Details",[
      {l:"Type:",v:ad.incident?.incident_type||"Not specified"},
      {l:"Description:",v:ad.incident?.description||"Not provided"},
      {l:"Time Since:",v:ad.incident?.time_since_incident!=null?ad.incident.time_since_incident+" min":"Unknown"},
      {l:"Location:",v:ad.incident?.location_type||"Not specified"},
    ],y)

    y=addDetailCard(d,"Patient Information",[
      {l:"Age:",v:ad.patient?.age!=null?String(ad.patient.age):"Not provided"},
      {l:"Gender:",v:ad.patient?.gender||"Not specified"},
      {l:"Conditions:",v:ad.patient?.known_conditions?.length?ad.patient.known_conditions.join(", "):"None reported"},
      {l:"Allergies:",v:ad.patient?.allergies?.length?ad.patient.allergies.join(", "):"None reported"},
      {l:"Pregnant:",v:ad.patient?.pregnant===null?"Unknown":ad.patient.pregnant==="yes"?"Yes":"No"},
    ],y)

    y=symptomsCard(d,ad,y)
    y=addVitalsCard(d,ad.vitals||{},y)

    const envList=[
      {l:"Fire",v:ad.environment?.fire_present},{l:"Gas Leak",v:ad.environment?.gas_leak},
      {l:"Electrical Hazard",v:ad.environment?.electrical_hazard},{l:"Water Hazard",v:ad.environment?.water_hazard},
      {l:"Traffic Hazard",v:ad.environment?.traffic_hazard},{l:"Chemical Exposure",v:ad.environment?.chemical_exposure},
      {l:"Unsafe Structure",v:ad.environment?.unsafe_structure},
    ]
    y=addDetailBulletCard(d,"Environmental Hazards",envList.filter(e=>e.v).map(e=>e.l),"None reported",y)

    const resList=[
      {l:"Another Adult Present",v:ad.resources?.another_adult_present},{l:"First Aid Kit",v:ad.resources?.first_aid_kit_available},
      {l:"AED Available",v:ad.resources?.aed_available},{l:"CPR-Trained Person",v:ad.resources?.cpr_trained_person_present},
      {l:"Vehicle Available",v:ad.resources?.vehicle_available},{l:"Phone Available",v:ad.resources?.phone_available},
    ]
    y=addDetailBulletCard(d,"Available Resources",resList.filter(r=>r.v).map(r=>r.l),"None reported",y)
  }

  y=needPage(d,y,6)
  d.setDrawColor(210,210,216);d.setLineWidth(0.2)
  d.line(ML,y,PAGE_W-MR,y);y+=5
  d.setFont(FONT,"italic");d.setFontSize(7);d.setTextColor(152,152,162)
  for(const l of d.splitTextToSize(
    "This report is AI-assisted emergency guidance only and is not a medical diagnosis. Always seek professional medical care.",CW
  )){d.text(l,ML,y);y+=3}

  savePageNums(d)
  d.save("PulseGuard_AI_Report_"+(data.assessmentId||"unknown")+".pdf")
}
