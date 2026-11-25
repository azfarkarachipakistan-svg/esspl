export const CORP = {
  name: 'Electronic Safety & Security (PVT) Ltd',
  short: 'ESSPL',
  address: 'Suite 201, Kawish Crown, Block 6, PECHS, Main Shahrah-e-Faisal, Karachi, Pakistan',
  phones: ['+92 21 34330887', '+92 21 34330888', '+92 21 34330889'],
  dispatch: ['0333-7498240', '0334-2011104', '0331-8916120'],
  emails: { info: 'info@esspl.com.pk', contact: 'contact@esspl.com.pk', jobs: 'jobs@esspl.com.pk' },
  whatsapp: 'https://wa.me/923337498240',
  portalUrl: 'https://esstrack.esspl.com.pk/login',
};

export const NAV = [
  {
    label: 'Solutions',
    to: '/solutions',
    mega: [
      {
        h: 'Physical Security',
        items: [
          { t: 'CCTV Engineering', d: 'Dahua IP & analog design, install, AMC', to: '/solutions#physical' },
          { t: 'Intrusion & Burglar Alarms', d: 'Zoned panels, sensors & sirens', to: '/solutions#physical' },
          { t: 'Walk-Through Gates & Screening', d: 'ESF-500 multi-zone DFMD', to: '/solutions#physical' },
          { t: 'Guard Patrol Verification', d: 'Electronic tour & checkpoint proof', to: '/solutions#physical' },
        ],
      },
      {
        h: 'Telematics & IoT',
        items: [
          { t: 'ESS Fleet Telematics', d: 'Live GPS, geofence, speed & tamper', to: '/solutions#fleet' },
          { t: 'Generator & Fuel Telematics', d: 'Ultrasonic level, theft alerts', to: '/solutions#fuel' },
          { t: 'Stolen Vehicle Recovery', d: '24/7 dispatch-led recovery ops', to: '/solutions#fleet' },
          { t: 'ESS Track Mobile Apps', d: 'iOS & Android fleet command', to: '/solutions#fleet' },
        ],
      },
      {
        h: 'Fire & Life Safety',
        items: [
          { t: 'Fire Detection & Alarms', d: 'Addressable panels, NFPA design', to: '/solutions#fire' },
          { t: 'Suppression Systems', d: 'Cylinders, hydrants & clean agents', to: '/solutions#fire' },
          { t: 'Fire Risk Audits', d: 'Physical survey & hazard mapping', to: '/solutions#fire' },
          { t: 'Extinguisher Supply & Refill', d: 'Certified refilling & maintenance', to: '/solutions#fire' },
        ],
      },
      {
        h: 'Enterprise IT & Software',
        items: [
          { t: 'Managed IT Infrastructure', d: 'Outsourced NOC, workstation & server AMC', to: '/it-consultancy#managed-it' },
          { t: 'Custom Software & Portals', d: 'Tailored B2B web applications & APIs', to: '/it-consultancy#software-house' },
          { t: 'Enterprise ERP Solutions', d: 'Warehouse inventory, supply chain & HR', to: '/it-consultancy#erp' },
          { t: 'Cloud & Database Services', d: 'Virtualization, PostgreSQL, automated backups', to: '/it-consultancy#cloud-db' },
        ],
      },
    ],
  },
  {
    label: 'Products',
    to: '/products',
    mega: [
      {
        h: 'CCTV Cameras',
        items: [
          { t: 'Network Bullet Cameras', d: '2MP to 5MP IR weatherproof bullets', to: '/products?cat=cams' },
          { t: 'Vandal-Proof Domes', d: 'IK10 impact resistance for retail & lobbies', to: '/products?cat=cams' },
          { t: 'PTZ Speed Domes', d: '360° perimeter optical tracking', to: '/products?cat=cams' },
        ],
      },
      {
        h: 'NVR & Storage',
        items: [
          { t: '4K Compact PoE NVR', d: 'Plug-and-play IP camera recording', to: '/products?cat=recorders' },
          { t: 'Penta-brid XVR Systems', d: 'Hybrid analog & IP surveillance sync', to: '/products?cat=recorders' },
          { t: 'Surveillance Hard Drives', d: '24/7 heavy write workload SATA bays', to: '/products?cat=recorders' },
        ],
      },
      {
        h: 'PoE & Network',
        items: [
          { t: 'Gigabit Desktop Switches', d: '5 to 8 port high-throughput switches', to: '/products?cat=network' },
          { t: 'Long-Distance PoE', d: 'Up to 250m CCTV transmission mode', to: '/products?cat=network' },
          { t: 'Industrial Optical Fiber', d: 'Backbone cabling for campus CCTV', to: '/products?cat=network' },
        ],
      },
      {
        h: 'Access & Screening',
        items: [
          { t: 'Walk-Through DFMD Gates', d: 'ESF-500 multi-zone perimeter screening', to: '/products?cat=screening' },
          { t: 'Multi-Biometric Terminals', d: 'ZKTeco uFace facial & fingerprint match', to: '/products?cat=access' },
          { t: 'Handheld Metal Detectors', d: 'High-sensitivity secondary screening wands', to: '/products?cat=screening' },
        ],
      },
    ],
  },
  { label: 'Blog', to: '/blog' },
  {
    label: 'About',
    to: '/about',
    sub: [
      { t: 'Company', d: '10+ years securing Pakistani enterprise & leadership overview', to: '/about' },
      { t: 'Careers', d: 'Open engineering, telematics & software positions', to: '/careers', highlight: true, badge: 'Hiring' },
      { t: 'Why Choose ESSPL', d: 'Direct engineers, 100% warranty & PSL track record', to: '/about#why' },
      { t: 'Command Center & Contact', d: 'Main Shahrah-e-Faisal HQ & 24/7 emergency dispatch', to: '/contact' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const PRODUCTS = [
  { cat: 'cams', catLabel: 'CCTV Cameras', brand: 'Dahua', model: 'DH-IPC-HFW1230S', name: '2MP IR Bullet Network Camera',
    img: './img/products/bullet-camera.jpg',
    specs: ['2MP 1/2.8" CMOS · 1920×1080 @25fps', '2.8mm fixed lens · 30m Smart IR', 'IP67 weatherproof · PoE 802.3af', 'H.265 · ONVIF Profile S'] },
  { cat: 'cams', catLabel: 'CCTV Cameras', brand: 'Dahua', model: 'DH-IPC-HFW1431S', name: '4MP IR Bullet Network Camera',
    img: './img/products/bullet-camera.jpg',
    specs: ['4MP · 2560×1440 @20fps', '2.8mm lens · 30m IR range', 'IP67 · PoE', 'H.265 triple-stream'] },
  { cat: 'cams', catLabel: 'CCTV Cameras', brand: 'Dahua', model: 'DH-IPC-HFW1531S', name: '5MP IR Bullet Network Camera',
    img: './img/products/bullet-camera.jpg',
    specs: ['5MP · 2880×1620 resolution', '2.8mm lens · 30m IR', 'IP67 weatherproof', 'PoE · ROI encoding'] },
  { cat: 'cams', catLabel: 'CCTV Cameras', brand: 'Dahua', model: 'DH-IPC-HDBW1230E-S', name: '2MP Vandal-Proof Dome Camera',
    img: './img/products/dome-camera.jpg',
    specs: ['IK10 vandal resistance · IP67', '2.8mm fixed lens · 30m IR', '2MP @25fps · PoE', 'Ideal for lobbies & retail'] },
  { cat: 'recorders', catLabel: 'NVR / XVR', brand: 'Dahua', model: 'DH-XVR1A04', name: '4-Channel Penta-brid XVR',
    img: './img/products/nvr-recorder.jpg',
    specs: ['4ch analog + 1ch IP', 'H.265 dual-stream', '1× SATA HDD bay', 'HDMI / VGA output'] },
  { cat: 'recorders', catLabel: 'NVR / XVR', brand: 'Dahua', model: 'DHI-NVR2104HS-P-4KS2', name: '4K Compact PoE NVR',
    img: './img/products/nvr-recorder.jpg',
    specs: ['4ch built-in PoE', '4K decoding · H.265', '1× HDD bay', 'Plug-and-play IP setup'] },
  { cat: 'network', catLabel: 'PoE Switches', brand: 'Dahua', model: 'DH-SG1005D', name: '5-Port Gigabit Desktop Switch',
    img: './img/products/poe-switch.jpg',
    specs: ['5× 10/100/1000 Mbps', 'Plug-and-play · metal housing', 'Desktop / wall mount', 'For small NVR setups'] },
  { cat: 'network', catLabel: 'PoE Switches', brand: 'Dahua', model: 'DH-PFS3106-4P-60', name: '4-Port Long-Distance PoE Switch',
    img: './img/products/poe-switch.jpg',
    specs: ['4× PoE + 2× uplink', '60W total PoE budget', '250m long-distance mode', 'CCTV-optimized QoS'] },
  { cat: 'access', catLabel: 'Biometrics & Access', brand: 'ZKTeco', model: 'uFace302', name: 'Multi-Biometric Time & Access Terminal',
    img: './img/products/biometric-terminal.jpg',
    specs: ['Face + fingerprint + RFID card', '<1s verification · 3,000 faces', 'TCP/IP · USB · Wi-Fi', 'Attendance + door access'] },
  { cat: 'screening', catLabel: 'Screening & Gates', brand: 'ESS', model: 'ESF-500', name: 'Multi-Zone Walk-Through Gate',
    img: './img/products/walkthrough-gate.jpg',
    specs: ['6–33 overlapping detection zones', 'Audible + LED zone alarms', 'Per-zone sensitivity presets', '~60 persons/min throughput'] },
  { cat: 'screening', catLabel: 'Screening & Gates', brand: 'Garrett-class', model: 'MD-3003B1', name: 'Super Scanner Handheld Wand',
    img: './img/products/handheld-wand.jpg',
    specs: ['High-sensitivity metal detection', 'Audio + vibration + LED alert', 'Rechargeable · holster included', 'Event & gate secondary screening'] },
];

export function getProductImage(p) {
  if (p?.img) return p.img
  if (p?.image_url) return p.image_url
  const text = `${p?.model || ''} ${p?.name || ''} ${p?.cat || ''}`.toLowerCase()
  if (text.includes('dome') || text.includes('hdbw')) return './img/products/dome-camera.jpg'
  if (text.includes('cams') || text.includes('camera') || text.includes('ipc')) return './img/products/bullet-camera.jpg'
  if (text.includes('recorders') || text.includes('nvr') || text.includes('xvr')) return './img/products/nvr-recorder.jpg'
  if (text.includes('network') || text.includes('switch') || text.includes('poe')) return './img/products/poe-switch.jpg'
  if (text.includes('access') || text.includes('uface') || text.includes('biometric')) return './img/products/biometric-terminal.jpg'
  if (text.includes('wand') || text.includes('3003') || text.includes('handheld')) return './img/products/handheld-wand.jpg'
  if (text.includes('screening') || text.includes('gate') || text.includes('esf')) return './img/products/walkthrough-gate.jpg'
  return './img/products/bullet-camera.jpg'
}

export const TESTIMONIALS = [
  { q: 'We recovered a stolen prime mover within six hours of the alert. The SOC stayed on the line until handover. That is why our entire fleet is on ESS Track.', n: 'Muhammad Khan', r: 'Logistics Director, Karachi freight operator' },
  { q: 'Eleven branches, one attendance dashboard. The uFace terminals ended buddy-punching in the first month — payroll reconciliation takes hours now, not days.', n: 'Huma Qureshi', r: 'HR Manager, multi-branch retail' },
  { q: 'Their engineers surveyed the plant, flagged fire risks we had missed for years, and brought the facility up to code. The audit report alone was worth it.', n: 'Adnan Ahmed', r: 'Facility Head, manufacturing' },
  { q: 'A camera failed on a Friday night. By Saturday morning the replacement was installed — the swap-out SLA they promised, delivered without a follow-up call.', n: 'Abdul Hadi', r: 'Administrator, educational campus' },
  { q: 'Fuel theft was our open secret. After the ultrasonic sensors went in, unexplained drops stopped in week one. Reports now match our challans to the litre.', n: 'Sana Ibrahim', r: 'Operations Manager, fuel & power' },
];

export const TICKER = [
  ['KHI-4471', 'geofence breach contained', 'warn'],
  ['PSL venue sweep', '214 cameras online', 'up'],
  ['Fuel theft alert', 'Site 12, 02:14 — SMS + SOC call sent', 'warn'],
  ['Managed CCTV rental', 'from PKR 14,999/mo', 'up'],
  ['Dispatch TAT', '< 15 min average', 'up'],
  ['PTA licence', 'verified · SECP registered', 'up'],
];

export const FILTERS = [
  { v: 'all', l: 'All hardware' },
  { v: 'cams', l: 'CCTV Cameras' },
  { v: 'recorders', l: 'NVR / XVR' },
  { v: 'network', l: 'PoE Switches' },
  { v: 'screening', l: 'Screening & Gates' },
  { v: 'access', l: 'Biometrics & Access' },
];
