"use strict";

// Additional platform profiles and conservative, two-position training configurations.
const hardwareProfiles = {
  "r650": {
    "name": "Dell PowerEdge R650",
    "spec": "Dell · 1U · Intel",
    "u": 1,
    "socket": "LGA4189",
    "ddr": 4,
    "gen": 4,
    "gpu": [
      "t4"
    ],
    "source": "https://www.dell.com/support/manuals/de-de/poweredge-r650/per650_ts_pub_ism/matrix-zu-thermischen-einschr%C3%A4nkungen-f%C3%BCr-die-luftk%C3%BChlung?guid=guid-1a6b08b4-cfd4-49fa-bc19-e8346c434f7f&lang=de-de",
    "note": "فن HPR و آرایش دیسک متناسب با T4 لازم است.",
    "kind": "server",
    "defaultCpu": "silver",
    "slots": [
      "A",
      "B"
    ]
  },
  "r750xa": {
    "name": "Dell PowerEdge R750xa",
    "spec": "Dell · 2U · Intel",
    "u": 2,
    "socket": "LGA4189",
    "ddr": 4,
    "gen": 4,
    "gpu": [
      "a40",
      "a30",
      "a10"
    ],
    "source": "https://i.dell.com/sites/csdocuments/Product_Docs/en/poweredge-R750xa-technical-guide.pdf",
    "note": "در مدل xa جایگاه کارت‌ها در بخش جلوی شاسی است. شماره‌ها آموزشی‌اند.",
    "kind": "server",
    "defaultCpu": "silver",
    "slots": [
      "A",
      "B"
    ],
    "frontGPU": true
  },
  "r760xa": {
    "name": "Dell PowerEdge R760xa",
    "spec": "Dell · 2U · Intel",
    "u": 2,
    "socket": "LGA4677",
    "ddr": 5,
    "gen": 5,
    "gpu": [
      "l40s"
    ],
    "source": "https://www.dell.com/en-us/infohub/articles/mlperf-tm-inference-v4-0-performance-on-dell-poweredge-r760xa-and-r7615-servers-with-nvidia-l40s-gpus",
    "note": "نمای نصب xa شماتیک است. تست منتشرشده Dell روی پیکربندی پردازنده دیگری انجام شده است.",
    "kind": "server",
    "defaultCpu": "gold5418y",
    "slots": [
      "A",
      "B"
    ],
    "frontGPU": true
  },
  "dl380g10p": {
    "name": "HPE ProLiant DL380 Gen10 Plus",
    "spec": "HPE · 2U · Intel",
    "u": 2,
    "socket": "LGA4189",
    "ddr": 4,
    "gen": 4,
    "gpu": [
      "a40",
      "a30",
      "a10",
      "a2",
      "l4",
      "t4"
    ],
    "source": "https://www.hpe.com/psnow/doc/a50002553enw.pdf",
    "note": "پروفایل 8SFF با فن و کیت GPU. ظرفیت مجاز تابع دمای ورودی و بک‌پلین است.",
    "kind": "server",
    "defaultCpu": "silver",
    "slots": [
      "A",
      "B"
    ]
  },
  "dl380g11": {
    "name": "HPE ProLiant DL380 Gen11",
    "spec": "HPE · 2U · Intel",
    "u": 2,
    "socket": "LGA4677",
    "ddr": 5,
    "gen": 5,
    "gpu": [
      "l4",
      "l40s"
    ],
    "source": "https://www.hpe.com/psnow/doc/a50004307enw",
    "note": "پروفایل 8SFF. برای L40S آرایش دیسک و کیت برق GPU را بررسی کن.",
    "kind": "server",
    "defaultCpu": "gold5418y",
    "slots": [
      "A",
      "B"
    ]
  },
  "dl360g11": {
    "name": "HPE ProLiant DL360 Gen11",
    "spec": "HPE · 1U · Intel",
    "u": 1,
    "socket": "LGA4677",
    "ddr": 5,
    "gen": 5,
    "gpu": [
      "l4"
    ],
    "source": "https://www.hpe.com/psnow/doc/a50004306enw.pdf",
    "note": "پروفایل 8SFF با فن High Performance برای GPU تک‌عرض.",
    "kind": "server",
    "defaultCpu": "gold5418y",
    "slots": [
      "A",
      "B"
    ]
  },
  "s650v3": {
    "name": "ThinkSystem SR650 V3",
    "spec": "Lenovo · 2U · Intel",
    "u": 2,
    "socket": "LGA4677",
    "ddr": 5,
    "gen": 5,
    "gpu": [
      "l4",
      "a2",
      "l40s",
      "a40",
      "a30",
      "h100"
    ],
    "source": "https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server",
    "note": "برای کارت دو‌عرض، رایزر مناسب اسلات ۲ یا ۵ و کابل برق متناسب لازم است.",
    "kind": "server",
    "defaultCpu": "gold5418y",
    "slots": [
      2,
      5
    ]
  },
  "s630v3": {
    "name": "ThinkSystem SR630 V3",
    "spec": "Lenovo · 1U · Intel",
    "u": 1,
    "socket": "LGA4677",
    "ddr": 5,
    "gen": 5,
    "gpu": [
      "l4",
      "a2"
    ],
    "source": "https://lenovopress.lenovo.com/lp1600-thinksystem-sr630-v3-server",
    "note": "جایگاه کارت به چیدمان رایزر و دیسک‌های پشت وابسته است.",
    "kind": "server",
    "defaultCpu": "gold5418y",
    "slots": [
      1,
      2
    ]
  },
  "s645v3": {
    "name": "ThinkSystem SR645 V3",
    "spec": "Lenovo · 1U · AMD",
    "u": 1,
    "socket": "SP5",
    "ddr": 5,
    "gen": 5,
    "gpu": [
      "l4",
      "a2"
    ],
    "source": "https://lenovopress.lenovo.com/lp1607-thinksystem-sr645-v3-server",
    "note": "برای L4 از جایگاه‌های ۱ و ۳ با رایزر مناسب استفاده کن.",
    "kind": "server",
    "defaultCpu": "epyc",
    "slots": [
      1,
      3
    ]
  },
  "s665v1": {
    "name": "ThinkSystem SR665",
    "spec": "Lenovo · 2U · AMD",
    "u": 2,
    "socket": "SP3",
    "ddr": 4,
    "gen": 4,
    "gpu": [
      "a40",
      "a30",
      "a100",
      "h100"
    ],
    "source": "https://lenovopress.lenovo.com/lp1269-thinksystem-sr665-server",
    "note": "پروفایل قدیمی با فن‌های Performance نصب‌شده. لینک H100 به Gen4 محدود است.",
    "kind": "server",
    "defaultCpu": "epyc7543",
    "slots": [
      2,
      5
    ]
  },
  "s645v1": {
    "name": "ThinkSystem SR645",
    "spec": "Lenovo · 1U · AMD",
    "u": 1,
    "socket": "SP3",
    "ddr": 4,
    "gen": 4,
    "gpu": [
      "t4",
      "a2"
    ],
    "source": "https://lenovopress.lenovo.com/lp1280-thinksystem-sr645-server",
    "note": "پروفایل قدیمی با رایزر کم‌ارتفاع. پردازنده 7543P فقط تک‌سوکتی است.",
    "kind": "server",
    "defaultCpu": "epyc7543",
    "slots": [
      1,
      2
    ]
  },
  "t4": {
    "kind": "gpu",
    "name": "NVIDIA T4",
    "spec": "16 GB GDDR6 · PCIe 3.0",
    "vram": 16,
    "w": 70,
    "fp": 8.1,
    "bw": 320,
    "width": 1,
    "gen": 3,
    "lanes": 16,
    "source": "https://lenovopress.lenovo.com/lp1926.pdf#page=3"
  },
  "l4": {
    "kind": "gpu",
    "name": "NVIDIA L4",
    "spec": "24 GB GDDR6 · PCIe 4.0",
    "vram": 24,
    "w": 72,
    "fp": 30.3,
    "bw": 300,
    "width": 1,
    "gen": 4,
    "lanes": 16,
    "source": "https://lenovopress.lenovo.com/lp1717.pdf#page=4"
  },
  "a10": {
    "kind": "gpu",
    "name": "NVIDIA A10",
    "spec": "24 GB GDDR6 · PCIe 4.0",
    "vram": 24,
    "w": 150,
    "fp": 31.2,
    "bw": 600,
    "width": 1,
    "gen": 4,
    "lanes": 16,
    "source": "https://lenovopress.lenovo.com/lp1816-thinksystem-nvidia-a10-24gb-pcie-gen4-passive-gpu"
  },
  "a30": {
    "kind": "gpu",
    "name": "NVIDIA A30",
    "spec": "24 GB HBM2 · PCIe 4.0",
    "vram": 24,
    "w": 165,
    "fp": 10.3,
    "bw": 933,
    "width": 2,
    "gen": 4,
    "lanes": 16,
    "source": "https://lenovopress.lenovo.com/lp1774.pdf#page=5"
  },
  "l40": {
    "kind": "gpu",
    "name": "NVIDIA L40",
    "spec": "48 GB GDDR6 · PCIe 4.0",
    "vram": 48,
    "w": 300,
    "fp": 90.5,
    "bw": 864,
    "width": 2,
    "gen": 4,
    "lanes": 16,
    "source": "https://images.nvidia.com/content/Solutions/data-center/vgpu-L40-datasheet.pdf#page=2"
  },
  "h100": {
    "kind": "gpu",
    "name": "NVIDIA H100 PCIe",
    "spec": "80 GB HBM2e · PCIe 5.0",
    "vram": 80,
    "w": 350,
    "fp": 51,
    "bw": 2000,
    "width": 2,
    "gen": 5,
    "lanes": 16,
    "source": "https://lenovopress.lenovo.com/lp1732-thinksystem-nvidia-h100-pcie-gen5-gpu"
  },
  "gold6430": {
    "kind": "cpu",
    "name": "Xeon Gold 6430",
    "spec": "Intel · 32 cores · 270 W",
    "socket": "LGA4677",
    "w": 270,
    "cores": 32,
    "speed": 4400,
    "source": "https://www.intel.com/content/www/us/en/products/sku/231737/intel-xeon-gold-6430-processor-60m-cache-2-10-ghz/specifications.html"
  },
  "silver4410y": {
    "kind": "cpu",
    "name": "Xeon Silver 4410Y",
    "spec": "Intel · 12 cores · 150 W",
    "socket": "LGA4677",
    "w": 150,
    "cores": 12,
    "speed": 4000,
    "source": "https://www.intel.com/content/www/us/en/products/sku/232376/intel-xeon-silver-4410y-processor-30m-cache-2-00-ghz/specifications.html"
  },
  "gold5418y": {
    "kind": "cpu",
    "name": "Xeon Gold 5418Y",
    "spec": "Intel · 24 cores · 185 W",
    "socket": "LGA4677",
    "w": 185,
    "cores": 24,
    "speed": 4400,
    "source": "https://www.intel.com/content/www/us/en/products/sku/232379/intel-xeon-gold-5418y-processor-45m-cache-2-00-ghz/specifications.html"
  },
  "gold6348": {
    "kind": "cpu",
    "name": "Xeon Gold 6348",
    "spec": "Intel · 28 cores · 235 W",
    "socket": "LGA4189",
    "w": 235,
    "cores": 28,
    "speed": 3200,
    "source": "https://www.intel.com/content/www/us/en/products/sku/212456/intel-xeon-gold-6348-processor-42m-cache-2-60-ghz/specifications.html"
  },
  "epyc7543": {
    "kind": "cpu",
    "name": "AMD EPYC 7543",
    "spec": "AMD · 32 cores · 225 W",
    "socket": "SP3",
    "w": 225,
    "cores": 32,
    "speed": 3200,
    "source": "https://www.amd.com/en/products/processors/server/epyc/7003-series/amd-epyc-7543.html"
  },
  "epyc7763": {
    "kind": "cpu",
    "name": "AMD EPYC 7763",
    "spec": "AMD · 64 cores · 280 W",
    "socket": "SP3",
    "w": 280,
    "cores": 64,
    "speed": 3200,
    "source": "https://www.amd.com/en/products/processors/server/epyc/7003-series/amd-epyc-7763.html"
  },
  "epyc9654": {
    "kind": "cpu",
    "name": "AMD EPYC 9654",
    "spec": "AMD · 96 cores · 360 W",
    "socket": "SP5",
    "w": 360,
    "cores": 96,
    "speed": 4800,
    "source": "https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9654.html"
  },
  "epyc9454": {
    "kind": "cpu",
    "name": "AMD EPYC 9454",
    "spec": "AMD · 48 cores · 290 W",
    "socket": "SP5",
    "w": 290,
    "cores": 48,
    "speed": 4800,
    "source": "https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9454.html"
  },
  "d4x16": {
    "kind": "ram",
    "name": "16 GB DDR4 RDIMM",
    "spec": "ECC · DDR4-3200",
    "gb": 16,
    "ddr": 4,
    "speed": 3200
  },
  "d4x64": {
    "kind": "ram",
    "name": "64 GB DDR4 RDIMM",
    "spec": "ECC · DDR4-3200",
    "gb": 64,
    "ddr": 4,
    "speed": 3200
  },
  "d4x128": {
    "kind": "ram",
    "name": "128 GB DDR4 RDIMM",
    "spec": "ECC · DDR4-3200",
    "gb": 128,
    "ddr": 4,
    "speed": 3200
  },
  "d5x16": {
    "kind": "ram",
    "name": "16 GB DDR5 RDIMM",
    "spec": "ECC · DDR5-4800",
    "gb": 16,
    "ddr": 5,
    "speed": 4800
  },
  "d5x64": {
    "kind": "ram",
    "name": "64 GB DDR5 RDIMM",
    "spec": "ECC · DDR5-4800",
    "gb": 64,
    "ddr": 5,
    "speed": 4800
  },
  "d5x128": {
    "kind": "ram",
    "name": "128 GB DDR5 RDIMM",
    "spec": "ECC · DDR5-4800",
    "gb": 128,
    "ddr": 5,
    "speed": 4800
  },
  "nvme960": {
    "kind": "drive",
    "name": "U.2 NVMe 0.96 TB",
    "spec": "2.5″ · PCIe ×4 · SSD",
    "tb": 0.96,
    "bus": "nvme",
    "w": 15
  },
  "nvme3840": {
    "kind": "drive",
    "name": "U.2 NVMe 3.84 TB",
    "spec": "2.5″ · PCIe ×4 · SSD",
    "tb": 3.84,
    "bus": "nvme",
    "w": 15
  },
  "nvme7680": {
    "kind": "drive",
    "name": "U.2 NVMe 7.68 TB",
    "spec": "2.5″ · PCIe ×4 · SSD",
    "tb": 7.68,
    "bus": "nvme",
    "w": 15
  },
  "sas960": {
    "kind": "drive",
    "name": "SAS 0.96 TB",
    "spec": "2.5″ · SAS · SSD",
    "tb": 0.96,
    "bus": "sas",
    "w": 10
  },
  "sas3840": {
    "kind": "drive",
    "name": "SAS 3.84 TB",
    "spec": "2.5″ · SAS · SSD",
    "tb": 3.84,
    "bus": "sas",
    "w": 10
  },
  "sas7680": {
    "kind": "drive",
    "name": "SAS 7.68 TB",
    "spec": "2.5″ · SAS · SSD",
    "tb": 7.68,
    "bus": "sas",
    "w": 10
  },
  "sw8": {
    "kind": "net",
    "name": "8-port Ethernet Switch",
    "spec": "8 × 10GbE · RJ45 · 1U",
    "ports": 8,
    "w": 35,
    "u": 1
  },
  "sw48": {
    "kind": "net",
    "name": "48-port Ethernet Switch",
    "spec": "48 × 10GbE · RJ45 · 1U",
    "ports": 48,
    "w": 130,
    "u": 1
  },
  "pdu8": {
    "kind": "power",
    "name": "PDU · 8 outlets",
    "spec": "8 × C13 · 1U",
    "ports": 8,
    "w": 0,
    "u": 1
  },
  "pdu16": {
    "kind": "power",
    "name": "PDU · 16 outlets",
    "spec": "16 × C13 · 1U",
    "ports": 16,
    "w": 0,
    "u": 1
  }
};
Object.assign(catalog, hardwareProfiles);

function modelName(key) {
  return catalog[key].name.replace(/^(ThinkSystem |Dell PowerEdge |HPE ProLiant )/, "");
}

function pcieName(server, gpu) {
  return "PCIe " + Math.min(server.gen, gpu.gen || 4) + ".0 ×" + gpu.lanes;
}

function installationOptions(key) {
  const part = catalog[key];
  const matches = Object.entries(catalog).filter(([, server]) => {
    if (server.kind !== "server") return false;
    if (part.kind === "gpu") return server.gpu.includes(key);
    if (part.kind === "cpu") return server.socket === part.socket;
    if (part.kind === "ram") return server.ddr === part.ddr;
    return false;
  });
  if (!matches.length) return "";
  return '<details class="guide"><summary>شاسی‌های قابل بررسی برای این قطعه (' + matches.length +
    ')</summary><div class="modelTags">' + matches.map(([id]) => btn("catalog." + id, modelName(id), "", "subbtn")).join("") +
    '</div><p class="smallNote">برای نصب سرور جدید، روی مدل کلیک کن. این فهرست بر اساس پروفایل GPU، سوکت یا نسل حافظه فیلتر شده است.</p></details>';
}

function chassisInfo(key) {
  const model = catalog[key];
  if (model.kind !== "server") return "";
  const cards = model.gpu.map(id => catalog[id].name.replace("NVIDIA ", "")).join(" · ");
  return '<div class="profileSummary">' + kv("سوکت و حافظه", model.socket + " · DDR" + model.ddr) +
    kv("رایزرهای آزمایشگاه", "PCIe Gen" + model.gen + " · " + model.slots.join(" / ")) +
    '<p class="muted" dir="ltr">' + cards + '</p><p class="smallNote">' + (model.note || "") +
    (model.slots[0] === "A" ? " جایگاه‌های A و B شناسه‌های شماتیک آزمایشگاه هستند." : "") + "</p></div>";
}
