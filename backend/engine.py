"""Rackform domain rules. The catalog is data and may be extended without editing UI code."""
import json
from pathlib import Path

CATALOG = json.loads((Path(__file__).parent / 'catalog.json').read_text())


def power(device):
    model = CATALOG[device['key']]
    if model['kind'] != 'server':
        return model.get('w', 0)
    return (2 * CATALOG[device['cpu']]['w'] + device['dimms'] * 6 + 100
            + device.get('drives', 0) * CATALOG[device['drive']]['w']
            + sum(CATALOG[card['key']]['w'] for card in device['gpus']))


def compatibility(device):
    model = CATALOG[device['key']]
    if model['kind'] != 'server':
        return []
    errors = []
    cpu = CATALOG.get(device.get('cpu'), {})
    ram = CATALOG.get(device.get('ram'), {})
    drive = CATALOG.get(device.get('drive'), {})
    if cpu.get('socket') != model['socket']:
        errors.append('سوکت پردازنده با ' + model['socket'] + ' شاسی مطابقت ندارد.')
    if ram.get('ddr') != model['ddr']:
        errors.append('این برد به RDIMM نسل DDR' + str(model['ddr']) + ' نیاز دارد.')
    if device.get('drives') and device.get('backplane') != drive.get('bus'):
        errors.append('رابط دیسک با بک‌پلین انتخابی شاسی هماهنگ نیست.')
    cards = device.get('gpus', [])
    if cards and not device.get('kit'):
        errors.append('برای این پروفایل، رایزر و کیت خنک‌کاری GPU باید فعال باشند.')
    if len({card['key'] for card in cards}) > 1:
        errors.append('در این پروفایل کارت‌های نصب‌شده باید هم‌مدل باشند.')
    if len({str(card['slot']) for card in cards}) != len(cards):
        errors.append('این اسلات قبلاً اشغال شده است.')
    for card in cards:
        gpu = CATALOG.get(card['key'], {})
        if model['u'] == 1 and (gpu.get('width', 1) > 1 or card['key'] == 'a10'):
            errors.append('رایزر کم‌ارتفاع این شاسی فقط کارت تک‌اسلات می‌پذیرد.')
        if card['key'] not in model['gpu']:
            errors.append(gpu.get('name', card['key']) + ' در فهرست پشتیبانی این پروفایل نیست.')
        if card['slot'] not in model['slots']:
            errors.append('اسلات انتخابی در رایزر مدل‌شده موجود نیست.')
    if power(device) > device.get('psu', 0):
        errors.append('بار برآوردی از ظرفیت یک PSU در حالت افزونه بیشتر است.')
    return list(dict.fromkeys(errors))


def performance(key, mode, workload, efficiency=.75, path='4x16'):
    gpu = CATALOG[key]
    if gpu['kind'] != 'gpu' or mode not in ('serial', 'overlap') or workload not in ('compute', 'transfer'):
        raise ValueError('Invalid benchmark configuration')
    host_gen, lanes = (int(value) for value in path.split('x'))
    if host_gen not in (3, 4, 5) or lanes not in (4, 8, 16) or not 0 < efficiency <= 1:
        raise ValueError('Invalid PCIe link or efficiency')
    active_lanes = min(gpu['lanes'], lanes)
    generation = min(host_gen, gpu.get('gen', 4))
    input_gb, operations, memory_gb = (.25, 8, 6) if workload == 'compute' else (4, .25, 16)
    link_bandwidth = {3: 8, 4: 16, 5: 32}[generation] * 128 / 130 / 8 * active_lanes * efficiency
    copy = input_gb / link_bandwidth
    kernel = max(operations / (gpu['fp'] * efficiency), memory_gb / (gpu['bw'] * efficiency))
    return dict(gen=generation, activeLanes=active_lanes,
                ms=1000 * (max(copy, kernel) if mode == 'overlap' else copy + kernel),
                copy=copy * 1000, kernel=kernel * 1000, linkBW=link_bandwidth,
                gb=input_gb, tf=operations, bytes=memory_gb)


def endpoints(device, cable_type, source):
    model = CATALOG[device['key']]
    kind = model['kind']
    if source:
        if cable_type == 'net' and kind == 'net':
            return ['UP1', 'UP2']
        if cable_type == 'net' and kind == 'server':
            return ['NIC1', 'NIC2', 'BMC']
        if cable_type == 'power' and kind in ('server', 'net'):
            return ['PSU1'] if kind == 'net' else ['PSU1', 'PSU2']
    elif cable_type == 'net' and kind == 'net' or cable_type == 'power' and kind == 'power':
        return [('ETH' if cable_type == 'net' else 'OUT') + str(i + 1)
                for i in range(model.get('ports', 24 if cable_type == 'net' else 12))]
    return []


def link_error(lab, link):
    devices = {d['id']: d for rack in lab['racks'] for d in rack['devices']}
    source, target = devices.get(link.get('from')), devices.get(link.get('to'))
    if link.get('from') == link.get('to'):
        return 'دو سر کابل را به دو تجهیز متفاوت وصل کن.'
    if (not source or not target or link.get('port') not in endpoints(source, link.get('type'), True)
            or link.get('dest') not in endpoints(target, link.get('type'), False)):
        return 'نوع یا نقش درگاه‌ها با هم سازگار نیست.'
    if any((v['from'], v['port']) == (link['from'], link['port'])
           or (v['to'], v['dest']) == (link['to'], link['dest']) for v in lab['links']):
        return 'این درگاه قبلاً به کابل دیگری متصل شده است.'
    return ''
