# Rackform

Rackform is an interactive server room simulator for planning rack layouts, tracing Ethernet and power cables, and evaluating hardware configurations before working with physical equipment. The Python standard-library service owns the hardware catalog, compatibility rules, cable validation, power calculations, and GPU performance estimates. JavaScript renders the interactive interface.

![Rackform design workspace with three equipment racks in isometric view](docs/images/rack-layout.jpg)

## What you can do

| Workspace | Capabilities |
| --- | --- |
| **Design** | Place 24U and 42U racks on a floor plan, set per-rack power budgets, and mount servers, switches, and PDUs in available rack units. Zoom and pan between the floor plan, isometric view, rack elevations, and chassis interiors. |
| **Hardware** | Browse 59 equipment and component profiles, including 14 server models, 10 GPUs, and 11 CPUs. Check modeled compatibility for sockets, memory, PCIe risers, GPU power, and storage backplanes. |
| **Cabling** | Connect ports, filter Ethernet and power cables, and trace each endpoint by rack, rack unit, device, and port. Select an endpoint to highlight its route in the rear rack view. |
| **Performance** | Compare GPUs, PCIe link configurations, and serial versus overlapped execution for compute-bound and transfer-bound workloads. Inspect the modeled transfer time, kernel time, and bottleneck. |

## Run locally

Install Git and either Docker Desktop on macOS or Windows, or Docker Engine with the Compose plugin on Linux. Use Linux containers on Windows. The container uses a multi-architecture Python Alpine image for Intel/AMD and ARM64 hosts, including Apple silicon.

```sh
git clone https://github.com/saros-dev/rackform.git
cd rackform
docker compose up -d --build
docker compose ps
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Cloning the private repository requires GitHub access. Compose binds the service to localhost. The first build needs access to the base image registry.

If port 8080 is occupied, create a `.env` file next to `compose.yaml` with `RACKFORM_PORT=8090`, rerun the Compose command, and open [http://127.0.0.1:8090](http://127.0.0.1:8090). Stop the service with `docker compose down`.

## Trace a cable in the sample lab

1. Open **Cabling**. Select the server at **RACK-01 · U34**, then choose the connection from **NIC2** to **ETH24**.
2. Check both endpoints on the cable card. Select the destination to open the rear of **RACK-02** and highlight the connected switch port.
3. Use **Cable details** to return to the same connection. Select **Power only** to inspect PSU-to-PDU connections.

![Cable map showing the selected NIC2 to ETH24 network link and a separate PSU-to-PDU connection](docs/images/cable-map.jpg)

The header controls switch between **English and Persian** and between **dark and light themes**. The browser remembers both settings. Use **Project → Create an empty room** to start a new design. Export and import the project JSON to move a design between browsers or between local and hosted instances. Browser autosave is specific to the origin and browser profile.

## Simulation scope

Chassis, internal slots, and cable routes are schematic. Profiles model a subset of each manufacturer's configurations. Use the manufacturer references shown in the catalog to confirm exact part numbers, risers, thermal limits, power kits, and backplanes for a physical installation.

The performance workspace estimates copy time from the effective PCIe link and kernel time from compute and memory throughput assumptions. It compares modeled batch times. The power totals are estimates based on the configured parts and the chassis allowance.

## Project structure

| Path | Purpose |
| --- | --- |
| `backend/catalog.json`, `backend/engine.py` | Extensible hardware catalog and domain calculations |
| `backend/server.py` | Standard-library HTTP API and static file server |
| `dist/api.js`, `dist/model.js`, `dist/hardware.js` | Python API adapter and browser views, including a static-preview fallback |
| `dist/wiring.js`, `dist/rear-panel.js` | Cable map, endpoint selection, and rear rack rendering |
| `dist/english.js`, `dist/preferences.js` | English labels and browser preferences |
| `Dockerfile`, `compose.yaml` | Local container runtime and service configuration |

The bundled Persian font is distributed under its [included license](dist/fonts/LICENSE).

## Extend the engine

Edit `backend/catalog.json` to add hardware. Each server profile defines a CPU socket, DDR generation, PCIe generation, supported GPU keys, and modeled riser slots. Edit `backend/engine.py` for domain rules. The API serves `GET /api/catalog` and accepts JSON at `POST /api/compatibility`, `/api/link`, `/api/power`, and `/api/performance`. The Dockerized UI uses the Python responses for these calculations. The static hosted preview retains its bundled browser rules and catalog.
