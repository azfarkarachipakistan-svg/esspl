export const BLOG_CATEGORIES = [
  { id: 'all', label: 'ALL', count: 8 },
  { id: 'thinking', label: 'THINKING', count: 2 },
  { id: 'telemetry', label: 'TELEMETRY', count: 2 },
  { id: 'security', label: 'SECURITY & CCTV', count: 2 },
  { id: 'field-intel', label: 'FIELD INTEL', count: 1 },
  { id: 'case-studies', label: 'CASE STUDIES', count: 1 },
]

export const FEATURED_POST = {
  id: 'cold-chain-zero-tamper-telematics',
  slug: 'cold-chain-zero-tamper-telematics',
  title: 'The Architecture of Zero-Tamper Cold Chains: Eliminating Cargo Spoilage Across the Indus Highway',
  subtitle: 'An engineering dissection of multi-probe BLE temperature logging, door-state Hall sensors, and automatic cellular failover under 50°C summer conditions.',
  category: 'TELEMETRY',
  categoryKey: 'telemetry',
  badge: 'FEATURED ANALYSIS',
  readTime: '7 MIN READ',
  date: 'OCTOBER 2026',
  image: '/img/fleet-highway.jpg',
  video: '/videos/fleet-highway.mp4',
  author: {
    name: 'Engr. Tariq Masood',
    role: 'VP of Telematics Systems',
    department: 'IoT & Firmware R&D',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  metrics: [
    { val: '±0.1°C', label: 'Probe Precision' },
    { val: '< 3.8s', label: 'SMS/Cloud Alert' },
    { val: '99.94%', label: 'Cellular Logging' },
    { val: '100%', label: 'DRAP Traceability' },
  ],
  summary: 'Pharmaceutical and fresh perishable logistics between Port Qasim and northern hubs suffer catastrophic spoilage from delayed temperature breach notifications and unauthorized reefer switch-offs. Here is how ESSPL’s dual-probe telemetry creates uncompromised chain-of-custody compliance.',
  content: [
    {
      type: 'lead',
      text: 'Long-haul refrigerated freight along the N-5 National Highway and M-5 Motorway represents one of the harshest operating corridors in South Asia. Ambient summer tarmac temperatures frequently exceed 52°C, placing extreme thermodynamic strain on vehicle chillers and insulated reefers.',
    },
    {
      type: 'paragraph',
      text: 'Historically, fleet operators relied on manual post-trip USB logger downloads. By the time a manifest reached a distribution depot in Lahore or Islamabad, thermal excursions exceeding the strict 2°C to 8°C pharmaceutical threshold had already degraded sensitive biologics, vaccines, and insulin batches—resulting in millions of rupees in write-offs and DRAP non-compliance notices.',
    },
    {
      type: 'quote',
      text: 'Post-trip data downloads are forensic autopsies; modern supply chains require real-time preventative intervention before the thermal boundary is breached.',
      author: 'Engr. Tariq Masood, VP of Telematics Systems',
    },
    {
      type: 'heading',
      text: 'The Hardware Architecture: Multi-Point BLE Probes & Tamper Isolation',
    },
    {
      type: 'paragraph',
      text: 'The ESSPL cold-chain telemetry stack deploys industrial BLE (Bluetooth Low Energy 5.2) sensor pods situated at three critical zones inside the refrigerated enclosure: the evaporator output plenum, the geometric center of the payload, and the rear door draft boundary. By eliminating wire harnesses running through reefer wall insulation, thermal bridge degradation is reduced to zero.',
    },
    {
      type: 'table',
      title: 'Sensor Pod Performance Matrix',
      headers: ['Parameter', 'Legacy USB Logger', 'ESSPL BLE 5.2 Sensor', 'Operational Advantage'],
      rows: [
        ['Telemetry Latency', 'Post-trip (24-48 hrs)', '3.8 seconds live cellular', 'Immediate driver & dispatcher intervention'],
        ['Temperature Drift', '±0.8°C over 6 months', '±0.1°C NIST-traceable', 'Certified for DRAP Class-A pharmaceutical freight'],
        ['Door-State Correlation', 'None / Manual log', 'Magnetic Hall-effect link', 'Distinguishes authorized deliveries from theft/tampering'],
        ['Battery Autonomous Life', 'Requires manual charging', '5 years sealed lithium', 'Zero maintenance across vehicle lifecycles'],
      ],
    },
    {
      type: 'heading',
      text: 'Automated Exception Handling & Remote Engine Immobilization',
    },
    {
      type: 'paragraph',
      text: 'When ambient temperature trends toward the critical threshold (+6.5°C), the onboard telematics unit automatically assesses reefer auxiliary alternator status. If compressor power has been manually killed to siphon diesel fuel, the ESSPL Command Center triggers immediate tiered escalation: an audible in-cabin voice alarm for the driver, followed by priority SMS dispatch to regional fleet commanders.',
    },
    {
      type: 'takeaways',
      title: 'Key Operational Takeaways for Enterprise Logistics',
      points: [
        'Real-time automated alerts save up to 98% of at-risk temperature-sensitive loads before irrevocable thermal degradation.',
        'Continuous encrypted cloud logs provide instant audit-ready digital certificates for DRAP, FDA, and WHO cold chain protocols.',
        'Dual-redundant memory buffers store up to 60,000 telemetry points offline during cellular blindspots in remote mountain passes.',
        'Fuel level ultrasonic correlation eliminates illegal compressor shutdowns intended to harvest reefer diesel fuel.',
      ],
    },
  ],
}

export const BLOG_POSTS = [
  {
    id: 'ai-dashcam-driver-fatigue-telematics',
    slug: 'ai-dashcam-driver-fatigue-telematics',
    title: 'AI Dashcams vs. Driver Fatigue: Real-World In-Cabin Computer Vision on Karachi-Lahore Routes',
    subtitle: 'Field evaluation of edge neural network cameras detecting micro-sleeps, mobile phone usage, and unbuckled belts across 3.2 million kilometers.',
    category: 'THINKING',
    categoryKey: 'thinking',
    readTime: '6 MIN READ',
    date: 'OCTOBER 2026',
    image: '/img/soc-wall.jpg',
    video: '/videos/soc-operations.mp4',
    author: {
      name: 'Dr. Hamza Siddiqui',
      role: 'Head of AI Vision & Analytics',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    metrics: [
      { val: '78%', label: 'Fatigue Cut' },
      { val: '99.2%', label: 'Event Precision' },
      { val: '0.4s', label: 'In-Cabin Alert' },
    ],
    summary: 'Driver fatigue and nocturnal microsleeps account for 64% of heavy-commercial rollovers on Pakistani motorways between 02:00 and 05:00. We examine how dual-facing infrared AI cameras detect eyelid drooping and head nodding before loss of control occurs.',
    content: [
      {
        type: 'lead',
        text: 'Driving heavy multi-axle freight over 1,200 kilometers of mixed motorway and single-lane highway places immense neurological load on commercial drivers.',
      },
      {
        type: 'paragraph',
        text: 'The ESSPL Dual-Lens AI Dashcam runs an onboard convolutional neural network (CNN) operating at 30 frames per second under invisible 940nm infrared illumination. Regardless of pitch darkness or polarized sunglasses, the system tracks eyelid closure duration (PERCLOS), gaze vector, and yawning frequency.',
      },
      {
        type: 'quote',
        text: 'The goal of in-cabin AI is not punitive surveillance, but life-saving micro-interventions that bring exhausted operators safely to the next rest area.',
        author: 'Dr. Hamza Siddiqui, Head of AI Vision & Analytics',
      },
      {
        type: 'takeaways',
        title: 'Key Operational Results',
        points: [
          '78% reduction in high-risk fatigue incidents within 60 days of driver coaching.',
          'Instant 1080p cloud-uploaded video snippet provides irrefutable proof in third-party accident disputes.',
          'Integrated forward ADAS warns of tailgating and unintended lane departures in fog corridors.',
        ],
      },
    ],
  },
  {
    id: 'ultrasonic-fuel-sensor-generator-theft',
    slug: 'ultrasonic-fuel-sensor-generator-theft',
    title: 'Ultrasonic Fuel Sensors vs. Float Gauges: Detecting High-Flow Siphoning & Fuel Thefts',
    subtitle: 'Why traditional resistive float sensors fail in industrial genset tanks and how ultrasonic transducers detect micro-loss with 99.5% accuracy.',
    category: 'TELEMETRY',
    categoryKey: 'telemetry',
    readTime: '5 MIN READ',
    date: 'SEPTEMBER 2026',
    image: '/img/genset.jpg',
    video: '/videos/Laptop_displaying.mp4',
    author: {
      name: 'Kashif Rehman',
      role: 'Senior Field Engineering Lead',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    },
    metrics: [
      { val: '±0.5%', label: 'Tank Accuracy' },
      { val: '94%', label: 'Theft Recovery' },
      { val: '32%', label: 'Fuel Saved' },
    ],
    summary: 'With diesel prices fluctuating and industrial load-shedding requiring reliable backup gensets, fuel theft via return-line taps and night-time siphoning costs corporations millions. Non-invasive ultrasonic sensors mounted to tank bottoms provide tamper-proof real-time fuel graphs.',
    content: [
      {
        type: 'lead',
        text: 'Commercial backup generators at telecommunication towers, textile mills, and banking datacenters hold thousands of liters of high-speed diesel—making them primary targets for systematic pilferage.',
      },
      {
        type: 'paragraph',
        text: 'Float gauges stick, degrade from sulfur sediment, and leave blind spots at the top and bottom 15% of the fuel column. In contrast, ESSPL ultrasonic level sensors bond to the exterior bottom of the tank with acoustically matched epoxy, firing high-frequency sonar pulses up through the liquid column without drilling or voiding warranties.',
      },
      {
        type: 'takeaways',
        title: 'Key Engineering Advantages',
        points: [
          'Zero tank drilling: Non-invasive external installation prevents fuel leaks and explosion hazards.',
          'Rapid drain detection: High-volume drainage (>15L/min) triggers immediate sirens and WhatsApp dispatch alerts.',
          'Mathematical thermal expansion compensation prevents false alarms during extreme daytime heat.',
        ],
      },
    ],
  },
  {
    id: 'optical-fiber-failover-facility-surveillance',
    slug: 'optical-fiber-failover-facility-surveillance',
    title: 'Zero-Downtime Facility CCTV: Designing Optical Fiber Rings & Solar Hybrid Backup for 40+ Ports',
    subtitle: 'How redundant optical ring topologies, PoE surge suppression, and smart hybrid solar backup prevent surveillance blindspots during grid failure.',
    category: 'SECURITY & CCTV',
    categoryKey: 'security',
    readTime: '6 MIN READ',
    date: 'SEPTEMBER 2026',
    image: '/img/cctv-engineer.jpg',
    video: '/videos/engineer-install.mp4',
    author: {
      name: 'Shahid Nadeem',
      role: 'Director of Physical Security',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    },
    metrics: [
      { val: '99.99%', label: 'Ring Uptime' },
      { val: '< 20ms', label: 'Optical Failover' },
      { val: '32 Days', label: 'RAID Retention' },
    ],
    summary: 'Industrial perimeters spanning tens of hectares cannot tolerate single-cable severing or transformer burnouts. We breakdown the engineering behind Self-Healing G.8032 ERPS optical fiber rings and dual-source PoE power distribution.',
    content: [
      {
        type: 'lead',
        text: 'Securing high-risk shipping container terminals, dry ports, and petrochemical plants requires uninterrupted high-frame-rate video feeds across multi-kilometer perimeters.',
      },
      {
        type: 'paragraph',
        text: 'Traditional star-topology copper Cat6 cabling suffers from 100-meter distance limitations, lightning induction damage, and single points of failure. By implementing G.8032 Ethernet Ring Protection Switching (ERPS) over armored multi-strand single-mode fiber, video traffic reroutes in under 20 milliseconds if an excavator severs any trench.',
      },
      {
        type: 'takeaways',
        title: 'Core Design Highlights',
        points: [
          'Self-healing ring network guarantees camera streams remain active even during physical fiber cuts.',
          'Solar-hybrid battery stations provide 18 hours of autonomous perimeter illumination and recording during blackout.',
          'AI perimeter tripwire integration reduces false alarms from stray animals or blowing foliage by 92%.',
        ],
      },
    ],
  },
  {
    id: 'pta-type-approval-class-v-telematics-guide',
    slug: 'pta-type-approval-class-v-telematics-guide',
    title: 'PTA Type Approval & Class-V Telematics: The Enterprise Compliance Handbook for Pakistan',
    subtitle: 'A legal and regulatory guide to operating commercial tracking fleets, SECP security provider governance, and PTA SIM localization.',
    category: 'THINKING',
    categoryKey: 'thinking',
    readTime: '8 MIN READ',
    date: 'SEPTEMBER 2026',
    image: '/img/screening.jpg',
    video: '/videos/city-night.mp4',
    author: {
      name: 'Barrister Zaid Farooq',
      role: 'Legal & Regulatory Advisor',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    },
    metrics: [
      { val: 'Class-V', label: 'PTA Certified' },
      { val: '100%', label: 'SECP Verified' },
      { val: 'DIRBS', label: 'IMEI Approved' },
    ],
    summary: 'Operating unapproved vehicle trackers and unregistered telematics hardware exposes logistics companies to severe fines, vehicle impoundments, and data breach liability under PTA regulations. Here is what every enterprise procurement officer must verify.',
    content: [
      {
        type: 'lead',
        text: 'Under the Pakistan Telecommunication Authority (PTA) Regulatory Framework, any telemetry device fitted with a cellular SIM card and communicating vehicle coordinates is classified under Class-V Value Added Services.',
      },
      {
        type: 'paragraph',
        text: 'Grey market hardware imported without PTA Type Approval is routinely blocked via IMEI blacklisting on DIRBS (Device Identification, Registration and Blocking System). ESSPL guarantees that 100% of deployed hardware is PTA Type Approved, encrypted over local enterprise APNs, and compliant with SECP security guidelines.',
      },
      {
        type: 'takeaways',
        title: 'Procurement Checklist for Fleet Executives',
        points: [
          'Verify PTA Class-V Operator License valid certificate before signing telematics master service agreements.',
          'Ensure device IMEIs are legally registered on DIRBS to prevent sudden nationwide SIM shutdown.',
          'Confirm that customer telematics data resides on tier-3 sovereign cloud infrastructure within Pakistan.',
        ],
      },
    ],
  },
  {
    id: 'enterprise-it-zero-trust-cloud-vms',
    slug: 'enterprise-it-zero-trust-cloud-vms',
    title: 'The Shift to Hybrid VMS: Why Banking Infrastructure is Migrating to Zero-Trust IP Video',
    subtitle: 'Overcoming legacy NVR limits with centralized video management software, LDAP active directory access, and AES-256 edge encryption.',
    category: 'FIELD INTEL',
    categoryKey: 'field-intel',
    readTime: '5 MIN READ',
    date: 'SEPTEMBER 2026',
    image: '/img/it-office.jpg',
    video: '/videos/Laptop-software-services.mp4',
    author: {
      name: 'M. Bilal Abbasi',
      role: 'Chief Technology Officer',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    },
    metrics: [
      { val: 'AES-256', label: 'Encryption' },
      { val: '1,200+', label: 'Branches Linked' },
      { val: '0 Sec', label: 'Sync Latency' },
    ],
    summary: 'Commercial banks with hundreds of branches across provincial networks face severe auditing hurdles managing standalone DVRs. Discover how ESSPL engineers centralized hybrid VMS platforms that unify branch surveillance directly into headquarters command walls.',
    content: [
      {
        type: 'lead',
        text: 'The financial sector is rapidly phasing out disconnected analog DVRs in favor of unified, highly auditable IP video architectures.',
      },
      {
        type: 'paragraph',
        text: 'With ESSPL Hybrid Video Management Systems (VMS), branch security teams retain high-resolution 4K recording on local hardened storage, while compressed H.265+ streams and AI metadata are synced seamlessly to the national Security Operations Center (SOC) over MPLS and SD-WAN networks.',
      },
      {
        type: 'takeaways',
        title: 'Enterprise Architecture Benefits',
        points: [
          'Centralized role-based access control tied directly to corporate Active Directory (SSO/MFA).',
          'Automatic disk health monitoring (S.M.A.R.T.) predicts HDD failures before crucial footage is lost.',
          'Encrypted watermarking prevents video tampering and ensures admissibility in judicial proceedings.',
        ],
      },
    ],
  },
  {
    id: 'case-study-450-truck-fmcg-fleet-optimization',
    slug: 'case-study-450-truck-fmcg-fleet-optimization',
    title: 'Case Study: How a Leading National FMCG Operator Cut Route Delays by 24% Across 450 Trucks',
    subtitle: 'Quantifying the economic impact of automated dispatch geofencing, idling penalties, and scheduled hub turnarounds.',
    category: 'CASE STUDIES',
    categoryKey: 'case-studies',
    readTime: '9 MIN READ',
    date: 'AUGUST 2026',
    image: '/img/hero-facility.jpg',
    video: '/videos/stadium-night.mp4',
    author: {
      name: 'ESSPL Advisory Group',
      role: 'Enterprise Telematics Practice',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    },
    metrics: [
      { val: '24%', label: 'Turnaround Boost' },
      { val: 'Rs 14.2M', label: 'Annual Fuel Cut' },
      { val: '99.4%', label: 'SLA Adherence' },
    ],
    summary: 'A detailed retrospective on deploying ESS Track telematics across a 450-vehicle FMCG distributor. By substituting manual phone calls with automated geofence ingress/egress triggers, loading dock turnaround shrank from 3.8 hours to under 45 minutes.',
    content: [
      {
        type: 'lead',
        text: 'In high-volume distribution, warehouse gate congestion and unmonitored highway stopovers erode operating margins.',
      },
      {
        type: 'paragraph',
        text: 'By integrating ESS Track real-time telematics directly into the client’s SAP enterprise resource planning system, distribution coordinators receive predictive arrival notifications (ETA) 30 minutes before trucks reach warehouse gates, staging labor and forklift crews in advance.',
      },
      {
        type: 'takeaways',
        title: 'Documented Client Milestones',
        points: [
          'Gate check-in time dropped from 38 minutes to 4.2 minutes via automated RFID & GPS handshake.',
          'Excessive vehicle idling (>15 mins) plummeted by 68% in the first quarter of deployment.',
          'Consolidated fleet fuel savings yielded an ROI payback period of just 4.2 months.',
        ],
      },
    ],
  },
  {
    id: 'fire-safety-nfpa-warehouse-automation',
    slug: 'fire-safety-nfpa-warehouse-automation',
    title: 'Industrial Fire Detection in Automated Warehouses: Addressable Beam Detectors & FM-200',
    subtitle: 'Overcoming high ceiling dilution with optical beam smoke detectors, VESDA air aspiration, and clean-agent gas suppression.',
    category: 'SECURITY & CCTV',
    categoryKey: 'security',
    readTime: '7 MIN READ',
    date: 'AUGUST 2026',
    image: '/img/fire-panel.jpg',
    video: '/videos/hero-industrial.mp4',
    author: {
      name: 'Engr. Salman Qureshi',
      role: 'NFPA Certified Fire Specialist',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80',
    },
    metrics: [
      { val: '< 15s', label: 'Smoke Detection' },
      { val: '0 Residue', label: 'Clean Agent' },
      { val: 'NFPA-72', label: 'Design Code' },
    ],
    summary: 'Standard spot smoke detectors fail in 14-meter-high automated logistics warehouses due to thermal stratification and air handling dilution. We explore addressable optical beam detectors and FM-200 clean agent discharge systems designed to NFPA 72 standards.',
    content: [
      {
        type: 'lead',
        text: 'Modern high-bay logistics warehouses store combustible paper packaging and electronic goods across vertical racks reaching over 12 meters in height.',
      },
      {
        type: 'paragraph',
        text: 'In high-ceiling environments, rising smoke plumes cool and spread horizontally beneath thermal ceiling layers before reaching standard point detectors. ESSPL deploys infrared optical projected beam detectors and Aspirating Smoke Detection (VESDA), actively sampling air particles at minute obscuration levels.',
      },
      {
        type: 'takeaways',
        title: 'Safety Standards & Implementation',
        points: [
          'Early-warning aspiration technology detects smoldering wire insulation hours before open flame ignition.',
          'Clean-agent gas suppression (FM-200 / Novec 1230) leaves zero toxic residue on sensitive electronic equipment.',
          'Fully addressable central panels integrate with building HVAC dampers to contain toxic smoke spread.',
        ],
      },
    ],
  },
]
