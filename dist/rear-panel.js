"use strict";

function rearScene(rack) {
  const width = 216;
  const height = rack.units * 12 + 20;
  const top = d => 10 + (rack.units - d.u - catalog[d.key].u + 1) * 12;
  const coordinates = new Map();
  const links = lab.links.filter(l => rack.devices.some(d => l.from === d.id || l.to === d.id));
  const active = links.find(l => l.id === ui.activeWire);
  const localPorts = new Map();
  for (const link of links) {
    localPorts.set(link.from + ":" + link.port, link);
    localPorts.set(link.to + ":" + link.dest, link);
  }

  let panels = rect(0,0,width,height,"#23323d","#8a9ba5",1.3,4)
    + rect(7,7,width-14,height-14,"#101a23","#627581",.7);
  for (let i=1;i<=rack.units;i++) {
    const y = 10 + (rack.units-i)*12;
    panels += line(8,y,width-8,y,"#36464e",.6);
    panels += txt(13,y+8,"U"+i,"#95aab6",5);
  }

  const fixedPorts = {NIC1:58, NIC2:72, BMC:94, PSU1:176, PSU2:193, UP1:148, UP2:159};
  let pins = "";
  for (const device of rack.devices) {
    const model = catalog[device.key];
    const y = top(device);
    const h = model.u*12;
    let face = rect(25,y,width-34,h-1,model.kind==="server"?"#4a5e69":"#364957","#92a6b0",.7,1);
    if (model.kind==="server") {
      face += rect(30,y+1.5,18,h-4,"url(#roofvent)") + rect(109,y+1.5,51,h-4,"url(#roofvent)");
    }
    const label = modelName(device.key);
    face += txt(width+39,y+8,label,"#d1dce3",6.2);
    panels += '<g data-dev="'+device.id+'">'+face+'</g>';
    for (const type of ["net","power"]) {
      for (const source of [true,false]) {
        const ports = endpoints(device,type,source);
        const cols = Math.min(24,ports.length);
        ports.forEach((port,index) => {
          const key = device.id+":"+port;
          const link = localPorts.get(key);
          const x = fixedPorts[port] ?? 31 + (index%cols)*(model.kind==="net"?108:168)/Math.max(1,cols-1);
          const cy = y + (ports.length > 24 ? 3 + Math.floor(index/24)*5 : h*.48);
          const w = source ? 7 : ports.length > 12 ? 3.8 : 7;
          coordinates.set(key,[x,cy]);
          const color = cableTypes[type].color;
          const name = link ? cableLabel(link) : port+" · آزاد";
          const attrs = link ? 'data-wire="'+link.id+'"' : 'data-dev="'+device.id+'"';
          const selected = link && link===active;
          pins += '<g class="tracePath" '+attrs+'><title>'+name+'</title>'
            + rect(x-w/2,cy-2,w,4,link?color:"#13232c",selected?"#fff":"#b3c2cc",.55,.6)
            + (selected ? '<circle cx="'+x+'" cy="'+cy+'" r="4.3" stroke="#fff" fill="none" stroke-width="1"/>' : "")+'</g>';
        });
      }
    }
  }

  let wires = "", highlight = "";
  const counts = {net:0,power:0};
  for (const link of links) {
    const net = link.type === "net";
    const route = [coordinates.get(link.from+":"+link.port), coordinates.get(link.to+":"+link.dest)];
    const [sx,sy] = route[0] || route[1];
    const remote = !route[0] || !route[1];
    const offset = 6 + (counts[link.type]++ % 13)*2.1;
    const lane = net ? -offset : width+offset;
    const [ex,ey] = remote ? [lane,-5] : route[1];
    const color = cableTypes[link.type].color;
    const selected = link === active;
    const path = "M"+sx+" "+sy+" v3.8 H"+lane+" V"+(ey+3.8)+" H"+ex+" V"+ey;
    let curve = '<g class="tracePath" data-wire="'+link.id+'"><title>'+cableLabel(link)+'</title>'+
      '<path d="'+path+'" stroke="transparent" stroke-width="3.5" fill="none"/>'+
      '<path d="'+path+'" stroke="'+color+'" stroke-width="'+(selected?2.45:1.15)+'" stroke-linejoin="round" fill="none" opacity="'+(selected ? 1 : active ? .18 : .85)+'"/>';
    if (remote) curve += rect(ex-2,ey-2,4,4,color,"#e7edf0",.4,1);
    if (selected) {
      const tagX = net ? -38 : width+2;
      for (const [index,pair] of route.entries()) {
        if (!pair) continue;
        const cy = pair[1];
        curve += rect(tagX,cy-4.9,36,9.8,"#0f1b22",color,.8,2)
          + txt(tagX+18,cy+2.1,index===0?link.port:link.dest,color,6,"middle");
      }
      highlight = curve+"</g>";
    } else wires += curve+"</g>";
  }
  const header = txt(108,-7,rack.name+"  /  REAR I/O","#bad1d9",8,"middle");
  const caption = active ? txt(108,height+15,cableLabel(active),cableTypes[active.type].color,7.2,"middle") : "";
  return { b:panels+wires+highlight+pins+header+caption, vb:[-58,-28,407,height+96] };
}

