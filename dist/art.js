"use strict";
const tint={rack:"#63e1c0",server:"#65bafa",gpu:"#a29bfa",cpu:"#e5b075",ram:"#8dd3ad",net:"#60bad3",power:"#e7b46b",drive:"#97aabe"};
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const rect=(x,y,w,h,fill,stroke="none",sw=.7,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const poly=(points,fill,stroke="none",sw=.7)=>`<polygon points="${points.map(p=>p.join(",")).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const line=(x,y,X,Y,c,w=1,extra="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const txt=(x,y,t,fill="#b1c2d0",size=8,anchor="start")=>`<text x="${x}" y="${y}" font-family="ui-monospace,monospace" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;
const grp=(transform,body,attrs="")=>`<g transform="${transform}" ${attrs}>${body}</g>`;
const svg=(vb,b)=>`<svg viewBox="${vb}" aria-hidden="true">${b}</svg>`;
const defs=`<defs>
<linearGradient id="topsteel" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#657582"/><stop offset=".45" stop-color="#42515c"/><stop offset="1" stop-color="#283743"/></linearGradient>
<linearGradient id="sidewall" x2=".95" y2=".15"><stop stop-color="#16232d"/><stop offset=".55" stop-color="#2e404c"/><stop offset="1" stop-color="#384952"/></linearGradient>
<linearGradient id="faceplate" x2="0" y2="1"><stop stop-color="#a8b7c1"/><stop offset=".25" stop-color="#82909b"/><stop offset=".65" stop-color="#52616e"/><stop offset="1" stop-color="#35434e"/></linearGradient>
<linearGradient id="disk" x2=".1" y2="1"><stop stop-color="#576671"/><stop offset=".45" stop-color="#2d3a46"/><stop offset="1" stop-color="#18222c"/></linearGradient>
<pattern id="metalmesh" width="3.6" height="3.6" patternUnits="userSpaceOnUse"><path d="M.6 .8h1.7 M2.3 2.6h1.3" stroke="#101c23" stroke-width=".92"/></pattern>
<pattern id="roofvent" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#33444e"/><circle cx="1" cy="1" r=".92" fill="#0c141b"/><circle cx="3" cy="3" r=".87" fill="#101a22"/></pattern>
<pattern id="floorgrain" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".36" fill="#8d9da8" opacity=".35"/></pattern>
<filter id="softshadow" x="-35%" y="-50%" width="180%" height="210%"><feGaussianBlur stdDeviation="3.8"/></filter>
</defs>`;
const P=(x,y,z=0)=>[.94*x-.56*y,-.27*x-.35*y-z];
function frontUnit(key,w,h,detail=0){const k=catalog[key].kind;let s=rect(0,.35,w,h-.45,k==="net"?"#758490":k==="power"?"#242d35":"url(#faceplate)","#131d25",.45,.5);
 s+=rect(1,1,2.1,h-1.6,"#263644")+rect(w-3.1,1,2.1,h-1.6,"#263644");
 if(k==="server"){const n=key==="s665"?8:key==="s650"?10:8,ww=(w-19)/n;
 s+=repeat(n,i=>grp("translate("+(4+i*ww)+" 1.15)",rect(0,0,ww-.7,h-2.15,"url(#disk)","#202b35",.36,.3)+rect(.7,.5,ww-2.1,Math.max(.5,(h-3)*.35),"#0d161c")+line(1,h-3,ww-1.5,h-3,"#a4aeb3",.38)+rect(ww-2.2,1.3,.65,.8,i%3===0?"#76efbc":"#7299a2")));
 s+=rect(w-13,1.35,7,h-2.45,"#25323c")+rect(w-12,2,1.45,.8,"#67fac7")+rect(w-9.6,2,1.2,.8,"#6dc9f7");
 }else if(k==="net"){s+=repeat(12,i=>rect(5+i*(w-22)/12,1.1,(w-22)/12-1,Math.max(1.3,h-2.25),"#101a23")+rect(5+i*(w-22)/12,1,.65,.60,i%3?"#8ae1ae":"#edc576"));s+=rect(w-14,1.4,8,h-2.45,"#374653")}
 else s+=repeat(9,i=>rect(5+i*(w-12)/9,1.1,4,Math.max(1.1,h-2),"#10151c","#81909a",.35)+rect(6.7+i*(w-12)/9,2,1,.7,"#caa561"));return s}
function rackArt(r,x,y,selected=false,mini=false,showCables=true){const W=83,D=73,H=18+r.units*4.65,z=5,F=P(x,y,z+H),B=P(x,y+D,z+H),base=P(x,y,z),pitch=(H-17)/r.units;
 const f=(body)=>grp("matrix(.94 -.27 0 1 "+F.join(" ")+")",body),side=b=>grp("matrix(.56 .35 0 1 "+B.join(" ")+")",b),top=b=>grp("matrix(.94 -.27 -.56 -.35 "+F.join(" ")+")",b);
 let s=poly([[x-3,y-3],[x+W+3,y-3],[x+W+3,y+D+3],[x-3,y+D+3]].map(([a,b])=>P(a,b,1)),"#050a0d");
 s+=side(rect(0,0,D,H,"url(#sidewall)","#576775",.9)+rect(2,2,D-4,H-4,"none","#15232d",1.3)+rect(5,5,D-10,H-11,"none","#53616c",.7)+rect(8,10,D-16,H*.47,"url(#metalmesh)")+rect(8,H*.54,D-16,H*.39,"url(#metalmesh)")+line(5,H*.51,D-5,H*.51,"#15232b",1.2)+rect(D-10,H*.44,2.3,9,"#98a7af","#0f1920",.6,.6));
 let face=rect(0,0,W,H,"#14202a","#7b8b94",.85)+rect(2.4,2.4,W-4.8,H-4.8,"#0e161e","#34434d",1)+rect(5.4,7,W-10.8,H-14,"#19252f");
 face+=repeat(r.units,i=>{let yy=8+i*pitch;return rect(8.7,yy,W-17.4,pitch-.45,i%2?"#293640":"#26333e")+line(9.5,yy+.4,W-9.5,yy+.4,"#43525c",.48)+rect(4.5,yy+1.1,1.5,1.3,"#7d8d96")+rect(W-6,yy+1.1,1.5,1.3,"#7d8d96")});
 for(const d of r.devices){let yy=8+(r.units-d.u-catalog[d.key].u+1)*pitch;face+=grp("translate(6.6 "+yy+")",frontUnit(d.key,W-13.2,pitch*catalog[d.key].u));}
 face+=rect(8,2.5,21,2.6,"#465762")+rect(W-15,2.3,7,1.4,"#67dfbd")+rect(3,H-4,W-6,2,"#475660");
 s+=f(face)+top(rect(0,0,W,D,"url(#topsteel)","#8a99a3",.85)+rect(3,3,W-6,D-6,"none","#73818a",.65)+rect(11,10,W-22,D-20,"#23333e","#61717d",1.5,1)+rect(13,12,W-26,D-24,"url(#roofvent)")+
 repeat(3,i=>rect(12,21+i*12,W-24,.65,"#55626d"))+[[5,5],[W-5,5],[5,D-5],[W-5,D-5]].map(([a,b])=>rect(a,b,1.8,1.8,"#abb8c0")).join(""));
 if(selected&&!mini){let footprint=[[x-5,y-6],[x+W+5,y-6],[x+W+5,y+D+5],[x-5,y+D+5]].map(([a,b])=>P(a,b,1));s+=poly(footprint,"none","#58e1b9",1.3);
 const edge=[[x,y,z],[x+W,y,z],[x+W,y,z+H],[x+W,y+D,z+H],[x,y+D,z+H],[x,y+D,z],[x,y,z]];s+=`<polyline points="${edge.map(a=>P(...a).join(",")).join(" ")}" fill="none" stroke="#68e4c4" stroke-width="1.25"/>`+f(line(0,0,W,0,"#6be8c6",1.3));}
 return s}
function thumbnail(key){const m=catalog[key],k=m.kind;let v="";
 if(k==="rack"){let r={units:m.units,devices:[device("sw",m.units-2),device("s650",m.units-7),device("s650",m.units-12),device("s630",4)]};return svg("-57 -278 158 295",rackArt(r,0,0,false,true))}
 if(k==="server"||k==="net"||k==="power"){const h=k==="server"&&m.u===2?18:12;v=poly([[8,26],[28,13],[104,17],[84,31]],"#71818e","#a5b4be")+poly([[84,31],[104,17],[104,17+h],[84,31+h]],"#2e404e","#7792a2")+grp("matrix(.97 .06 0 1 8 26)",frontUnit(key,78,h))+repeat(6,i=>line(36+i*8,17,29+i*8,21,"#495963",.8))}
 if(k==="gpu"){const c=key==="a40"?"#74ad55":key==="a100"?"#a29770":key==="a2"?"#7faaa3":"#b9a387";
 v=poly([[9,25],[27,14],[102,20],[84,32]],"#64716e","#89968c")+poly([[9,25],[84,32],[84,46],[9,39]],"#3b4647","#87918a")+poly([[84,32],[102,20],[102,34],[84,46]],"#262f32","#6c7878")+poly([[12,25],[27,17],[42,18],[27,27]],c)+repeat(18,i=>line(37+i*2.7,25+i*.18,47+i*2.7,19+i*.20,"#293337",.95))+poly([[6,25],[10,23],[10,39],[15,40],[12,44],[6,42]],"#adb6ba")+poly([[30,40],[53,42],[53,45],[29,43]],"#cdb578")+txt(42,36,key.toUpperCase(),"#e3e7df",5);}
 if(k==="cpu"){v=poly([[23,29],[51,13],[87,27],[60,47]],"#307e75","#68afa0")+poly([[23,29],[60,47],[60,50],[23,32]],"#b7a56f")+poly([[60,47],[87,27],[87,30],[60,50]],"#716b55")+poly([[31,28],[52,17],[78,27],[59,40]],"#cfdbdc","#f7faf9")+poly([[35,28],[52,20],[74,28],[58,37]],"#a7b3b8")+line(46,27,62,32,"#76868e",1.2);}
 if(k==="drive"){v=poly([[12,31],[45,12],[98,22],[64,43]],"#78909a","#adbcc2")+poly([[12,31],[64,43],[64,48],[12,36]],"#303e46","#72838c")+poly([[64,43],[98,22],[98,27],[64,48]],"#283940","#62767f")+poly([[30,29],[48,18],[78,24],[57,36]],"#b5c5c6")+txt(44,29,key.toUpperCase(),"#233541",5);}
 if(k==="ram"){v=poly([[9,32],[95,15],[100,29],[14,47]],"#38765b","#78a888")+repeat(8,i=>poly([[17+i*9,33-i*1.8],[23+i*9,32-i*1.8],[26+i*9,39-i*1.8],[20+i*9,40-i*1.8]],"#1f3031","#8b9b8e",.6))+line(15,46,99,29,"#cca968",2.5)+repeat(23,i=>line(19+i*3.4,44.8-i*.68,19+i*3.4,46.2-i*.68,"#6e623d",.6));}
 return svg("0 5 112 54",v)}

