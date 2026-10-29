import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'
import crypto from 'node:crypto'

const router = Router()

function initESSTrackTables() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS esstrack_packages (
      id TEXT PRIMARY KEY,
      plan_type TEXT NOT NULL,
      badge TEXT,
      name TEXT NOT NULL,
      price TEXT NOT NULL,
      unit TEXT DEFAULT '/Total',
      popular INTEGER DEFAULT 0,
      breakdown_json TEXT NOT NULL,
      features_json TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS esstrack_addons (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      price TEXT NOT NULL,
      description TEXT,
      is_active INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS esstrack_orders (
      id TEXT PRIMARY KEY,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      city TEXT,
      cnic TEXT,
      vehicle_type TEXT,
      vehicle_make TEXT,
      vehicle_model TEXT,
      vehicle_year TEXT,
      vehicle_reg TEXT,
      chassis_no TEXT,
      engine_no TEXT,
      package_name TEXT NOT NULL,
      package_price TEXT NOT NULL,
      plan_type TEXT NOT NULL,
      addons_json TEXT,
      total_amount TEXT,
      sla_accepted INTEGER DEFAULT 1,
      status TEXT DEFAULT 'new',
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS esstrack_inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      vehicle_count TEXT,
      service_interest TEXT,
      message TEXT NOT NULL,
      status TEXT DEFAULT 'unread',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS esstrack_stories (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT UNIQUE,
      category TEXT,
      location TEXT,
      excerpt TEXT,
      content TEXT,
      image_url TEXT,
      date_text TEXT,
      is_active INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS esstrack_faqs (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      keywords TEXT,
      sort_order INTEGER DEFAULT 0,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS esstrack_promotions (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      discount_label TEXT,
      description TEXT,
      coupon_code TEXT,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  const count = db.prepare('SELECT COUNT(*) as c FROM esstrack_packages').get()
  if (count.c === 0) {
    seedInitialESSTrackData()
  }
}

function seedInitialESSTrackData() {
  const insertPkg = db.prepare(`
    INSERT INTO esstrack_packages (id, plan_type, badge, name, price, unit, popular, breakdown_json, features_json, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  const rentalPackages = [
    {
      plan_type: 'rental',
      badge: 'Starter',
      name: 'Basic / Silver',
      price: 'PKR 14,500',
      unit: '/Total',
      popular: 0,
      breakdown: [
        ['VTU Unit', 'PKR 0'],
        ['Installation', 'PKR 2,500'],
        ['Connection Fee', 'PKR 1,000'],
        ['Commissioning', 'PKR 1,000'],
        ['Annual Monitoring', 'PKR 10,000']
      ],
      features: [
        '24/7 Control Room Monitoring',
        'Call on Geo Fence Alerts',
        'Vehicle Recovery Help (Police)',
        'System Upgrades Included',
        'Remote Vehicle Shutdown',
        'Data SIM & Cellular Plan Included'
      ],
      sort_order: 1
    },
    {
      plan_type: 'rental',
      badge: 'Most Popular',
      name: 'Standard / Gold',
      price: 'PKR 18,500',
      unit: '/Total',
      popular: 1,
      breakdown: [
        ['VTU Unit', 'PKR 0'],
        ['Installation', 'PKR 2,500'],
        ['Connection Fee', 'PKR 2,000'],
        ['Commissioning', 'PKR 2,000'],
        ['Annual Monitoring', 'PKR 12,000']
      ],
      features: [
        'All Silver Features Included',
        'European Technology Software Platform',
        'Live Telematics Status on Map',
        'Mileage & Trip Registration',
        'Engine ON/OFF Alerts',
        '30 Days Data Cloud History',
        'Mobile Application for iOS & Android (FREE)'
      ],
      sort_order: 2
    },
    {
      plan_type: 'rental',
      badge: 'Advanced Security',
      name: 'Premium / Platinum',
      price: 'PKR 35,000',
      unit: '/Total',
      popular: 0,
      breakdown: [
        ['VTU (with Microphone)', 'PKR 15,500'],
        ['Installation', 'PKR 2,500'],
        ['Connection Fee', 'PKR 2,000'],
        ['Commissioning', 'PKR 2,000'],
        ['Annual Monitoring', 'PKR 13,000']
      ],
      features: [
        'All Gold Features Included',
        'In-Cabin Voice Monitoring Microphone',
        'Automated Alert Calls on Bonnet Open',
        'Automated Alert Calls on Engine ON',
        'Direct Customer Remote Engine Shutdown',
        'Preventive Maintenance Reminders',
        'Dedicated VIP Account Manager'
      ],
      sort_order: 3
    },
    {
      plan_type: 'rental',
      badge: 'Commercial Fleet',
      name: 'Corporate Fleet',
      price: 'PKR 18,500',
      unit: '/Vehicle',
      popular: 0,
      breakdown: [
        ['Multi-Vehicle Fleet Unit', 'PKR 0'],
        ['On-Site Installation', 'PKR 2,500'],
        ['Enterprise Setup', 'PKR 4,000'],
        ['Annual Fleet Monitoring', 'PKR 12,000']
      ],
      features: [
        '100+ Vehicles Enterprise Dashboard',
        'Cold-Chain / Reefer Truck Integration',
        'Live Temperature Telemetry Support',
        'SLA-Backed 99.9% Uptime Guarantee',
        'Custom Fleet Reports & ERP API',
        'Priority Technical Help Desk',
        'Full Driver & Dispatcher Staff Training'
      ],
      sort_order: 4
    }
  ]

  const devicePackages = [
    {
      plan_type: 'device',
      badge: 'Lifetime Device',
      name: 'Basic / Silver',
      price: 'PKR 27,000',
      unit: '/Total',
      popular: 0,
      breakdown: [
        ['VTU Device Ownership', 'PKR 13,000'],
        ['Heavy Duty Backup Battery 12v', 'PKR 1,500'],
        ['Installation Fee', 'PKR 2,500'],
        ['Annual Monitoring Package', 'PKR 8,000'],
        ['Commissioning', 'PKR 2,000']
      ],
      features: [
        'Permanent Hardware Ownership',
        '24/7 Control Room Surveillance',
        'Geo-fence In/Out Alerts',
        'Police Recovery Assistance',
        'Remote Vehicle Shutdown Relay',
        'Pre-configured Cellular Data SIM'
      ],
      sort_order: 5
    },
    {
      plan_type: 'device',
      badge: 'Popular Choice',
      name: 'Standard / Gold',
      price: 'PKR 31,000',
      unit: '/Total',
      popular: 1,
      breakdown: [
        ['VTU Device Ownership', 'PKR 13,000'],
        ['Backup Battery 12v', 'PKR 1,500'],
        ['Annual Monitoring', 'PKR 10,000'],
        ['Installation & Setup', 'PKR 6,500']
      ],
      features: [
        'Permanent Hardware Ownership',
        'All Silver Features Included',
        'European Software Engine Access',
        'Live Real-Time Map Position',
        'Engine Start & Stop Push Alerts',
        '30-Day Trip Playback & Speed Charts',
        'Mobile App (Android & iOS)'
      ],
      sort_order: 6
    },
    {
      plan_type: 'device',
      badge: 'Ultimate Hardware',
      name: 'Premium / Platinum',
      price: 'PKR 36,500',
      unit: '/Total',
      popular: 0,
      breakdown: [
        ['VTU with Mic Hardware', 'PKR 15,500'],
        ['Backup Battery 12v', 'PKR 1,500'],
        ['Annual Monitoring', 'PKR 11,000'],
        ['Installation & Commissioning', 'PKR 8,500']
      ],
      features: [
        'Permanent Hardware Ownership',
        'All Gold Features Included',
        'Cabin Audio Listening Capability',
        'Instant Auto Alerts on Unscheduled Ignition',
        'Direct Engine Kill from Mobile App',
        'Dedicated Technical Specialist'
      ],
      sort_order: 7
    },
    {
      plan_type: 'device',
      badge: 'Bulk Purchase',
      name: 'Corporate Fleet',
      price: 'PKR 33,000',
      unit: '/Vehicle',
      popular: 0,
      breakdown: [
        ['Commercial VTU Unit', 'PKR 13,000'],
        ['Backup Battery 12v', 'PKR 1,500'],
        ['Annual Fleet Monitoring', 'PKR 12,000'],
        ['Installation & Setup', 'PKR 6,500']
      ],
      features: [
        'Permanent Hardware Ownership',
        'Full Enterprise Fleet Control',
        'Multi-User Role Permissions',
        'Temperature Sensor Compatibility',
        'Automated Geofence Dispatch Alerts',
        'Quarterly Health Inspection'
      ],
      sort_order: 8
    },
    {
      plan_type: 'device',
      badge: 'Zero Monitoring Fee',
      name: 'Self-Monitoring',
      price: 'PKR 25,000',
      unit: '/Total',
      popular: 0,
      breakdown: [
        ['VTU Device Ownership', 'PKR 13,000'],
        ['Backup Battery 12v', 'PKR 1,500'],
        ['Professional Installation', 'PKR 2,500'],
        ['Annual Server Hosting & SIM', 'PKR 8,000']
      ],
      features: [
        'Direct Mobile App Control Only',
        'No Central Control Room Interventions',
        'European Server Tracking Technology',
        'Instant Relay Engine Cutoff by Owner',
        'SMS & Push Notifications',
        'Ideal for Personal & Family Vehicles'
      ],
      sort_order: 9
    }
  ]

  for (const pkg of [...rentalPackages, ...devicePackages]) {
    insertPkg.run(
      crypto.randomUUID(),
      pkg.plan_type,
      pkg.badge,
      pkg.name,
      pkg.price,
      pkg.unit,
      pkg.popular,
      JSON.stringify(pkg.breakdown),
      JSON.stringify(pkg.features),
      pkg.sort_order
    )
  }

  const insertAddon = db.prepare(`
    INSERT INTO esstrack_addons (id, name, price, description, sort_order)
    VALUES (?, ?, ?, ?, ?)
  `)
  insertAddon.run(crypto.randomUUID(), 'Dash Cam Tracker', 'PKR 45,000', 'Real-time forward audio/video recording with GPS telemetry stamp', 1)
  insertAddon.run(crypto.randomUUID(), 'AI Dual-Facing Dash Cam', 'PKR 120,000', 'Advanced ADAS + Driver Fatigue Sensing & Cloud Incident Streaming', 2)
  insertAddon.run(crypto.randomUUID(), 'Digital Temperature Sensor', 'PKR 6,500', 'Real-time cold-chain & reefer temperature monitoring with cabin alert', 3)

  const insertFaq = db.prepare(`
    INSERT INTO esstrack_faqs (id, question, answer, keywords, sort_order)
    VALUES (?, ?, ?, ?, ?)
  `)
  const defaultFaqs = [
    { q: 'What is ESS-Track?', a: 'ESS-Track by ESSPL (Electronic Safety & Security Pvt. Ltd.) is Pakistan’s trusted vehicle security and fleet telematics provider since 2009. We offer real-time GPS tracking, 24/7 central SOC monitoring, and nationwide vehicle recovery.', k: 'ess-track,what is,gps,esspl', o: 1 },
    { q: 'What packages do you offer?', a: 'We offer two model lines: Rental Packages (where VTU hardware is PKR 0 rental) starting at PKR 14,500/year, and With Device Packages (where you own the hardware permanently) starting at PKR 25,000.', k: 'packages,plans,pricing,options', o: 2 },
    { q: 'What is included in the Basic / Silver package?', a: 'Silver includes 24/7 Control Room Surveillance, geofence border alerts, police coordination assistance during theft attempts, data SIM connectivity, and emergency engine shutdown capabilities.', k: 'silver,basic,features,14500', o: 3 },
    { q: 'What is the difference between Silver and Gold?', a: 'Standard / Gold (PKR 18,500) includes all Silver features plus our high-precision European tracking platform, real-time vehicle ignition alerts, 30 days detailed trip replay, and free access to our mobile app for Android and iOS.', k: 'gold,difference,standard', o: 4 },
    { q: 'Can I remotely shut down my vehicle if stolen?', a: 'Yes. With ESS-Track, you can either immediately command our 24/7 control room to immobilize the engine safely, or execute an authorized emergency shutdown directly via your mobile app on supported tiers.', k: 'shutdown,kill,stolen,immobilize', o: 5 },
    { q: 'What is the difference between Rental and Device plans?', a: 'On Rental Plans, the VTU tracking unit is provided at PKR 0 upfront rental fee, keeping your initial cost minimal. On With Device plans, you purchase and permanently own the hardware.', k: 'rental,device,difference', o: 6 },
    { q: 'How does the booking and installation process work?', a: 'Select your package, fill the Service Agreement (SLA) with your vehicle registration details, and submit. Our certified technicians will visit your doorstep or company premises in Karachi, Lahore, Islamabad, or other designated cities for discrete, non-intrusive installation.', k: 'booking,installation,process,steps', o: 7 },
    { q: 'Is ESS-Track legally licensed in Pakistan?', a: 'Yes. ESSPL is fully licensed by the Pakistan Telecommunication Authority (PTA) and registered with the SECP, adhering to all national communication and telemetry standards.', k: 'pta,license,secp,legal', o: 8 },
    { q: 'What vehicles are supported?', a: 'We install trackers in sedans, SUVs, motorcycles, commercial pickup trucks, 40-foot prime movers, corporate fleet vans, buses, and heavy construction equipment.', k: 'vehicles,cars,trucks,fleet,bike', o: 9 },
    { q: 'How can I contact ESS-Track directly?', a: 'Telephone: 021-34330887-88 | WhatsApp: +92 334 2011104 | Email: info@esspl.com.pk | Office: Suite 201, Kawish Crown, Block 6 PECHS, Karachi.', k: 'contact,phone,whatsapp,address', o: 10 }
  ]
  for (const f of defaultFaqs) {
    insertFaq.run(crypto.randomUUID(), f.q, f.a, f.k, f.o)
  }

  const insertStory = db.prepare(`
    INSERT INTO esstrack_stories (id, title, slug, category, location, excerpt, content, image_url, date_text, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  insertStory.run(
    crypto.randomUUID(),
    'Rapid Recovery of Commercial Toyota Hilux in PECHS',
    'toyota-hilux-recovery-pechs',
    'Stolen Vehicle Recovery',
    'Karachi, Sindh',
    'Vehicle was snatched at 2:15 AM. Through rapid immobilizer engagement and police SOC coordination, the vehicle was recovered in under 28 minutes.',
    'At 02:15 AM, an unauthorized ignition and boundary breach alert was triggered on an ESS-Track Standard Gold unit installed in a client’s Toyota Hilux in PECHS Block 6. Our 24/7 Control Room verified the distress event with the owner within 90 seconds. With owner authorization, the emergency remote immobilizer relay was activated at a safe speed. Real-time GPS coordinates were transmitted directly to the Sindh Police 15 Dispatch unit, resulting in full vehicle recovery with zero damage within 28 minutes.',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop',
    'Recent Recovery',
    1
  )
  insertStory.run(
    crypto.randomUUID(),
    'National Pharmaceutical Cold-Chain Temperature Safeguard',
    'pharma-coldchain-telematics',
    'Cold Chain Logistics',
    'Karachi - Lahore Corridor',
    'Real-time temperature telemetry saved PKR 12M worth of sensitive vaccines when a refrigerated unit malfunctioned in Sukkur.',
    'A pharmaceutical distributor operating 30 refrigerated reefer trucks on the Karachi-Lahore corridor utilizes ESS-Track digital temperature sensors. During transit near Sukkur, compressor failure caused container temperature to rise toward +8°C. An automated critical threshold alarm alerted both the fleet dispatcher and driver. The driver was routed to an authorized emergency cold-storage depot in Sukkur within 22 minutes, preventing the spoilage of an estimated PKR 12 Million in vital medicines.',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    'Enterprise Case',
    2
  )
  insertStory.run(
    crypto.randomUUID(),
    'Prevented Hijacking of Inter-City Logistics Freight',
    'intercity-logistics-freight-recovery',
    'Fleet Security',
    'Indus Highway',
    'Geo-fence exit alarm detected unauthorized detour on Indus Highway. Engine was safely stopped and vehicle secured.',
    'A logistics contractor carrying FMCG cargo was targeted along the Indus Highway. The vehicle deviated from its pre-approved geofenced route corridor. ESS-Track SOC flagged the incident immediately and contacted the fleet management lead. Upon confirmation of an emergency, the vehicle’s fuel cut-off relay was engaged. Highway police intercepted the immobilized vehicle, rescuing the driver and securing the entire consignment.',
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop',
    'High Impact Recovery',
    3
  )

  const insertPromo = db.prepare(`
    INSERT INTO esstrack_promotions (id, title, discount_label, description, coupon_code, is_active)
    VALUES (?, ?, ?, ?, ?, ?)
  `)
  insertPromo.run(
    crypto.randomUUID(),
    'Corporate Fleet Onboarding Discount',
    'FREE 1st Month Monitoring',
    'Sign up 5 or more commercial vehicles this month and receive free installation plus 1 month complimentary monitoring on any Gold or Platinum tier.',
    'FLEET2026',
    1
  )
}

// Public Routes
router.get('/packages', (req, res) => {
  try {
    initESSTrackTables()
    const packages = db.prepare('SELECT * FROM esstrack_packages WHERE is_active = 1 ORDER BY sort_order ASC').all()
    const addons = db.prepare('SELECT * FROM esstrack_addons WHERE is_active = 1 ORDER BY sort_order ASC').all()

    const parsedPackages = packages.map(pkg => ({
      ...pkg,
      breakdown: JSON.parse(pkg.breakdown_json || '[]'),
      features: JSON.parse(pkg.features_json || '[]')
    }))

    res.json({
      success: true,
      packages: parsedPackages,
      addons
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/orders', (req, res) => {
  try {
    initESSTrackTables()
    const {
      customer_name,
      phone,
      email,
      city,
      cnic,
      vehicle_type,
      vehicle_make,
      vehicle_model,
      vehicle_year,
      vehicle_reg,
      chassis_no,
      engine_no,
      package_name,
      package_price,
      plan_type,
      addons,
      total_amount,
      notes
    } = req.body

    if (!customer_name || !phone || !package_name) {
      return res.status(400).json({ error: 'Customer name, phone number, and package selection are required.' })
    }

    const orderNumber = 'ESS-' + Math.floor(100000 + Math.random() * 900000)
    const id = crypto.randomUUID()

    const stmt = db.prepare(`
      INSERT INTO esstrack_orders (
        id, order_number, customer_name, phone, email, city, cnic,
        vehicle_type, vehicle_make, vehicle_model, vehicle_year, vehicle_reg,
        chassis_no, engine_no, package_name, package_price, plan_type,
        addons_json, total_amount, sla_accepted, status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'new', ?)
    `)

    stmt.run(
      id,
      orderNumber,
      customer_name,
      phone,
      email || '',
      city || 'Karachi',
      cnic || '',
      vehicle_type || 'Car / Sedan',
      vehicle_make || '',
      vehicle_model || '',
      vehicle_year || '',
      vehicle_reg || 'Applied For / Unregistered',
      chassis_no || '',
      engine_no || '',
      package_name,
      package_price,
      plan_type || 'rental',
      JSON.stringify(addons || []),
      total_amount || package_price,
      notes || ''
    )

    res.status(201).json({
      success: true,
      order_number: orderNumber,
      message: 'Your service agreement and booking request has been successfully registered.'
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/inquiries', (req, res) => {
  try {
    initESSTrackTables()
    const { name, phone, email, vehicle_count, service_interest, message } = req.body

    if (!name || !phone || !message) {
      return res.status(400).json({ error: 'Name, phone, and message are required.' })
    }

    const id = crypto.randomUUID()
    const stmt = db.prepare(`
      INSERT INTO esstrack_inquiries (id, name, phone, email, vehicle_count, service_interest, message)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)

    stmt.run(
      id,
      name,
      phone,
      email || '',
      vehicle_count || '1-3 Vehicles',
      service_interest || 'GPS Vehicle Tracker',
      message
    )

    res.status(201).json({
      success: true,
      message: 'Thank you. An ESS-Track representative will contact you shortly.'
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/stories', (req, res) => {
  try {
    initESSTrackTables()
    const stories = db.prepare('SELECT * FROM esstrack_stories WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC').all()
    res.json({ success: true, stories })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/faqs', (req, res) => {
  try {
    initESSTrackTables()
    const faqs = db.prepare('SELECT * FROM esstrack_faqs WHERE is_active = 1 ORDER BY sort_order ASC').all()
    res.json({ success: true, faqs })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/promotions', (req, res) => {
  try {
    initESSTrackTables()
    const promotions = db.prepare('SELECT * FROM esstrack_promotions WHERE is_active = 1').all()
    res.json({ success: true, promotions })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Admin Routes
router.get('/admin/orders', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { status, search } = req.query
    let query = 'SELECT * FROM esstrack_orders WHERE 1=1'
    const params = []

    if (status && status !== 'all') {
      query += ' AND status = ?'
      params.push(status)
    }

    if (search) {
      query += ' AND (customer_name LIKE ? OR phone LIKE ? OR vehicle_reg LIKE ? OR order_number LIKE ?)'
      const term = `%${search}%`
      params.push(term, term, term, term)
    }

    query += ' ORDER BY created_at DESC'
    const orders = db.prepare(query).all(...params)

    const parsed = orders.map(o => ({
      ...o,
      addons: JSON.parse(o.addons_json || '[]')
    }))

    res.json({ success: true, orders: parsed })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.patch('/admin/orders/:id/status', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { status, notes } = req.body
    const { id } = req.params

    if (notes !== undefined) {
      db.prepare('UPDATE esstrack_orders SET status = ?, notes = ? WHERE id = ?').run(status, notes, id)
    } else {
      db.prepare('UPDATE esstrack_orders SET status = ? WHERE id = ?').run(status, id)
    }

    res.json({ success: true, message: 'Order status updated.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.delete('/admin/orders/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    db.prepare('DELETE FROM esstrack_orders WHERE id = ?').run(req.params.id)
    res.json({ success: true, message: 'Order record deleted.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/admin/packages', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const packages = db.prepare('SELECT * FROM esstrack_packages ORDER BY plan_type, sort_order ASC').all()
    const addons = db.prepare('SELECT * FROM esstrack_addons ORDER BY sort_order ASC').all()

    res.json({
      success: true,
      packages: packages.map(p => ({
        ...p,
        breakdown: JSON.parse(p.breakdown_json || '[]'),
        features: JSON.parse(p.features_json || '[]')
      })),
      addons
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.put('/admin/packages/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { plan_type, badge, name, price, unit, popular, breakdown, features, sort_order, is_active } = req.body
    const { id } = req.params

    db.prepare(`
      UPDATE esstrack_packages SET
        plan_type = ?, badge = ?, name = ?, price = ?, unit = ?,
        popular = ?, breakdown_json = ?, features_json = ?, sort_order = ?, is_active = ?
      WHERE id = ?
    `).run(
      plan_type,
      badge || '',
      name,
      price,
      unit || '/Total',
      popular ? 1 : 0,
      JSON.stringify(breakdown || []),
      JSON.stringify(features || []),
      sort_order || 0,
      is_active !== undefined ? (is_active ? 1 : 0) : 1,
      id
    )

    res.json({ success: true, message: 'Package updated successfully.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/admin/packages', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { plan_type, badge, name, price, unit, popular, breakdown, features, sort_order } = req.body
    const id = crypto.randomUUID()

    db.prepare(`
      INSERT INTO esstrack_packages (
        id, plan_type, badge, name, price, unit, popular, breakdown_json, features_json, sort_order, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `).run(
      id,
      plan_type || 'rental',
      badge || '',
      name,
      price,
      unit || '/Total',
      popular ? 1 : 0,
      JSON.stringify(breakdown || []),
      JSON.stringify(features || []),
      sort_order || 0
    )

    res.status(201).json({ success: true, id, message: 'Package created.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.delete('/admin/packages/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    db.prepare('DELETE FROM esstrack_packages WHERE id = ?').run(req.params.id)
    res.json({ success: true, message: 'Package deleted.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/admin/addons', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { name, price, description, sort_order } = req.body
    const id = crypto.randomUUID()
    db.prepare('INSERT INTO esstrack_addons (id, name, price, description, sort_order) VALUES (?, ?, ?, ?, ?)').run(
      id, name, price, description || '', sort_order || 0
    )
    res.status(201).json({ success: true, id, message: 'Add-on created.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.put('/admin/addons/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { name, price, description, is_active } = req.body
    db.prepare('UPDATE esstrack_addons SET name = ?, price = ?, description = ?, is_active = ? WHERE id = ?').run(
      name, price, description || '', is_active ? 1 : 0, req.params.id
    )
    res.json({ success: true, message: 'Add-on updated.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.delete('/admin/addons/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    db.prepare('DELETE FROM esstrack_addons WHERE id = ?').run(req.params.id)
    res.json({ success: true, message: 'Add-on deleted.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/admin/inquiries', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const inquiries = db.prepare('SELECT * FROM esstrack_inquiries ORDER BY created_at DESC').all()
    res.json({ success: true, inquiries })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.patch('/admin/inquiries/:id/status', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { status } = req.body
    db.prepare('UPDATE esstrack_inquiries SET status = ? WHERE id = ?').run(status, req.params.id)
    res.json({ success: true, message: 'Inquiry status updated.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.delete('/admin/inquiries/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    db.prepare('DELETE FROM esstrack_inquiries WHERE id = ?').run(req.params.id)
    res.json({ success: true, message: 'Inquiry deleted.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/admin/stories', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const stories = db.prepare('SELECT * FROM esstrack_stories ORDER BY sort_order ASC, created_at DESC').all()
    res.json({ success: true, stories })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/admin/stories', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { title, category, location, excerpt, content, image_url, date_text, sort_order } = req.body
    const id = crypto.randomUUID()
    const slug = (title || 'story').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4)

    db.prepare(`
      INSERT INTO esstrack_stories (id, title, slug, category, location, excerpt, content, image_url, date_text, sort_order, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `).run(
      id, title, slug, category || 'Recovery', location || 'Pakistan', excerpt || '', content || '', image_url || '', date_text || 'Recent', sort_order || 0
    )

    res.status(201).json({ success: true, id, message: 'Success story published.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.put('/admin/stories/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { title, category, location, excerpt, content, image_url, date_text, sort_order, is_active } = req.body
    db.prepare(`
      UPDATE esstrack_stories SET
        title = ?, category = ?, location = ?, excerpt = ?, content = ?,
        image_url = ?, date_text = ?, sort_order = ?, is_active = ?
      WHERE id = ?
    `).run(
      title, category || 'Recovery', location || 'Pakistan', excerpt || '', content || '',
      image_url || '', date_text || 'Recent', sort_order || 0, is_active ? 1 : 0, req.params.id
    )
    res.json({ success: true, message: 'Story updated.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.delete('/admin/stories/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    db.prepare('DELETE FROM esstrack_stories WHERE id = ?').run(req.params.id)
    res.json({ success: true, message: 'Story deleted.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/admin/faqs', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const faqs = db.prepare('SELECT * FROM esstrack_faqs ORDER BY sort_order ASC, created_at ASC').all()
    res.json({ success: true, faqs })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/admin/faqs', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { question, answer, keywords, sort_order } = req.body
    const id = crypto.randomUUID()
    db.prepare('INSERT INTO esstrack_faqs (id, question, answer, keywords, sort_order, is_active) VALUES (?, ?, ?, ?, ?, 1)').run(
      id, question, answer, keywords || '', sort_order || 0
    )
    res.status(201).json({ success: true, id, message: 'FAQ created.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.put('/admin/faqs/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    const { question, answer, keywords, sort_order, is_active } = req.body
    db.prepare('UPDATE esstrack_faqs SET question = ?, answer = ?, keywords = ?, sort_order = ?, is_active = ? WHERE id = ?').run(
      question, answer, keywords || '', sort_order || 0, is_active ? 1 : 0, req.params.id
    )
    res.json({ success: true, message: 'FAQ updated.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.delete('/admin/faqs/:id', requireAuth, (req, res) => {
  try {
    initESSTrackTables()
    db.prepare('DELETE FROM esstrack_faqs WHERE id = ?').run(req.params.id)
    res.json({ success: true, message: 'FAQ deleted.' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
