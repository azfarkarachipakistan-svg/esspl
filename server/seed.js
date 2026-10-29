import bcrypt from 'bcryptjs'
import { db, initDatabase } from './db.js'
import { CORP, PRODUCTS, TESTIMONIALS, TICKER } from '../src/data/site.js'
import { journalStories } from '../src/data/journalData.js'

initDatabase()

export function runSeed() {
  console.log('--- Commencing Database Seed ---')

  // 1. Seed Super Admin User
  const checkUser = db.prepare('SELECT id FROM users WHERE username = ?').get('admin')
  if (!checkUser) {
    const salt = bcrypt.genSaltSync(10)
    const passwordHash = bcrypt.hashSync('esspl@2026', salt)
    db.prepare(`
      INSERT INTO users (id, username, password_hash, email, role)
      VALUES (?, ?, ?, ?, ?)
    `).run('usr_admin_01', 'admin', passwordHash, 'admin@esspl.com.pk', 'superadmin')
    console.log('✓ Seeded default superadmin: admin / esspl@2026')
  }

  // 2. Seed Pages
  const pages = [
    { id: 'pg_home', slug: 'home', title: 'Home — Securing Pakistan’s Enterprise', meta: 'ESSPL integrated physical security, telematics and fire systems.', order: 1 },
    { id: 'pg_solutions', slug: 'solutions', title: 'Solutions — Integrated Engineering', meta: 'Five security and telematics disciplines, one accountable team.', order: 2 },
    { id: 'pg_products', slug: 'products', title: 'Hardware Catalog & Specifications', meta: 'Genuine Dahua, ZKTeco and screening hardware specs.', order: 3 },
    { id: 'pg_blog', slug: 'blog', title: 'Blog & Field Intelligence Journal', meta: 'Perspectives on security automation and industrial telemetry.', order: 4 },
    { id: 'pg_about', slug: 'about', title: 'About ESSPL — Company & Team', meta: 'Over 10 years engineering enterprise safety across Pakistan.', order: 5 },
    { id: 'pg_careers', slug: 'careers', title: 'Careers at ESSPL', meta: 'Join our field engineering, telematics & software teams.', order: 6 },
    { id: 'pg_it_consultancy', slug: 'it-consultancy', title: 'Enterprise IT & Software Services', meta: 'Managed NOC, ERP implementation, and B2B client portals.', order: 7 },
    { id: 'pg_contact', slug: 'contact', title: 'Contact & 24/7 Command Center', meta: 'Main Shahrah-e-Faisal HQ and emergency dispatch contacts.', order: 8 },
    { id: 'pg_portal', slug: 'portal', title: 'Client Portal & ESS Track', meta: 'Client dashboard sign-in and asset tracking links.', order: 9 },
  ]

  const insertPage = db.prepare(`
    INSERT OR IGNORE INTO pages (id, slug, title, meta_description, is_active, sort_order)
    VALUES (?, ?, ?, ?, 1, ?)
  `)
  for (const p of pages) {
    insertPage.run(p.id, p.slug, p.title, p.meta, p.order)
  }
  console.log(`✓ Seeded ${pages.length} core pages`)

  // 3. Seed Home Sections
  const homeSections = [
    {
      key: 'hero',
      name: 'Hero Monumental Banner',
      content: {
        src: './videos/hero-industrial.mp4',
        poster: './img/hero-industrial-poster.jpg',
        titlePrefix: 'SECURING PAKISTAN’S',
        rotatorWords: ['CRITICAL INFRASTRUCTURE.', 'COMMERCIAL FLEETS.', 'ENTERPRISE OPERATIONS.'],
        subtitle: 'The integrated security and telematics platform built for Pakistani enterprise. PTA-licensed GPS tracking, Dahua physical surveillance, and 24/7 human command verification.',
        primaryBtnText: 'Request Security Audit',
        primaryBtnLink: '/contact',
        secondaryBtnText: 'Explore ESS Track',
        secondaryBtnLink: '/solutions#fleet',
        overlayGradient: 'linear-gradient(180deg, rgba(11,25,44,0.84) 0%, rgba(11,25,44,0.52) 45%, rgba(11,25,44,0.92) 100%)',
      },
      order: 1
    },
    {
      key: 'philosophy',
      name: 'Core Philosophy & Manifesto',
      content: {
        line1: 'Security fails at handovers.',
        line2: 'So we don\'t hand over — one team surveys,',
        line3: 'installs, monitors and maintains.',
        ctaText: 'Our story',
        ctaLink: '/about'
      },
      order: 2
    },
    {
      key: 'services',
      name: 'Services Sticky Showcase',
      content: {
        eyebrow: 'What we engineer',
        title: 'One partner\nfor the full security stack',
        lede: 'From the perimeter fence to the cloud dashboard — surveyed, installed and monitored by a single accountable team.',
        items: [
          { n: '01', t: 'Integrated Physical Security', d: 'Dahua CCTV engineering, intrusion & burglar alarms, walk-through gates and guard patrol verification — one designed perimeter, zero handovers.', img: './img/soc-wall.jpg', to: '/solutions#physical', tag: 'Design · Install · Monitor' },
          { n: '02', t: 'Fleet Telematics · ESS Track', d: 'PTA-licensed GPS tracking with live maps, geofences, tamper detection, stolen-vehicle recovery and iOS/Android command apps.', img: './img/fleet-highway.jpg', to: '/solutions#fleet', tag: '14,200+ assets live' },
          { n: '03', t: 'Generator & Fuel Telematics', d: 'Ultrasonic tank sensing, fuel-theft alert logic and genset health telemetry — every litre accounted for, down to the last drop.', img: './img/genset.jpg', to: '/solutions#fuel', tag: 'Theft logic armed' },
          { n: '04', t: 'Fire Protection & Life Safety', d: 'NFPA-aligned detection, suppression, fire risk audits and certified extinguisher supply & refilling.', img: './img/fire-panel.jpg', to: '/solutions#fire', tag: 'NFPA 72 / 10 / 101' },
          { n: '05', t: 'Managed CCTV Rental', d: 'Zero-CapEx surveillance with 100% hardware replacement warranty and rapid swap-out SLA for multi-site enterprises.', img: './img/cctv-engineer.jpg', to: '/solutions#rental', tag: 'Zero CapEx' },
          { n: '06', t: 'Identity, Access & Patrol', d: 'uFace302 multi-biometric terminals, centralized attendance and electronic guard-tour verification.', img: './img/screening.jpg', to: '/solutions#physical', tag: '<1s verification' },
        ]
      },
      order: 3
    },
    {
      key: 'platform',
      name: 'Software Ecosystem & SOC',
      content: {
        src: './videos/soc-operations.mp4',
        poster: './img/soc-wall.jpg',
        eyebrow: 'Connected operations',
        title: 'Preview the ESS\nsoftware ecosystem',
        lede: 'The same dashboards our clients open every morning — fleet, fuel, video and identity, unified.',
        streams: [
          { num: '01', title: 'Fleet Telematics', subtitle: 'PTA-Licensed GPS Command', stat: '14,200+ tracked', desc: 'Corridor geofencing, overspeed alarms, battery tamper detection, and nationwide recovery response around the clock.', to: '/solutions#fleet' },
          { num: '02', title: 'Generator & Fuel', subtitle: 'Ultrasonic Tank Telemetry', stat: '±1% probe precision', desc: 'Instant theft drop detection, digital delivery challan validation, and live consumption auditing per kilowatt-hour.', to: '/solutions#fuel' },
          { num: '03', title: 'Video Surveillance', subtitle: 'Managed Cloud CCTV', stat: '<4h swap SLA', desc: 'Multi-site synchronized live surveillance, perimeter tripwire verification, and guaranteed rapid hardware replacement.', to: '/solutions#rental' },
          { num: '04', title: 'Identity & Patrol', subtitle: 'Biometric Access Control', stat: '<0.8s verification', desc: 'ZKTeco facial recognition turnstiles, RFID credential logs, and synchronized guard tour electronic checkpoint auditing.', to: '/solutions#physical' },
        ]
      },
      order: 4
    },
    {
      key: 'stats',
      name: 'Operational Key Metrics',
      content: {
        items: [
          { val: 14200, suffix: '+', label: 'Assets tracked live on ESS Track' },
          { val: 10, suffix: '+', label: 'Years securing Pakistani enterprise' },
          { val: 15, prefix: '< ', suffix: ' min', label: 'Average dispatch response TAT' },
          { val: 100, suffix: '%', label: 'Hardware replacement warranty on rental' },
        ]
      },
      order: 5
    },
    {
      key: 'roi',
      name: 'Risk & ROI Evaluation',
      content: {
        eyebrow: 'Risk & ROI',
        title: 'What does operational insecurity cost you?',
        lede: 'Unmonitored assets and fragmented contractors create silent losses. We benchmark your operations to eliminate vulnerabilities.',
        pillars: [
          { title: 'Fuel Theft & Decanting Elimination', desc: 'Ultrasonic ±1% tank probes instantly detect off-duty fuel drops and validate supplier challans against real intake.' },
          { title: 'Fleet Route & Idle Compliance', desc: 'Corridor geofencing and overspeed alerts curb off-route trips, unauthorized vehicle usage, and engine wear.' },
          { title: 'Unified Single-Partner SLAs', desc: 'Consolidate multiple subcontractors under 24/7 Karachi SOC command with guaranteed 4-hour hardware replacement.' },
        ],
        surveyBox: {
          eyebrow: 'ENGINEERING SURVEY',
          title: 'Tailored Loss & Risk Assessment',
          desc: 'Every fleet profile and facility perimeter is distinct. Our engineers benchmark your operations through an on-site audit before proposing any hardware.',
          points: [
            'Physical blind-spot & perimeter inspection',
            'Fleet route history & unauthorized mileage review',
            'Generator fuel calibration & sensor feasibility',
          ],
          ctaText: 'Request On-Site Security Survey',
          ctaLink: '/contact',
          note: 'Available nationwide · Provided without obligation'
        }
      },
      order: 6
    },
    {
      key: 'psl',
      name: 'PSL Cricket Case Study',
      content: {
        src: './videos/stadium-night.mp4',
        poster: './img/stadium.jpg',
        title: 'Securing PSL Cricket',
        subtitle: 'at National Stadium Karachi.',
        tag: 'Reference deployment',
        body: 'When 30,000+ fans fill a stadium, there is no second take. ESSPL delivered the multi-channel event surveillance command for Pakistan Super League fixtures in Karachi.',
        bullets: [
          { t: 'Multi-channel surveillance command', d: 'Synchronized camera matrix with a single operational picture.' },
          { t: 'Crowd-flow screening', d: 'Walk-through gates and handheld scanners at every entry tier.' },
          { t: 'Emergency response protocol', d: 'Rehearsed escalation paths coordinated with venue security.' },
        ],
        ctaText: 'Discuss event security',
        ctaLink: '/solutions#rental'
      },
      order: 7
    },
    {
      key: 'cta',
      name: 'Bottom Conversion Banner',
      content: {
        src: './videos/city-night.mp4',
        poster: './img/hero-facility.jpg',
        titleLine1: 'Let\'s engineer your',
        titleLine2: 'security posture.',
        lede: 'Free on-site audit · PTA-licensed telematics · 24/7 Karachi dispatch. Tell us what keeps you up at night — we\'ll bring the plan.',
        btn1Text: 'Request Security Audit',
        btn1Link: '/contact',
        btn2Phone: '021-34330887'
      },
      order: 8
    }
  ]

  const insertSection = db.prepare(`
    INSERT OR REPLACE INTO sections (id, page_slug, section_key, section_name, content_json, is_visible, sort_order)
    VALUES (?, ?, ?, ?, ?, 1, ?)
  `)
  for (const s of homeSections) {
    insertSection.run(`sec_home_${s.key}`, 'home', s.key, s.name, JSON.stringify(s.content), s.order)
  }
  console.log(`✓ Seeded ${homeSections.length} Home page sections`)

  // 4. Seed Products
  const insertProduct = db.prepare(`
    INSERT OR IGNORE INTO products (id, model, name, brand, cat, cat_label, specs_json, is_featured, in_stock, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1, ?)
  `)
  let pIdx = 1
  for (const p of PRODUCTS) {
    insertProduct.run(`prod_${p.model.replace(/[^a-zA-Z0-9]/g, '_')}`, p.model, p.name, p.brand, p.cat, p.catLabel, JSON.stringify(p.specs), pIdx++)
  }
  console.log(`✓ Seeded ${PRODUCTS.length} hardware products into catalog`)

  // 5. Seed Journal Stories
  const insertStory = db.prepare(`
    INSERT OR IGNORE INTO journal_stories (id, slug, title, category, deck, read_time, date_label, accent_color, image_url, video_url, sections_json, status, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?)
  `)
  let sIdx = 1
  for (const s of journalStories) {
    insertStory.run(
      `story_${s.slug}`,
      s.slug,
      s.title,
      s.category,
      s.deck,
      s.readTime,
      s.date,
      s.accent,
      s.image,
      s.video || null,
      JSON.stringify(s.sections),
      sIdx++
    )
  }
  console.log(`✓ Seeded ${journalStories.length} editorial stories`)

  // 6. Seed Site Settings
  const insertSetting = db.prepare(`
    INSERT OR REPLACE INTO site_settings (key, value_json)
    VALUES (?, ?)
  `)
  insertSetting.run('corp_info', JSON.stringify(CORP))
  insertSetting.run('testimonials', JSON.stringify(TESTIMONIALS))
  insertSetting.run('ticker', JSON.stringify(TICKER))
  console.log('✓ Seeded corporate profile, testimonials, and ticker settings')

  // 7. Seed Services
  const services = [
    {
      id: 'srv_physical_security',
      title: 'Integrated Physical Security',
      tagline: 'Perimeter Defense & AI Vision',
      category: 'Security Systems',
      description: 'Dahua CCTV engineering, intrusion alarms, walk-through metal detectors, and electronic guard patrol verification.',
      features_json: JSON.stringify(['Dahua 4K ColorVu Turret & Bullet Cameras', 'Multi-Zone Walk-Through Gates', 'Perimeter Infrared Beam Intrusion Alarms', 'Centralized Security Operations Center (SOC) Uplink']),
      icon_name: 'ShieldCheck',
      image_url: './img/soc-wall.jpg',
      sort_order: 1
    },
    {
      id: 'srv_fleet_telematics',
      title: 'Fleet Telematics · ESS Track',
      tagline: 'PTA-Licensed GPS Command',
      category: 'Telematics',
      description: 'Nationwide real-time tracking, corridor geofencing, overspeed triggers, battery tamper detection, and stolen-vehicle recovery.',
      features_json: JSON.stringify(['PTA Class-Licensed Hardware', 'Live 10-Second Telemetry Refresh', 'Remote Engine Immobilization', 'Mobile Command Apps for iOS & Android']),
      icon_name: 'Truck',
      image_url: './img/fleet-highway.jpg',
      sort_order: 2
    },
    {
      id: 'srv_fuel_telematics',
      title: 'Generator & Fuel Telematics',
      tagline: 'Ultrasonic Tank Precision',
      category: 'Telematics',
      description: 'Non-invasive ultrasonic fuel sensors, digital challan reconciliation, instant theft drop alerts, and kWh consumption audits.',
      features_json: JSON.stringify(['±1% Sensor Precision Calibration', 'Drop-in-Tank Real-Time Notification', 'Run-Hours vs Litres Correlation', 'Automated Daily Generator Fuel Audits']),
      icon_name: 'Gauge',
      image_url: './img/genset.jpg',
      sort_order: 3
    },
    {
      id: 'srv_fire_safety',
      title: 'Fire Protection & Life Safety',
      tagline: 'NFPA-Aligned Suppression',
      category: 'Life Safety',
      description: 'Addressable smoke detection, FM-200 / CO2 suppression, certified extinguisher supply, and fire safety risk compliance.',
      features_json: JSON.stringify(['NFPA 72 & 101 Compliance Standards', 'Intelligent Addressable Control Panels', 'Clean Agent FM-200 Server Room Flooding', 'Periodic Extinguisher Hydro-Testing & Refilling']),
      icon_name: 'Flame',
      image_url: './img/fire-panel.jpg',
      sort_order: 4
    },
    {
      id: 'srv_cctv_rental',
      title: 'Managed CCTV Rental',
      tagline: 'Zero CapEx Enterprise Model',
      category: 'Security Systems',
      description: 'Fully OPEX-based security cameras with guaranteed rapid swap-out SLA and free preventative maintenance.',
      features_json: JSON.stringify(['100% Hardware Replacement Warranty', '<4-Hour On-Site Field Swap SLA', 'Quarterly Preventive Lens Cleaning & Cable Audits', 'Predictable Fixed Monthly Subscription']),
      icon_name: 'Camera',
      image_url: './img/cctv-engineer.jpg',
      sort_order: 5
    },
    {
      id: 'srv_it_services',
      title: 'Enterprise IT & Software Services',
      tagline: 'High-Bitrate Network Architecture',
      category: 'Software & IT',
      description: 'Structured optical fiber cabling, Cisco enterprise routing, SOC telemetry software integration, and customized B2B portals.',
      features_json: JSON.stringify(['Cat6A & Single-Mode Fiber Backbones', 'Cisco & Mikrotik Layer-3 Switching', 'Custom Fleet & Fuel Telemetry Web Dashboards', 'Restricted VLAN Zoning for Surveillance']),
      icon_name: 'Server',
      image_url: './img/it-office.jpg',
      sort_order: 6
    }
  ]

  const insertService = db.prepare(`
    INSERT OR IGNORE INTO services (id, title, tagline, category, description, features_json, icon_name, image_url, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  for (const s of services) {
    insertService.run(s.id, s.title, s.tagline, s.category, s.description, s.features_json, s.icon_name, s.image_url, s.sort_order)
  }
  console.log(`✓ Seeded ${services.length} core services`)

  // 8. Seed FAQs
  const faqs = [
    {
      id: 'faq_pta_license',
      question: 'Is ESS Track officially approved and licensed by the PTA?',
      answer: 'Yes. ESSPL is a licensed operator authorized by the Pakistan Telecommunication Authority (PTA) to provide vehicle tracking and telematics services across all provinces.',
      category: 'Fleet & GPS',
      sort_order: 1
    },
    {
      id: 'faq_rental_sla',
      question: 'How quickly is faulty CCTV camera hardware replaced under the rental plan?',
      answer: 'Under our Managed CCTV Rental contract, we provide a 100% hardware replacement warranty with a guaranteed on-site swap SLA under 4 operational hours in major industrial corridors.',
      category: 'CCTV & Surveillance',
      sort_order: 2
    },
    {
      id: 'faq_fuel_theft',
      question: 'How does the ultrasonic fuel sensor detect diesel theft in generators?',
      answer: 'Our non-invasive sensors attach to the bottom of the fuel tank without drilling. They sample fuel level every 5 seconds. If a sharp drop occurs while the generator is stopped, an emergency SMS and SOC alert triggers instantly.',
      category: 'Fuel Monitoring',
      sort_order: 3
    },
    {
      id: 'faq_genuine_hardware',
      question: 'Are Dahua, ZKTeco, and Cisco hardware genuine and imported with official duties?',
      answer: 'All equipment supplied by ESSPL is 100% genuine, CE-certified, and imported through formal customs channels with official manufacturer warranty support.',
      category: 'Procurement & Hardware',
      sort_order: 4
    },
    {
      id: 'faq_dispatch_hours',
      question: 'Does ESSPL provide 24/7 security dispatch and recovery assistance?',
      answer: 'Yes. Our central Security Operations Center (SOC) operates 24 hours a day, 365 days a year with dedicated hotlines for stolen-vehicle tracking and emergency alarms.',
      category: 'Operations & Dispatch',
      sort_order: 5
    }
  ]

  const insertFaq = db.prepare(`
    INSERT OR IGNORE INTO faqs (id, question, answer, category, sort_order)
    VALUES (?, ?, ?, ?, ?)
  `)
  for (const f of faqs) {
    insertFaq.run(f.id, f.question, f.answer, f.category, f.sort_order)
  }
  console.log(`✓ Seeded ${faqs.length} FAQs`)

  // 9. Seed Careers
  const careers = [
    {
      id: 'car_senior_telematics_eng',
      title: 'Senior Telematics & GPS Field Engineer',
      department: 'Field Engineering',
      location: 'Karachi, Sindh',
      type: 'Full-time',
      experience: '3-5 Years',
      description: 'Lead mobile installations of GPS tracking units, fuel level sensors, and CAN-bus telemetry systems across corporate heavy transport fleets.',
      requirements_json: JSON.stringify([
        'DAE or B.Tech in Electronics / Automotive Electrical',
        'Proven hands-on experience installing Teltonika or Queclink trackers',
        'Expertise in non-invasive ultrasonic fuel probe calibration',
        'Valid driving license and ability to conduct industrial site surveys'
      ])
    },
    {
      id: 'car_soc_operator',
      title: 'Security Operations Center (SOC) Specialist',
      department: '24/7 Command Center',
      location: 'Karachi Headquarters',
      type: 'Full-time / Rotational Shifts',
      experience: '1-3 Years',
      description: 'Monitor live alarms, tripwire triggers, geofence breaches, and vehicle emergency telemetry while coordinating nationwide rapid dispatch teams.',
      requirements_json: JSON.stringify([
        'Bachelor degree or equivalent in IT or Telecommunications',
        'Strong verbal communication in English & Urdu under high-pressure scenarios',
        'Familiarity with CCTV video management systems (Dahua SmartPSS/DSS)',
        'Willingness to work rotating evening and night shifts'
      ])
    },
    {
      id: 'car_solutions_sales',
      title: 'Enterprise Security Solutions Consultant',
      department: 'Corporate Sales',
      location: 'Karachi / Lahore',
      type: 'Full-time',
      experience: '4+ Years',
      description: 'Engage B2B industrial clients, banks, and distribution networks to benchmark operational security vulnerabilities and tailor managed CCTV/tracking agreements.',
      requirements_json: JSON.stringify([
        'BBA / MBA / B.E. with demonstrable enterprise B2B sales record',
        'Understanding of industrial safety regulations and commercial RFQ lifecycles',
        'Established network with industrial estates (Korangi, SITE, Sundar, Hattar)',
        'Strong proposal writing and financial ROI presentation capabilities'
      ])
    }
  ]

  const insertCareer = db.prepare(`
    INSERT OR IGNORE INTO careers (id, title, department, location, type, experience, description, requirements_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)
  for (const c of careers) {
    insertCareer.run(c.id, c.title, c.department, c.location, c.type, c.experience, c.description, c.requirements_json)
  }
  console.log(`✓ Seeded ${careers.length} career postings`)

  // 10. Seed Leadership
  const leadership = [
    {
      id: 'lead_01',
      name: 'Syed Tariq Masood',
      role: 'Chief Executive Officer & Founder',
      designation: 'Managing Director',
      bio: 'Over 25 years leading mission-critical electronic security, government defense integrations, and industrial telematics infrastructure across Pakistan.',
      image_url: './img/office-team.jpg',
      sort_order: 1
    },
    {
      id: 'lead_02',
      name: 'Engr. Kamran Siddiqui',
      role: 'Chief Technology Officer',
      designation: 'Head of Engineering & SOC',
      bio: 'Pioneer of high-precision ultrasonic fuel sensing and PTA-licensed GPS telematics systems in the transport sector.',
      image_url: './img/cctv-engineer.jpg',
      sort_order: 2
    },
    {
      id: 'lead_03',
      name: 'Muhammad Haris Khan',
      role: 'Director of Field Operations',
      designation: 'General Manager, Physical Safety',
      bio: 'Oversees 60+ certified technicians, NFPA-aligned fire safety audits, and zero-downtime CCTV rental SLAs nationwide.',
      image_url: './img/soc-wall.jpg',
      sort_order: 3
    }
  ]

  const insertLead = db.prepare(`
    INSERT OR IGNORE INTO leadership (id, name, role, designation, bio, image_url, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  for (const l of leadership) {
    insertLead.run(l.id, l.name, l.role, l.designation, l.bio, l.image_url, l.sort_order)
  }
  console.log(`✓ Seeded ${leadership.length} executive leaders`)

  // 11. Seed Deployments
  const deployments = [
    {
      id: 'dep_01',
      title: 'Pakistan Super League (PSL) Fixtures',
      client_name: 'National Stadium Karachi',
      category: 'Public Event Security',
      location: 'Karachi, Sindh',
      description: 'Synchronized multi-channel video surveillance command, perimeter walk-through screening, and rehearsed incident escalation for 30,000+ attendees.',
      highlights_json: JSON.stringify(['48 Ultra-HD Pan-Tilt-Zoom Cameras', '16 Multi-Zone Walk-Through Gates', 'Zero-Latency SOC Surveillance Trailer', 'Zero Safety Incidents Recorded']),
      image_url: './img/stadium.jpg',
      badge: 'High-Density Public Safety',
      sort_order: 1
    },
    {
      id: 'dep_02',
      title: 'Port Qasim Heavy Haulage Fleet Command',
      client_name: 'Premier Freight Carriers',
      category: 'Fleet & Corridor Telematics',
      location: 'Port Qasim to Upcountry',
      description: 'PTA-licensed GPS monitoring with geo-corridor enforcement, anti-tamper panic triggers, and 24/7 SOC hijack prevention.',
      highlights_json: JSON.stringify(['450+ Prime Movers Live on ESS Track', 'Corridor Speed & Route Deviation Alerts', 'Nationwide Rapid Recovery Support', '18% Reduction in Unauthorized Delays']),
      image_url: './img/fleet-highway.jpg',
      badge: 'Commercial Logistics',
      sort_order: 2
    },
    {
      id: 'dep_03',
      title: 'Multi-Campus Healthcare Facility Security',
      client_name: 'Indus Hospital & Health Network',
      category: 'Integrated Healthcare Security',
      location: 'Korangi & Regional Centers',
      description: 'Integrated biometric access control turnstiles, patient ward perimeter surveillance, and NFPA-compliant fire alarm infrastructure.',
      highlights_json: JSON.stringify(['200+ Network Surveillance Points', 'ZKTeco Facial Recognition Access Gates', 'Centralized Security Monitoring Room', 'NFPA 72 Addressable Fire Detection']),
      image_url: './img/hero-facility.jpg',
      badge: 'Healthcare Infrastructure',
      sort_order: 3
    }
  ]

  const insertDep = db.prepare(`
    INSERT OR IGNORE INTO deployments (id, title, client_name, category, location, description, highlights_json, image_url, badge, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  for (const d of deployments) {
    insertDep.run(d.id, d.title, d.client_name, d.category, d.location, d.description, d.highlights_json, d.image_url, d.badge, d.sort_order)
  }
  console.log(`✓ Seeded ${deployments.length} enterprise reference deployments`)

  // 12. Seed Popups
  const popups = [
    {
      id: 'pop_01',
      title: 'Free On-Site Security Survey & Risk Audit',
      message: 'Industrial facility audits and fleet GPS assessments currently active across Karachi, Nooriabad, Hub, and Lahore industrial corridors.',
      type: 'announcement',
      action_text: 'Book Free Engineering Survey',
      action_url: '#/contact',
      is_active: 1
    }
  ]

  const insertPop = db.prepare(`
    INSERT OR IGNORE INTO popups (id, title, message, type, action_text, action_url, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  for (const p of popups) {
    insertPop.run(p.id, p.title, p.message, p.type, p.action_text, p.action_url, p.is_active)
  }
  console.log(`✓ Seeded ${popups.length} site announcements/popups`)

  // 13. Seed Navigation Items
  const navItems = [
    { id: 'nav_home', label: 'Home', path: '/', badge: '', sort_order: 1 },
    { id: 'nav_solutions', label: 'Solutions', path: '/solutions', badge: '5 Disciplines', sort_order: 2 },
    { id: 'nav_products', label: 'Hardware Hub', path: '/products', badge: 'Specs', sort_order: 3 },
    { id: 'nav_journal', label: 'Journal & Whitepapers', path: '/blog', badge: 'Editorial', sort_order: 4 },
    { id: 'nav_it', label: 'Enterprise IT', path: '/it-consultancy', badge: '', sort_order: 5 },
    { id: 'nav_about', label: 'About ESSPL', path: '/about', badge: '', sort_order: 6 },
    { id: 'nav_careers', label: 'Careers', path: '/careers', badge: 'Hiring', sort_order: 7 },
    { id: 'nav_contact', label: 'Contact & Dispatch', path: '/contact', badge: '24/7', sort_order: 8 },
    { id: 'nav_portal', label: 'Client Portal', path: '/portal', badge: 'Live', sort_order: 9 }
  ]

  const insertNav = db.prepare(`
    INSERT OR IGNORE INTO navigation_items (id, label, path, badge, sort_order)
    VALUES (?, ?, ?, ?, ?)
  `)
  for (const n of navItems) {
    insertNav.run(n.id, n.label, n.path, n.badge, n.sort_order)
  }
  console.log(`✓ Seeded ${navItems.length} navigation menu items`)

  // 14. Seed Stats & Counters
  const initialStats = [
    { id: 'stat_01', metric_key: 'assets_tracked', value: '14,200', unit: '+', label: 'Assets Tracked Live on ESS Track', description: 'Commercial vehicles, fuel tanks, and industrial assets' },
    { id: 'stat_02', metric_key: 'years_active', value: '10', unit: '+', label: 'Years Securing Pakistani Enterprise', description: 'Established leadership in industrial security engineering' },
    { id: 'stat_03', metric_key: 'response_tat', value: '15', unit: 'min', label: 'Average Emergency Dispatch TAT', description: 'Rapid response mobile patrol units in Karachi and corridors' },
    { id: 'stat_04', metric_key: 'rental_warranty', value: '100', unit: '%', label: 'Hardware Replacement Warranty', description: 'Zero CapEx rental cameras with guaranteed 4h swap SLA' }
  ]

  const insertStat = db.prepare(`
    INSERT OR IGNORE INTO stats (id, metric_key, value, unit, label, description, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  for (let i = 0; i < initialStats.length; i++) {
    const s = initialStats[i]
    insertStat.run(s.id, s.metric_key, s.value, s.unit, s.label, s.description, i + 1)
  }
  console.log(`✓ Seeded ${initialStats.length} operational key metrics`)

  // 15. Initial Audit Log
  const checkAudit = db.prepare('SELECT id FROM audit_logs LIMIT 1').get()
  if (!checkAudit) {
    db.prepare(`
      INSERT INTO audit_logs (id, username, action, entity_type, entity_id, details)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run('aud_bootstrap_01', 'admin', 'SYSTEM_INITIALIZATION', 'SYSTEM', 'core', 'Enterprise schema verified and initial datasets seeded successfully.')
  }

  console.log('--- Database Seeding Complete ---')
}


// Run immediately if called directly
runSeed()
