# Rackform

Rackform is a Persian-language server room simulator for planning rack layouts, following Ethernet and power connections, checking hardware profiles, and comparing GPU data paths. The browser renders the diagrams and runs the calculations locally.

## Run locally

Use Docker Desktop on macOS (Intel or Apple silicon) or Windows with Linux containers. On Linux, install Docker Engine and the Docker Compose plugin. The official BusyBox image supports linux/amd64 and linux/arm64. Docker selects the image for the host automatically.

```sh
git clone https://github.com/saros-dev/rackform.git
cd rackform
docker compose up -d --build
docker compose ps
```

Open [Rackform on your computer](http://127.0.0.1:8080). Sign in to GitHub with an account that has access to the repository when cloning. The local app works independently of ChatGPT. Docker needs access to the base image on the first build.

If port 8080 is occupied, create a file named `.env` next to `compose.yaml` containing `RACKFORM_PORT=8090`, run the same Compose command again and open http://127.0.0.1:8090.

```sh
docker compose down
```

## راهنمای کار

- برای تمرین، از نمونه شروع کن یا در منوی «پروژه» یک اتاق خالی بساز. هر رک مختصات و بودجه توان مستقل دارد.
- مدل سرور را جست‌وجو کن، جایگاه آزاد را انتخاب کن و سخت‌افزار را از داخل شاسی تغییر بده. دو جایگاه GPU در هر پروفایل آموزشی نمایش داده می‌شود. در مدل‌های Dell و HPE نام‌های A و B فقط شناسه‌های آزمایشگاه هستند.
- در بخش «سیم‌کشی»، تجهیز و کابل را انتخاب کن. نام رک، یونیت و پورت هر دو سر کابل نمایش داده می‌شود. برای مشاهده مسیر فیزیکی، نمای پشت رک را باز کن.
- ظرفیت حافظه و دیسک از روی تعداد ماژول‌ها محاسبه می‌شود. برآورد زمان GPU از اندازه ورودی، توان محاسباتی، سرعت حافظه و عرض مؤثر PCIe استفاده می‌کند.
- برای انتقال طرح از نسخه آنلاین به نسخه محلی یا دستگاه دیگر، در منوی پروژه خروجی JSON بگیر و آن را در مقصد باز کن. ذخیره خودکار به مرورگر، نشانی و پورت وابسته است.

## Model scope

The catalog models a subset of documented hardware options. Chassis, bay and cable layouts are schematic. Check the linked manufacturer documents for the exact part number, riser, thermal restrictions, power cable and disk backplane before a physical installation. Power and performance estimates use assumptions shown in the simulator. The figures describe the model and do not represent measured results.

The bundled Arabic font license is included in [dist/fonts/LICENSE](dist/fonts/LICENSE).

