"use strict";
const xyz=r=>[r.x*134,r.y*128];
const reverseDepth=(r1,r2)=>(xyz(r2)[0]*.27+xyz(r2)[1]*.35)-(xyz(r1)[0]*.27+xyz(r1)[1]*.35);
function roomScene(topView=false){let rs=lab.racks;if(!rs.length)return {b:"",vb:[-200,-160,400,320]};const loc=rs.map(xyz),xs=loc.map(a=>a[0]),ys=loc.map(a=>a[1]);
 const x0=Math.min(...xs)-38,x1=Math.max(...xs)+128,y0=Math.min(...ys)-48,y1=Math.max(...ys)+114;
 const project=topView?(x,y,z=0)=>[x,-y]:P;
 const corners=(x,y,w,d,z=0)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([a,b])=>project(a,b,z));
 const floor=corners(x0,y0,x1-x0,y1-y0);let b=poly(floor.map(([x,y])=>[x+4,y+11]),"#060b10","none")+poly(floor.map(([x,y])=>[x,y+5]),"#10181e","#42505a",.8);
 const co=(...args)=>corners(...args);
 b+=poly(floor,"#3a4853","#83919b",.8);
 let row=0;for(let xx=x0;xx<x1;xx+=28){let col=0;for(let yy=y0;yy<y1;yy+=28){b+=poly(co(xx,yy,Math.min(28,x1-xx),Math.min(28,y1-yy)),["#34424e","#374550","#35434e","#394752"][(row*7+col*11)%4],"#222e38",.75);col++}row++}
 b+=poly(floor,"url(#floorgrain)");for(let xx=x0+5;xx<x1-10;xx+=12){b+=poly(co(xx,y0+2,6,2.1),"#72818a")}
 const bounds=[...floor];
 if(!topView){for(const r of rs){let [x,y]=xyz(r);b+=`<g filter="url(#softshadow)" opacity=".7">${poly(co(x-9,y+8,88,84),"#050a0e")}</g>`}}
 for(const r of [...rs].sort(reverseDepth)){const [x,y]=xyz(r),sel=r.id===ui.rack,H=23+r.units*4.65;
 const pts=co(x,y,83,73,H);if(!topView)bounds.push(...pts);
 const label=topView?[x+41,-y-37]:project(x+34,y-28,0);
 let body=topView?poly(co(x,y,83,73),sel?"#294d43":"#26333d",sel?"#7ce5bf":"#6c7d87",1.4)+poly(co(x+9,y+7,65,57),"url(#roofvent)") +poly(co(x+3,y+1,77,2),sel?"#76dec0":"#7f909c"):rackArt(r,x,y,sel,false,ui.cables);
 if(ui.labels){let w=64;body+=grp("translate("+label.join(" ")+")",rect(-w/2,-7,w,14,sel?"#24453c":"#1c2933",sel?"#75dbb7":"#63747e",.8,3)+rect(-26,-2,4,4,sel?"#74e9ba":"#a3b2bb","none",0,.8)+txt(3,3,r.name,sel?"#a8f4d8":"#d4e0e5",8.6,"middle"))}
 b+=`<g data-rack="${r.id}" role="button" aria-label="${r.name}"><title>${r.name}</title>${body}</g>`}
 b+=roomPaths(project,topView,bounds);
 const xx=bounds.map(p=>p[0]),yy=bounds.map(p=>p[1]);let extra=topView?42:19;
 return {b,vb:[Math.min(...xx)-extra,Math.min(...yy)-extra,Math.max(...xx)-Math.min(...xx)+2*extra,Math.max(...yy)-Math.min(...yy)+2*extra+10]}}
function elevation(r){const W=163,h=r.units*11+23;let b=rect(-8,-8,W+16,h+16,"#26333d","#71818c",1.2,3)+rect(0,0,W,h,"#101a23","#586974",1)+txt(W/2,9,r.name,"#97b3be",6,"middle");
 for(let i=1;i<=r.units;i++){let yy=12+(r.units-i)*11;b+=rect(10,yy,W-20,10.3,"#22303b","#394852",.5)+rect(3,yy+3,2,2,"#b8c2c7")+rect(W-5,yy+3,2,2,"#b8c2c7");if(i%2===0||i===1)b+=txt(-17,yy+7,"U"+i,"#9fadb8",6,"end")}
 for(const d of r.devices){let m=catalog[d.key],yy=12+(r.units-d.u-m.u+1)*11;
 b+=grp("translate(7 "+yy+")",frontUnit(d.key,W-14,m.u*11)+line(W-7,5,W+4,5,tint[m.kind],1)+txt(W+7,7,modelName(d.key),"#c7d4da",7),"data-dev='"+d.id+"'")}
 return {b,vb:[-58,-23,330,h+46]}}
function chassisScene(d){const m=catalog[d.key];let b=rect(0,0,320,252,"#586973","#abbac2",1.8,5)+rect(5,5,310,242,"#23323c","#83939c",1,3)+rect(12,9,297,224,"#24403e","#506e65",1.1,3);
 b+=repeat(30,i=>{let x=15+(i*31)%275,y=22+(i*17)%173;return `<path d="M${x} ${y} h8 l4 4 h13" fill="none" stroke="#688574" stroke-width=".5"/>`});
 b+=txt(310,-10,modelName(d.key),"#a1cabb",7,"end");
 b+=txt(12,-10,"REAR  /  I/O","#90a7b3",7)+txt(12,267,"FRONT  /  DRIVE BAYS","#90a7b3",7);
 b+=rect(14,12,75,24,"#354550","#82919a")+repeat(4,i=>rect(18+i*13,15,11,8,"#121c24","#a1afb6",.6))+txt(19,31,"I/O   ·   NIC","#bbccd2",5);
 b+=rect(226,12,74,24,"#384750","#8b9aa3")+repeat(2,i=>rect(228+i*35,14,32,12,"url(#metalmesh)","#768792",.7)+txt(234+i*35,31,"PSU "+(i+1),"#d2dee0",5));
 for(let i=0;i<2;i++){let px=15+i*107,slot=m.slots[i],g=d.gpus.find(v=>v.slot===slot);
 let sb=rect(px,43,99,36,g?"#3f494b":"#1d2c31",g?"#b9bdaf":"#637476",1,2)+rect(px+3,46,3,28,g?"#9baa84":"#8c8d74")+repeat(21,j=>line(px+7+j*3.1,47,px+9+j*3.1,68,g?"#697774":"#36494a",.8))+rect(px+10,56,74,12,g?"#283331":"#233235")+txt(px+47,64,g?catalog[g.key].name:"PCIe  ·  SLOT "+slot,g?"#dce8cf":"#aebfba",6.4,"middle");b+=`<g transform="translate(0 ${m.frontGPU?129:0})" data-part="slot${slot}">${sb}</g>`;
 }
 b+=rect(235,m.frontGPU?173:44,65,34,"#354347","#6a7c7d")+repeat(10,i=>line(239+i*5.7,m.frontGPU?175:46,239+i*5.7,m.frontGPU?205:76,"#708283",1.4));
 for(let i=0;i<2;i++){let x=21+i*142;let core=rect(x+29,97,57,51,"#c1cbd0","#dbe2e2",1.2,2)+repeat(18,j=>line(x+31+j*3,99,x+31+j*3,146,"#697980",1.4))+rect(x+39,115,37,13,"#687b83","#93a2a3",.6)+txt(x+57,124,"CPU "+(i+1),"#f1f5f4",6,"middle");b+='<g data-part="cpu">'+core+'</g>';
 let ram=repeat(8,j=>{let xx=x+(j<4?j*5:91+(j-4)*5);return rect(xx,92,3.8,62,j<Math.min(8,Math.ceil(d.dimms/4))?"#57a986":"#2b4742","#738a80",.45)+rect(xx,90,3.8,3,"#a4b9b0")+rect(xx,154,3.8,3,"#a4b9b0")});b+='<g data-part="ram">'+ram+'</g>'}
 b+=txt(160,166,"CPU / DIMM BANKS","#aec0b6",6,"middle");
 b+=grp("translate(0 "+(m.frontGPU?-127:0)+")",repeat(m.u===1?8:6,i=>{let n=m.u===1?8:6,w=284/n,x=18+i*w,cx=x+w/2;return rect(x,175,w-2,28,"#47545c","#8998a0",.7,2)+`<circle cx="${cx}" cy="189" r="11" fill="#19262c" stroke="#718188"/>`+repeat(7,j=>`<path d="M${cx} 189q-3 -8 2 -10q5 2 4 6z" fill="#65767c" transform="rotate(${j*51} ${cx} 189)"/>`)+`<circle cx="${cx}" cy="189" r="2.8" fill="#96a0a5"/>`}));
 b+='<g data-part="drive">'+grp("translate(14 212)",frontUnit(d.key,292,27))+txt(160,249,"DRIVES  "+(d.drives||0)+" / 8","#d2e1e4",6,"middle")+'</g>';let edge=[m.u===1?"1U":"2U",m.socket,"DDR"+m.ddr].join("  /  ");b+=txt(307,267,edge,"#8ba4b0",6,"end");return {b,vb:[-27,-34,374,332]}}
function drawWorld(){const el=document.querySelector("#world"),r=selectedRack(),d=selectedDevice();const sc=ui.scene==="chassis"&&d&&catalog[d.key].kind==="server"?chassisScene(d):ui.scene==="rack"&&r?(ui.rear?rearScene(r):elevation(r)):roomScene(ui.scene==="plan");
 ui.base=sc.vb;el.innerHTML=sc.b;applyCamera()}
function applyCamera(){if(!ui.base)return;let [x,y,w,h]=ui.base,ww=w/ui.zoom,hh=h/ui.zoom;document.querySelector("#world").setAttribute("viewBox",[x+(w-ww)/2+ui.panX,y+(h-hh)/2+ui.panY,ww,hh].join(" "));const z=document.querySelector("#zoomLabel");if(z)z.textContent=Math.round(ui.zoom*100)+"%"}

