"use strict";

const cableTypes = {
  net: { title: "شبکه", color: "#5fd2ff", wire: "Cat6A · RJ45" },
  power: { title: "برق", color: "#ffb453", wire: "C13 / C14 · AC" }
};

function cableName(link) {
  return (link.type === "net" ? "N-" : "P-") + link.id.slice(-5).toUpperCase();
}

function cableEnds(link) {
  const end = (id, port) => {
    const { r, d } = findDevice(lab, id);
    return { r, d, port, address: r.name + " · U" + d.u, label: modelName(d.key) };
  };
  return [end(link.from, link.port), end(link.to, link.dest)];
}

function cableLabel(link) {
  return cableEnds(link).map(e => e.address + " / " + e.port).join(" ⇄ ");
}

function matchingLinks(deviceId, filter) {
  return lab.links.filter(l => (!deviceId || l.from === deviceId || l.to === deviceId)
    && (filter === "all" || filter === l.type));
}

function visibleLink(links) {
  return links.find(l => l.id === ui.activeWire) || links[0];
}

function wireCard(link) {
  const type = cableTypes[link.type];
  const endCard = e => `<button data-act="rearEnd.${e.d.id}" class="terminal" title="نمایش در پشت رک">
    <span class="terminalTitle">${e.address}</span>
    <b>${e.label}</b><span class="terminalPort">${ic("plug")} ${e.port}</span>
    <span class="terminalJump" dir="rtl">نمای پشت رک</span>
  </button>`;
  const [a,b] = cableEnds(link);
  const management = link.port === "BMC";
  const note = link.type === "power" ? "خروجی PDU به ورودی منبع تغذیه می‌رسد. نوع سوکت در این آزمایشگاه فرضی است."
    : management ? "این پورت برای مدیریت سرور است و در شمارش مسیرهای داده لحاظ نمی‌شود."
    : link.port.startsWith("UP") ? "این لینک دو سوئیچ را به یکدیگر متصل می‌کند."
    : "رابط شبکهٔ سرور با کابل مسی به پورت اترنت سوئیچ متصل است.";
  return `<div class="wireCard" data-wire-type="${link.type}">
    <div class="wireTop"><b>${type.title} · <bdi>${cableName(link)}</bdi></b>
    <span>${a.r.id === b.r.id ? "داخل رک" : "بین دو رک"}</span></div>
    <div dir="ltr" class="ends">${endCard(a)}
      <div class="jumper"><small>${type.wire}</small><i></i><strong>${a.port} ⇄ ${b.port}</strong></div>
      ${endCard(b)}
    </div>
    <div class="wireBottom"><p>${note}</p>${btn("unlink."+link.id,"قطع کابل","trash","outline red")}</div>
  </div>`;
}

function linksScreen() {
  const devices = allDevices(lab);
  const current = devices.find(d => d.id === ui.netDev) || selectedDevice()
    || selectedRack()?.devices.find(d => catalog[d.key].kind === "server") || devices[0];
  if (!current) return '<div class="box">برای کابل‌کشی ابتدا تجهیزی به رک اضافه کن.</div>';
  if (ui.netDev !== "room") ui.netDev = current.id;
  const room = ui.netDev === "room";
  const links = matchingLinks(room ? null : current.id, ui.netFilter);
  const active = visibleLink(links);
  ui.activeWire = active?.id;
  const deviceOptions = opt("room", "تمام تجهیزات اتاق",ui.netDev) + lab.racks.flatMap(r =>
    [...r.devices].sort((a,b) => b.u-a.u).map(d => opt(d.id,devLabel(r,d),ui.netDev))).join("");
  const filterOptions = [["all","همه کابل‌ها"],["net","فقط شبکه"],["power","فقط برق"]]
    .map(([value,label]) => opt(value,label,ui.netFilter)).join("");
  const row = link => {
    const [a,b] = cableEnds(link);
    const type = cableTypes[link.type];
    const end = e => '<span><b>'+e.address+'</b><small>'+e.label+'</small></span>';
    return `<button data-act="trace.${link.id}" class="wireRow ${active === link ? "current" : ""}"
      title="${cableLabel(link)}" aria-pressed="${active === link}" data-wire-type="${link.type}">
      ${end(a)}<strong>${a.port}</strong><i><em>${cableName(link)}</em></i><strong>${b.port}</strong>${end(b)}
    </button>`;
  };
  return `<div class="wireFilters"><label class="fieldlabel">تجهیز یا اتاق${sel("netdev",deviceOptions)}</label>
    <label class="fieldlabel">نوع مسیر${sel("netfilter",filterOptions)}</label>
    ${btn("newlink","اتصال جدید","plus","primary")}</div>
    ${active ? wireCard(active) : '<div class="box">برای این انتخاب کابلی ثبت نشده است.</div>'}
    <div class="box"><div class="sectionhead"><h3>ردیابی کابل‌ها (${links.length})</h3>
    <div class="wireLegend"><span>شبکه</span><span>برق</span></div></div>
    <div dir="ltr" class="wireList">${links.map(row).join("")}</div></div>
    ${room ? "" : redundancy(current)}`;
}

function inspectWire(id) {
  const wire = lab.links.find(l => l.id === id);
  if (!wire) return;
  ui.activeWire = id;
  ui.netFilter = "all";
  ui.netDev = wire.from;
  ui.tab = "links";
  render();
  $("#screen").scrollTop = 0;
}

function openRear(id) {
  const target = findDevice(lab,id);
  if (target) ui.rack = target.r.id;
  ui.rear = true;
  ui.cables = true;
  ui.dev = target?.d.id || null;
  ui.tab = "design";
  ui.scene = "rack";
  resetCamera();
  render();
  $("#inspect").classList.remove("open");
}

function rearInspector(r) {
  const links = lab.links.filter(l => r.devices.some(d => l.from === d.id || l.to === d.id));
  const active = links.find(l => l.id === ui.activeWire);
  const selected = active ? '<div class="insblock selectedWire" data-wire-type="'+active.type+'"><bdi>'+cableName(active)+'</bdi>'+
    cableEnds(active).map(e => '<div dir="ltr"><b>'+e.address+' / '+e.port+'</b><small>'+e.label+'</small></div>').join("")+
    btn("wireInfo."+active.id,"جزئیات کابل","cable","insaction")+'</div>' : "";
  return selected+'<div class="insblock"><div class="sectionhead"><h3>سیم‌کشی '+r.name+'</h3>'+
    btn("clearTrace","همه","","subbtn")+'</div><div class="wireLegend"><span>شبکه</span><span>برق</span></div>'+
    links.map(l => '<button class="rearLink '+(active===l?"on":"")+'" data-wire-type="'+l.type+'" data-act="focusWire.'+l.id+'"><bdi>'+cableName(l)+'</bdi><span dir="ltr">'+cableLabel(l)+'</span></button>').join("")+
    (!links.length?'<p class="muted">کابلی به تجهیزات این رک وصل نشده است.</p>':"")+'</div>';
}

function roomPaths(project,topView,bounds) {
  if (!ui.cables) return "";
  const wires = lab.links.filter(link => {
    const [a,b] = cableEnds(link);
    return a.r !== b.r;
  });
  return wires.map((link,index) => {
    const [a,b] = cableEnds(link);
    const [x,y] = xyz(a.r), [xx,yy] = xyz(b.r);
    const height = 41 + 4.65*Math.max(a.r.units,b.r.units) + (index%6)*5;
    const slot = 17 + (index%6)*7;
    const route = [project(x+slot,y+42,a.r.units*4.65+23),
                   project(x+slot,y+42,height),
                   project(x+slot,y+91+(index%6)*4,height),
                   project(xx+slot,yy+91+(index%6)*4,height),
                   project(xx+slot,yy+42,height),
                   project(xx+slot,yy+42,b.r.units*4.65+23)];
    bounds.push(...route);
    const points = route.map(p=>p.join(",")).join(" ");
    const color = cableTypes[link.type].color;
    const pin = p => '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.3" fill="'+color+'" stroke="#152431"/>';
    return `<g class="tracePath" data-wire="${link.id}">
      <title>${cableLabel(link)}</title>
      <polyline points="${points}" fill="none" stroke="#101720" stroke-width="3.3" stroke-linejoin="round"/>
      <polyline points="${points}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round"/>
      ${pin(route[0])}${pin(route.at(-1))}
    </g>`;
  }).join("");
}

