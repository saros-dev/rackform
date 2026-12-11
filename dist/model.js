"use strict";
const src650="https://lenovopress.lenovo.com/lp1392-thinksystem-sr650-v2-server",src630="https://lenovopress.lenovo.com/lp1391-thinksystem-sr630-v2-server",src665="https://lenovopress.lenovo.com/lp1608-thinksystem-sr665-v3-server";
const catalog=engine.catalog || {
 rack:{kind:"rack",name:"Rack Cabinet 42U",spec:"19″ · 42U",units:42},
 s650:{kind:"server",name:"ThinkSystem SR650 V2",spec:"Lenovo · 2U · Intel",u:2,socket:"LGA4189",ddr:4,gpu:["a40","a100","a2","l4","t4","a30","l40","h100"],slots:[2,5],gen:4,source:src650},
 a40:{kind:"gpu",name:"NVIDIA A40",spec:"48 GB GDDR6 · PCIe 4.0",vram:48,w:300,fp:37.4,bw:696,lanes:16,width:2,source:"https://www.nvidia.com/en-us/data-center/a40/"},
 gold:{kind:"cpu",name:"Xeon Gold 6330",spec:"Intel · 28 cores · 205 W",socket:"LGA4189",w:205,cores:28,speed:2933,source:"https://www.intel.com/content/www/us/en/products/sku/212458/intel-xeon-gold-6330-processor-42m-cache-2-00-ghz/specifications.html"},
 d4:{kind:"ram",name:"32 GB DDR4 RDIMM",spec:"ECC · DDR4-3200",ddr:4,gb:32,speed:3200},
 sw:{kind:"net",name:"Ethernet Switch",spec:"24 × 10GbE · RJ45 · 1U",u:1,w:65},
 s630:{kind:"server",name:"ThinkSystem SR630 V2",spec:"Lenovo · 1U · Intel",u:1,socket:"LGA4189",ddr:4,gpu:["a2","t4","l4"],slots:[1,2],gen:4,source:src630},
 s665:{kind:"server",name:"ThinkSystem SR665 V3",spec:"Lenovo · 2U · AMD",u:2,socket:"SP5",ddr:5,gpu:["l40s","a2","h100","l4"],slots:[2,5],gen:5,source:src665},
 a2:{kind:"gpu",name:"NVIDIA A2",spec:"16 GB GDDR6 · PCIe 4.0",vram:16,w:60,fp:4.5,bw:200,lanes:8,width:1,source:"https://www.nvidia.com/en-eu/data-center/products/a2/"},
 a100:{kind:"gpu",name:"NVIDIA A100 PCIe",spec:"40 GB HBM2 · PCIe 4.0",vram:40,w:250,fp:19.5,bw:1555,lanes:16,width:2,source:"https://lenovopress.lenovo.com/lp1734-thinksystem-nvidia-a100-pcie-40-gpu"},
 l40s:{kind:"gpu",name:"NVIDIA L40S",spec:"48 GB GDDR6 · PCIe 4.0",vram:48,w:350,fp:91.6,bw:864,lanes:16,width:2,source:"https://www.nvidia.com/en-us/data-center/l40s/"},
 silver:{kind:"cpu",name:"Xeon Silver 4314",spec:"Intel · 16 cores · 135 W",socket:"LGA4189",w:135,cores:16,speed:2667,source:"https://www.intel.com/content/www/us/en/products/sku/215269/intel-xeon-silver-4314-processor-24m-cache-2-40-ghz/specifications.html"},
 epyc:{kind:"cpu",name:"AMD EPYC 9354",spec:"AMD · 32 cores · 280 W",socket:"SP5",w:280,cores:32,speed:4800,source:"https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9354.html"},
 d5:{kind:"ram",name:"32 GB DDR5 RDIMM",spec:"ECC · DDR5-4800",ddr:5,gb:32,speed:4800},
 pdu:{kind:"power",name:"Rack PDU",spec:"12 outlets · 1U",u:1,w:0},
 nvme:{kind:"drive",name:"U.2 NVMe SSD",spec:"2.5″ · PCIe ×4 · 1.92 TB",bus:"nvme",tb:1.92,w:15},
 sas:{kind:"drive",name:"SAS SSD",spec:"2.5″ · SAS · 1.92 TB",bus:"sas",tb:1.92,w:10},
 rack24:{kind:"rack",name:"Rack Cabinet 24U",spec:"19″ · 24U",units:24}
};
const kinds={rack:"رک",server:"سرور",gpu:"GPU",cpu:"CPU",ram:"RAM",net:"شبکه",power:"برق",drive:"دیسک"};
const uid=()=>globalThis.crypto?.randomUUID?.()||("lab"+Math.random().toString(36).slice(2));
const emptyLab=(name="اتاق سرور جدید")=>({version:1,name,racks:[],links:[]});
function newRack(n,units=42){return {id:uid(),name:"RACK-"+String(n).padStart(2,"0"),units,budget:8000,x:0,y:0,devices:[]}}
function device(key,u){const m=catalog[key],d={id:uid(),key,u};if(m.kind==="server")Object.assign(d,{cpu:m.defaultCpu || (key==="s665"?"epyc":"gold"),ram:m.ddr===5?"d5":"d4",dimms:key==="s665"?24:8,gpus:[],kit:true,drive:"nvme",drives:2,backplane:"nvme",psu:m.u===1?1100:1800});return d}
function partsW(d){if(engine.catalog)return engine.request("power",{device:d}).watts;return catalog[d.key].kind==="server"?catalog[d.cpu].w*2+d.dimms*6+100+(d.drives||0)*(catalog[d.drive]?.w||0)+d.gpus.reduce((s,g)=>s+catalog[g.key].w,0):catalog[d.key].w}
const rackW=r=>r.devices.reduce((s,d)=>s+partsW(d),0);
const rackU=r=>r.devices.reduce((s,d)=>s+catalog[d.key].u,0);
function fitsU(r,d,u){return Number.isInteger(u)&&u>=1&&u+catalog[d.key].u-1<=r.units&&!r.devices.some(v=>v.id!==d.id&&v.u<u+catalog[d.key].u&&u<v.u+catalog[v.key].u)}
function freeU(r,d){for(let u=1;u<=r.units;u++)if(fitsU(r,d,u))return u;return 0}
function checks(d){if(engine.catalog)return engine.request("compatibility",{device:d}).errors;const m=catalog[d.key],errors=[];if(m.kind!=="server")return errors;
 if(catalog[d.cpu]?.socket!==m.socket)errors.push("سوکت پردازنده با "+m.socket+" شاسی مطابقت ندارد.");
 if(catalog[d.ram]?.ddr!==m.ddr)errors.push("این برد به RDIMM نسل DDR"+m.ddr+" نیاز دارد.");
 if(d.drives&&d.backplane!==catalog[d.drive]?.bus)errors.push("رابط دیسک با بک‌پلین انتخابی شاسی هماهنگ نیست.");
 if(d.gpus.length&&!d.kit)errors.push("برای این پروفایل، رایزر و کیت خنک‌کاری GPU باید فعال باشند.");
 if(new Set(d.gpus.map(x=>x.key)).size>1)errors.push("در این پروفایل کارت‌های نصب‌شده باید هم‌مدل باشند.");
 if(new Set(d.gpus.map(x=>x.slot)).size!==d.gpus.length)errors.push("این اسلات قبلاً اشغال شده است.");
 for(const g of d.gpus){
 if(m.u===1&&(catalog[g.key].width>1 || g.key==="a10"))errors.push("رایزر کم‌ارتفاع این شاسی فقط کارت تک‌اسلات می‌پذیرد.");
 if(!m.gpu.includes(g.key))errors.push(catalog[g.key].name+" در فهرست پشتیبانی این پروفایل نیست.");
 if(!m.slots.includes(g.slot))errors.push("اسلات انتخابی در رایزر مدل‌شده موجود نیست.");}
 if(partsW(d)>d.psu)errors.push("بار برآوردی از ظرفیت یک PSU در حالت افزونه بیشتر است.");
 return [...new Set(errors)]}
function findDevice(lab,id){for(const r of lab.racks){let d=r.devices.find(d=>d.id===id);if(d)return {r,d}}}
const allDevices=lab=>lab.racks.flatMap(r=>r.devices);
function endpoints(d,type,source){const model=catalog[d.key],k=model.kind;
 if(source){if(type==="net"&&k==="net")return ["UP1","UP2"];if(type==="net"&&k==="server")return ["NIC1","NIC2","BMC"];if(type==="power"&&(k==="server"||k==="net"))return k==="net"?["PSU1"]:["PSU1","PSU2"]}
 else if(type==="net"&&k==="net"||type==="power"&&k==="power")return Array.from({length:model.ports || (type==="net"?24:12)},(_,i)=>(type==="net"?"ETH":"OUT")+(i+1));return []}
function linkCheck(lab,l){if(engine.catalog)return engine.request("link",{lab,link:l}).error;const a=findDevice(lab,l.from)?.d,b=findDevice(lab,l.to)?.d;
 if(l.from===l.to)return "دو سر کابل را به دو تجهیز متفاوت وصل کن.";
 if(!a||!b||!endpoints(a,l.type,true).includes(l.port)||!endpoints(b,l.type,false).includes(l.dest))return "نوع یا نقش درگاه‌ها با هم سازگار نیست.";
 if(lab.links.some(v=>v.from===l.from&&v.port===l.port||v.to===l.to&&v.dest===l.dest))return "این درگاه قبلاً به کابل دیگری متصل شده است.";return ""}
function placeRack(lab,r,x,y){if(lab.racks.some(o=>o.id!==r.id&&o.x===x&&o.y===y))return false;r.x=x;r.y=y;return true}
function demo(){let lab=emptyLab("آزمایشگاه اصلی");for(let i=0;i<3;i++){let r=newRack(i+1);r.x=i;r.y=0;lab.racks.push(r);
 let sw=device("sw",40),pd=device("pdu",3);r.devices.push(sw,pd);
 const keys=i===0?["s650","dl380g11","r650","s650v3","s630","r750xa"]:i===1?["s665","r760xa","s665v1","dl360g11","s630v3"]:["s630","dl380g10p","s645v3","r750xa"];
 keys.forEach((key,j)=>{let d=device(key,[34,30,26,20,16,11][j]);if(j===0)d.gpus.push({key:i===0?"a40":i===1?"l40s":"a2",slot:catalog[key].slots[0]});r.devices.push(d);
 lab.links.push({id:uid(),type:"net",from:d.id,port:"NIC1",to:sw.id,dest:"ETH"+(j+1)},{id:uid(),type:"power",from:d.id,port:"PSU1",to:pd.id,dest:"OUT"+(j+1)});});
 lab.links.push({id:uid(),type:"power",from:sw.id,port:"PSU1",to:pd.id,dest:"OUT12"});}
 for(let i=0;i<lab.racks.length;i++){const server=lab.racks[i].devices.find(d=>catalog[d.key].kind==="server"),sw=lab.racks[(i+1)%lab.racks.length].devices.find(d=>d.key==="sw");lab.links.push({id:uid(),type:"net",from:server.id,port:"NIC2",to:sw.id,dest:"ETH24"})}return lab}
function estimatePerformance(key,mode,work,eff=0.75,path="4x16"){if(engine.catalog)return engine.request("performance",{key,mode,work,eff,path});const g=catalog[key],gb=work==="compute"?0.25:4,tf=work==="compute"?8:0.25,bytes=work==="compute"?6:16;
 const [hostGen,lanes]=path.split("x").map(Number),activeLanes=Math.min(g.lanes,lanes);
 const gen = Math.min(hostGen, g.gen || 4);
 const linkBW=(gen===5?32:gen===4?16:8)*128/130/8*activeLanes*eff,copy=gb/linkBW,kernel=Math.max(tf/(g.fp*eff),bytes/(g.bw*eff));return {gen,activeLanes,ms:1000*(mode==="overlap"?Math.max(copy,kernel):copy+kernel),copy:copy*1000,kernel:kernel*1000,linkBW,gb,tf,bytes}}

