/* ==========================================================================
   APEXCELL — Catalog, Repair Matrix, Tickets & Site Data
   Zero-dependency static JS module (works via file:// and any static host)
   ========================================================================== */

window.APEX_DATA = {
  brand: {
    name: 'ApexCell',
    tagline: 'Precision Mobile Repair & Flagship Tech Gear',
    phone: '+1 (800) 555-0194',
    whatsapp: '+18005550194',
    email: 'lab@apexcell.tech',
    address: '420 Silicon Blvd, Suite 104, Downtown Tech District',
    hours: 'Mon – Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 6:00 PM'
  },

  categories: [
    { id: 'all', label: 'All Gear' },
    { id: 'cases', label: 'MagSafe Cases' },
    { id: 'chargers', label: 'GaN & Wireless' },
    { id: 'audio', label: 'Audio & ANC' },
    { id: 'power', label: 'Power Banks' },
    { id: 'cables', label: 'Cables & Mounts' },
    { id: 'protection', label: 'Screen & Lens' },
    { id: 'tools', label: 'Pro Toolkits' }
  ],

  products: [
    {
      id: 'aramid-magsafe-pro',
      name: 'ApexAramid MagSafe Pro Case',
      category: 'cases',
      categoryLabel: 'MagSafe Cases',
      compatibility: ['iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 15 Pro Max', 'Samsung S24 Ultra'],
      price: 54.00,
      compareAtPrice: 68.00,
      rating: 4.9,
      reviewsCount: 342,
      badge: 'Best Seller',
      inStock: true,
      stockCount: 28,
      colors: ['Carbon Obsidian', 'Titanium Slate', 'Deep Cobalt'],
      image: 'assets/images/prod-magsafe-case.jpg',
      shortDesc: '600D aerospace aramid weave with N52 neodymium MagSafe ring and anodized aluminum bezel.',
      description: 'Engineered from genuine 600D aerospace-grade aramid fiber, the ApexAramid MagSafe Pro delivers 10ft drop protection at just 1.1mm thin. Features a flush CNC-machined camera bezel and ultra-strong N52 magnetic array for rock-solid Qi2 and MagSafe lock.',
      specs: {
        Material: '600D Aramid Fiber + TPU Bumper',
        MagnetStrength: 'N52 Neodymium (18N Hold)',
        DropRating: '3.0m / 10ft MIL-STD-810G',
        Weight: '26g Ultra-Light',
        Thickness: '1.1 mm'
      },
      features: [
        'Microfiber-lined interior prevents back-glass micro-scratches',
        'Tactile CNC aluminum action & volume buttons',
        'Raised 1.4mm anodized camera & screen lip',
        'Zero signal interference for 5G, Wi-Fi 7 & NFC'
      ]
    },
    {
      id: 'pulsebuds-pro-anc',
      name: 'PulseBuds Pro ANC (Gen 3)',
      category: 'audio',
      categoryLabel: 'Audio & ANC',
      compatibility: ['iPhone / iOS', 'Android / Universal', 'Bluetooth 5.4'],
      price: 149.00,
      compareAtPrice: 189.00,
      rating: 4.8,
      reviewsCount: 218,
      badge: 'Flagship Audio',
      inStock: true,
      stockCount: 14,
      colors: ['Obsidian / Chrome', 'Matte Titanium'],
      image: 'assets/images/prod-earbuds.jpg',
      shortDesc: '48dB adaptive hybrid ANC, 11mm beryllium drivers, LDAC Lossless & 38-hour USB-C/Qi case.',
      description: 'Studio-reference wireless audio tuned by acoustic engineers. PulseBuds Pro Gen 3 combines custom 11mm beryllium-coated dynamic drivers with real-time 48dB adaptive noise cancellation, 6-mic AI wind-cut calling, and seamless multipoint switching.',
      specs: {
        Drivers: '11mm Beryllium Dynamic',
        ANC: 'Up to 48dB Adaptive Hybrid',
        BatteryLife: '9h Buds / 38h Total w/ Case',
        Codec: 'LDAC, AAC, SBC (BT 5.4)',
        WaterResistance: 'IP55 Sweat & Rain Proof'
      },
      features: [
        'Low-latency 45ms Game Mode for mobile esports',
        'Wireless Qi charging + 10-min USB-C fast top-up (4h playback)',
        'Custom 8-band EQ & spatial head-tracking',
        'Memory foam + medical silicone ear tips included'
      ]
    },
    {
      id: 'voltcore-100w-gan',
      name: 'VoltCore 100W GaN 3-Port Charger',
      category: 'chargers',
      categoryLabel: 'GaN & Wireless',
      compatibility: ['Universal USB-C', 'iPhone 16 / 15', 'Samsung 45W PPS', 'MacBook / iPad'],
      price: 69.00,
      compareAtPrice: 85.00,
      rating: 4.9,
      reviewsCount: 410,
      badge: 'Fast Charge',
      inStock: true,
      stockCount: 42,
      colors: ['Gunmetal Gray', 'Stealth Black'],
      image: 'assets/images/prod-gan-charger.svg',
      shortDesc: 'Gallium Nitride (GaN III) palm-sized brick with dual 100W USB-C PD 3.1 + 30W USB-A.',
      description: 'Replace three bulky power bricks with one precision-cooled 100W GaN III adapter. Supports Samsung Super Fast Charging 2.0 (45W PPS), iPhone 35W fast charge (0–60% in 25 mins), and full-speed MacBook Pro charging simultaneously.',
      specs: {
        MaxOutput: '100W Total PD 3.1 / PPS',
        Ports: '2x USB-C + 1x USB-A',
        Technology: 'GaN III Thermal Matrix',
        Safety: 'ActiveTemp 200x/sec Monitoring',
        Prongs: 'Foldable Travel Plug'
      },
      features: [
        '40% smaller footprint than standard 96W OEM bricks',
        'Dynamic load balancing across all 3 ports',
        'Supports PPS, PD 3.1, QC 4.0+ and FCP protocols',
        '24-month replacement warranty'
      ]
    },
    {
      id: 'magsnap-qi2-pad',
      name: 'MagSnap 15W Qi2 Wireless Pad',
      category: 'chargers',
      categoryLabel: 'GaN & Wireless',
      compatibility: ['iPhone 16 / 15 / 14 / 13 / 12', 'Qi2 Android Phones', 'AirPods / Buds'],
      price: 45.00,
      compareAtPrice: 55.00,
      rating: 4.8,
      reviewsCount: 176,
      badge: 'Qi2 Certified',
      inStock: true,
      stockCount: 31,
      colors: ['Anodized Matte Black'],
      image: 'assets/images/prod-wireless-pad.jpg',
      shortDesc: 'CNC aluminum Qi2 magnetic charger with integrated 1.8m Kevlar-braided USB-C cord.',
      description: 'Official Qi2-certified 15W fast magnetic wireless charging pad milled from a single block of matte-anodized aluminum for superior heat dissipation—keeping battery health peak while charging fast.',
      specs: {
        Output: '15W Official Qi2 Fast Wireless',
        Cable: '1.8m Integrated Braided USB-C',
        Chassis: 'CNC Aluminum + Soft Silicone Face',
        Thickness: '6.2 mm Ultra-Slim',
        Input: 'USB-C PD 20W+ Recommended'
      },
      features: [
        'Aluminum thermal sink runs 8°C cooler than plastic pads',
        'Zero-slip silicone surface protects glass phone backs',
        'Foreign object & over-voltage protection',
        'Compatible with all MagSafe & Qi2 cases'
      ]
    },
    {
      id: 'titancell-10k-powerbank',
      name: 'TitanCell 10K MagSafe Power Bank',
      category: 'power',
      categoryLabel: 'Power Banks',
      compatibility: ['iPhone 16–12 Series', 'Universal USB-C'],
      price: 79.00,
      compareAtPrice: 95.00,
      rating: 4.9,
      reviewsCount: 289,
      badge: 'New Arrival',
      inStock: true,
      stockCount: 19,
      colors: ['Natural Titanium', 'Graphite Black'],
      image: 'assets/images/prod-powerbank.svg',
      shortDesc: '10,000mAh high-density silicon-anode cell in a 13.5mm brushed titanium shell with 30W USB-C.',
      description: 'All-day backup power that disappears on the back of your phone. TitanCell 10K uses next-gen high-density lithium-polymer cells inside a cool-touch aluminum shell, delivering 15W Qi2 wireless and 30W bidirectional USB-C fast charging.',
      specs: {
        Capacity: '10,000 mAh / 38.5Wh (Airline Safe)',
        WirelessOut: '15W Qi2 Magnetic',
        WiredInOut: '30W USB-C PD Bidirectional',
        Thickness: '13.5 mm',
        Weight: '185 g'
      },
      features: [
        'Charges iPhone 16 Pro nearly 2 full cycles',
        'Flush design never blocks triple-camera bumps',
        'Pass-through charging turns it into a desktop pad',
        '4-stage recessed cyan LED battery gauge'
      ]
    },
    {
      id: 'kevlarflow-240w-cable',
      name: 'KevlarFlow 240W USB-C Cable (2m)',
      category: 'cables',
      categoryLabel: 'Cables & Mounts',
      compatibility: ['Universal USB-C', 'iPhone 16 / 15', 'Samsung Galaxy', 'Laptops'],
      price: 24.00,
      compareAtPrice: 32.00,
      rating: 5.0,
      reviewsCount: 520,
      badge: 'Lifetime Tested',
      inStock: true,
      stockCount: 85,
      colors: ['Charcoal Weave', 'Electric Cyan'],
      image: 'assets/images/prod-cable.jpg',
      shortDesc: 'E-Marker 240W PD 3.1 double-braided Kevlar nylon cable rated for 50,000+ bend cycles.',
      description: 'Built to outlast your devices. KevlarFlow features an E-Marker smart chip for full 240W Extended Power Range delivery, reinforced laser-welded zinc-alloy heads, and a tangle-free double-braided aramid jacket.',
      specs: {
        PowerRating: '240W (48V/5A) USB PD 3.1',
        Length: '2.0 Meters (6.6 ft)',
        BendLifespan: '50,000+ Lab Tested Bends',
        DataRate: 'USB 2.0 / 480 Mbps Sync',
        Jacket: 'Double-Braided Aramid Nylon'
      },
      features: [
        'Includes silicone magnetic cable organizer strap',
        'Slim anodized connector fits inside rugged cases',
        'E-Marker chip protects battery IC from surges',
        '5-year ApexCell replacement guarantee'
      ]
    },
    {
      id: 'sapphireshield-9h-glass',
      name: 'SapphireShield 9H AR Screen Glass',
      category: 'protection',
      categoryLabel: 'Screen & Lens',
      compatibility: ['iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 15 Series', 'Samsung S24 Ultra'],
      price: 34.00,
      compareAtPrice: 44.00,
      rating: 4.9,
      reviewsCount: 394,
      badge: 'Anti-Reflective',
      inStock: true,
      stockCount: 64,
      colors: ['Crystal Clear AR', '28° Privacy Tint'],
      image: 'assets/images/prod-screen-glass.svg',
      shortDesc: 'Aluminosilicate sapphire-coated 9H glass with dust-free auto-alignment applicator tray.',
      description: 'Optical-grade screen armor that keeps your OLED display looking bare. Treated with an anti-reflective (AR) layer that cuts outdoor glare by 65% and an electroplated oleophobic coating that resists smudges.',
      specs: {
        Hardness: '9H Double-Tempered Aluminosilicate',
        Clarity: '99.4% Light Transmittance + AR',
        Thickness: '0.33 mm Edge-to-Edge',
        Applicator: 'Auto-Dust-Pull Alignment Box',
        PackSize: '2-Pack + Lab Cleaning Kit'
      },
      features: [
        'Installs bubble-free in 15 seconds with alignment box',
        'Ultrasonic fingerprint sensor compatible (S24 Ultra)',
        'Case-friendly micro-curved 2.5D perimeter',
        'Free in-store installation at any ApexCell lab'
      ]
    },
    {
      id: 'aerolock-car-mount',
      name: 'AeroLock MagSafe Car Charger',
      category: 'cables',
      categoryLabel: 'Cables & Mounts',
      compatibility: ['iPhone 16–12 Series', 'All MagSafe Cases'],
      price: 59.00,
      compareAtPrice: 74.00,
      rating: 4.8,
      reviewsCount: 164,
      badge: '15W Cooling',
      inStock: true,
      stockCount: 22,
      colors: ['Anodized Black'],
      image: 'assets/images/prod-car-mount.svg',
      shortDesc: 'Active-vented 15W magnetic car mount with steel hook lock that never slips on rough roads.',
      description: 'Built for bumpy commutes and sharp turns. AeroLock pairs an industrial steel twist-lock vent hook with dual-ring N52 magnets and a subtle ambient LED ring so you can dock your phone one-handed in the dark.',
      specs: {
        Output: '15W Fast Magnetic Wireless',
        MountType: 'Steel Hook Vent + Dash Pad Included',
        Rotation: '360° Smooth Ball-Joint',
        Included: '30W Dual Car Adapter + USB-C Cable'
      },
      features: [
        'Holds up to 2.2kg vertical pull force',
        'Passive rear airflow fins prevent summer overheating',
        'One-handed portrait to landscape rotation',
        'Soft ambient cyan night halo'
      ]
    },
    {
      id: 'dockstation-3in1-qi2',
      name: 'DockStation 3-in-1 Qi2 Aluminum Stand',
      category: 'chargers',
      categoryLabel: 'GaN & Wireless',
      compatibility: ['iPhone + Apple Watch + AirPods', 'Qi2 Phones + Buds'],
      price: 129.00,
      compareAtPrice: 159.00,
      rating: 4.9,
      reviewsCount: 147,
      badge: 'Desk Essential',
      inStock: true,
      stockCount: 11,
      colors: ['Space Gray Aluminum'],
      image: 'assets/images/prod-charging-stand.svg',
      shortDesc: 'Weighted CNC aluminum 3-device wireless hub with fast Watch charging & StandBy mode tilt.',
      description: 'Clean up your nightstand or studio desk. DockStation powers your smartphone at 15W Qi2, fast-charges your smartwatch, and tops up your wireless earbuds simultaneously with a single hidden rear USB-C cable.',
      specs: {
        PhonePad: '15W Qi2 Magnetic Tilt (0–45°)',
        WatchPuck: '5W Fast Watch Charge',
        BasePad: '5W Earbuds Wireless Zone',
        Build: 'Bead-Blasted Solid Aluminum (620g)',
        Adapter: '40W GaN Brick Included'
      },
      features: [
        'Weighted anti-tip base enables one-handed phone removal',
        'Supports iOS StandBy horizontal clock mode',
        '40W wall adapter and 1.5m braided cable in box',
        'Sleep-friendly dim status LED'
      ]
    },
    {
      id: 'optiarmor-lens-guard',
      name: 'OptiArmor Titanium Lens Guard',
      category: 'protection',
      categoryLabel: 'Screen & Lens',
      compatibility: ['iPhone 16 Pro / Pro Max', 'iPhone 15 Pro / Pro Max', 'Samsung S24 Ultra'],
      price: 29.00,
      compareAtPrice: 38.00,
      rating: 4.7,
      reviewsCount: 205,
      badge: 'Sapphire Glass',
      inStock: true,
      stockCount: 53,
      colors: ['Natural Titanium', 'Black Titanium', 'Desert Titanium'],
      image: 'assets/images/prod-camera-guard.svg',
      shortDesc: 'Individual CNC titanium rings with AR sapphire glass for zero night-flare photo clarity.',
      description: 'Protect $400 worth of pro camera sensors without degrading low-light shots. Each ring snaps cleanly over individual lenses with zero flash-bleed and full compatibility with slim cases.',
      specs: {
        RingMaterial: 'Grade-5 PVD Titanium Alloy',
        Glass: 'Sapphire-Coated AR Optical',
        LightLoss: '< 0.2% (Zero Night Flare)',
        Seal: '3M Waterproof Adhesive Ring'
      },
      features: [
        'Color-matched to factory titanium finishes',
        'Includes quick-press alignment jig & removal tool',
        'Case-compatible low-profile rings'
      ]
    },
    {
      id: 'apexlab-driver-kit',
      name: 'ApexLab CNC Precision Bit Driver Kit',
      category: 'tools',
      categoryLabel: 'Pro Toolkits',
      compatibility: ['Smartphones', 'Laptops', 'Consoles', 'Drones'],
      price: 49.00,
      compareAtPrice: 64.00,
      rating: 5.0,
      reviewsCount: 118,
      badge: 'Lab Grade',
      inStock: true,
      stockCount: 16,
      colors: ['Anodized Slate'],
      image: 'assets/images/prod-toolkit.jpg',
      shortDesc: '32 S2 hardened steel magnetic micro-bits with knurled bearing-swivel CNC aluminum drivers.',
      description: 'The exact precision drivers used on our flagship repair benches. Milled from knurled aircraft aluminum with Japanese ball-bearing swivel caps and magnetized S2 tool-steel bits for Pentalobe, Tri-point Y000, Torx, and Phillips.',
      specs: {
        Bits: '32x Hardened S2 Tool Steel (60 HRC)',
        Handles: 'Knurled CNC Aluminum w/ Swivel Top',
        Extras: 'Carbon Pry Spudgers + ESD Tweezers',
        Case: 'Magnetic Billet Storage Tray'
      },
      features: [
        'Includes iPhone P2 Pentalobe & Y000 Tri-point bits',
        'Laser-etched bit size markings',
        'Lifetime tip-breakage replacement'
      ]
    },
    {
      id: 'cryocase-thermal-shell',
      name: 'CryoCase Graphene Gaming Shell',
      category: 'cases',
      categoryLabel: 'MagSafe Cases',
      compatibility: ['iPhone 16 Pro Max', 'iPhone 15 Pro Max', 'Samsung S24 Ultra'],
      price: 44.00,
      compareAtPrice: 56.00,
      rating: 4.8,
      reviewsCount: 132,
      badge: 'Cooling Tech',
      inStock: true,
      stockCount: 24,
      colors: ['Stealth Carbon'],
      image: 'assets/images/prod-magsafe-case.jpg',
      shortDesc: 'Graphene heat-spreader backplate drops sustained gaming temperatures by up to 4.5°C.',
      description: 'Built for mobile gamers and 4K ProRes creators. CryoCase embeds a high-conductivity graphene thermal layer and MagSafe cooler contact plate to keep SoC frame rates locked with zero thermal throttling.',
      specs: {
        ThermalCore: 'Multi-Layer Graphene Sheet',
        CoolingBoost: 'Up to -4.5°C Peak Load',
        MagSafe: 'N52 Cooler & Charger Ready',
        Weight: '31 g'
      },
      features: [
        'Works natively with magnetic Peltier phone coolers',
        'Textured micro-grip side rails for landscape play',
        'Reinforced corner air-pockets'
      ]
    }
  ],

  repairBrands: [
    {
      brand: 'Apple iPhone',
      id: 'apple',
      models: [
        {
          name: 'iPhone 16 Pro Max / 16 Pro',
          repairs: [
            { id: 'screen', title: '120Hz ProMotion OLED Display', price: 289, time: '40 mins', warranty: '12 Months', grade: 'OEM Pulled / Original Spec', desc: 'True Tone & Face ID transfer preserved with factory waterproof seal re-application.' },
            { id: 'battery', title: 'High-Density Battery Replacement', price: 99, time: '25 mins', warranty: '12 Months', grade: 'Zero-Cycle OEM Spec', desc: 'Restores 100% peak performance and full battery health diagnostics.' },
            { id: 'backglass', title: 'Titanium Frame Back Glass', price: 149, time: '60 mins', warranty: '12 Months', grade: 'OEM MagSafe Glass', desc: 'Precision back glass swap preserving wireless coil & NFC.' },
            { id: 'port', title: 'USB-C Charging Port & Mic Flex', price: 109, time: '45 mins', warranty: '12 Months', grade: 'OEM Flex Assembly', desc: 'Fixes slow PD charging, loose cables, and Data/CarPlay drops.' },
            { id: 'camera', title: '48MP Triple Camera / OIS Module', price: 189, time: '45 mins', warranty: '12 Months', grade: 'Original Sensor Module', desc: 'Resolves blurry focus, camera shake, or black viewfinder.' },
            { id: 'logic', title: 'Water Damage & Micro-Soldering', price: 149, time: '2–4 hrs', warranty: '6 Months', grade: 'Board-Level Lab Service', desc: 'Ultrasonic cleaning + microscope IC/rail micro-soldering diagnostics.' }
          ]
        },
        {
          name: 'iPhone 15 Pro Max / 15 Pro / 15',
          repairs: [
            { id: 'screen', title: 'Super Retina XDR OLED Screen', price: 239, time: '35 mins', warranty: '12 Months', grade: 'OEM Original Spec', desc: 'Full Dynamic Island OLED assembly with True Tone programming.' },
            { id: 'battery', title: 'Zero-Cycle Battery Swap', price: 89, time: '25 mins', warranty: '12 Months', grade: 'OEM Spec Cell', desc: 'Fresh adhesive gaskets and 100% capacity verification.' },
            { id: 'backglass', title: 'MagSafe Rear Glass Replacement', price: 119, time: '50 mins', warranty: '12 Months', grade: 'OEM Rear Glass', desc: 'Clean, factory-flush finish without disturbing internal coils.' },
            { id: 'port', title: 'USB-C Port Assembly', price: 95, time: '40 mins', warranty: '12 Months', grade: 'OEM Flex', desc: 'Full fast-charge and USB 3 data restoration.' },
            { id: 'camera', title: 'Pro Camera / Lens Glass Fix', price: 159, time: '40 mins', warranty: '12 Months', grade: 'Original Module', desc: 'Sapphire lens or full sensor module swap.' },
            { id: 'logic', title: 'Liquid & Motherboard Recovery', price: 129, time: '2–4 hrs', warranty: '6 Months', grade: 'Micro-Soldering Lab', desc: 'No-fix, no-fee diagnostic + board level trace repair.' }
          ]
        },
        {
          name: 'iPhone 14 / 13 / 12 Series',
          repairs: [
            { id: 'screen', title: 'OLED Display Replacement', price: 149, time: '30 mins', warranty: '12 Months', grade: 'Soft OLED / OEM', desc: 'Crisp factory color accuracy, 120Hz (Pro) and True Tone intact.' },
            { id: 'battery', title: 'Battery Replacement', price: 69, time: '20 mins', warranty: '12 Months', grade: 'High-Capacity Cell', desc: 'Eliminates random shutdowns and sluggish CPU throttling.' },
            { id: 'backglass', title: 'Laser Back Glass Restoration', price: 89, time: '60 mins', warranty: '12 Months', grade: 'Factory Spec Glass', desc: 'Automated laser separation for seamless fit.' },
            { id: 'port', title: 'Lightning Charging Port', price: 75, time: '35 mins', warranty: '12 Months', grade: 'OEM Port Flex', desc: 'Fixes intermittent charging and accessory errors.' },
            { id: 'camera', title: 'Rear / Face ID Camera Repair', price: 119, time: '40 mins', warranty: '12 Months', grade: 'Original Spec', desc: 'Restores sharp focus and portrait depth.' },
            { id: 'logic', title: 'Audio IC / Baseband / Liquid Fix', price: 119, time: '2–4 hrs', warranty: '6 Months', grade: 'Micro-Soldering Lab', desc: 'Tristar/Hydra charging IC & water damage rescue.' }
          ]
        }
      ]
    },
    {
      brand: 'Samsung Galaxy',
      id: 'samsung',
      models: [
        {
          name: 'Galaxy S24 Ultra / S23 Ultra',
          repairs: [
            { id: 'screen', title: 'Dynamic AMOLED 2X + Frame', price: 279, time: '45 mins', warranty: '12 Months', grade: 'Samsung Service Pack', desc: 'Genuine service-pack AMOLED with ultrasonic fingerprint calibration.' },
            { id: 'battery', title: '5000mAh OEM Battery Swap', price: 79, time: '30 mins', warranty: '12 Months', grade: 'Samsung Service Pack', desc: 'Restores 45W Super Fast Charging 2.0 performance.' },
            { id: 'backglass', title: 'Gorilla Glass Victus Back', price: 79, time: '30 mins', warranty: '12 Months', grade: 'OEM Rear Cover', desc: 'Includes fresh water-resistance sealing tape.' },
            { id: 'port', title: 'USB-C Sub-Board Replacement', price: 75, time: '30 mins', warranty: '12 Months', grade: 'Original Sub-PBA', desc: 'Solves moisture alert errors and loose USB-C ports.' },
            { id: 'camera', title: '200MP / 10x Periscope Module', price: 169, time: '45 mins', warranty: '12 Months', grade: 'Original Sensor', desc: 'Crystal-clear zoom and OIS stabilization restored.' },
            { id: 'logic', title: 'Board & Liquid Diagnostics', price: 129, time: '2–4 hrs', warranty: '6 Months', grade: 'Micro-Soldering Lab', desc: 'PMIC, display connector & ultrasonic cleaning.' }
          ]
        },
        {
          name: 'Galaxy Z Fold 6 / Z Flip 6',
          repairs: [
            { id: 'screen', title: 'Foldable Inner / Cover AMOLED', price: 389, time: '90 mins', warranty: '12 Months', grade: 'Samsung Service Pack', desc: 'Includes factory hinge alignment and screen film.' },
            { id: 'battery', title: 'Dual-Cell Battery Replacement', price: 109, time: '45 mins', warranty: '12 Months', grade: 'OEM Dual Pack', desc: 'Replaces both internal cells for balanced endurance.' },
            { id: 'backglass', title: 'Rear Armor Glass Panel', price: 89, time: '35 mins', warranty: '12 Months', grade: 'Original Panel', desc: 'Clean rear glass replacement.' },
            { id: 'port', title: 'Hinge Flex / USB-C Sub-Board', price: 129, time: '60 mins', warranty: '12 Months', grade: 'OEM Ribbon / PBA', desc: 'Fixes audio/Wi-Fi drop when unfolding.' },
            { id: 'camera', title: 'Main Camera Assembly', price: 139, time: '45 mins', warranty: '12 Months', grade: 'Original Module', desc: 'Full autofocus & OIS restoration.' },
            { id: 'logic', title: 'Foldable Hinge & Water Rescue', price: 149, time: '3–5 hrs', warranty: '6 Months', grade: 'Lab Specialist', desc: 'Precision hinge brush clean & board recovery.' }
          ]
        }
      ]
    },
    {
      brand: 'Google Pixel',
      id: 'pixel',
      models: [
        {
          name: 'Pixel 9 Pro XL / 9 / 8 Pro',
          repairs: [
            { id: 'screen', title: 'Actua OLED Display Assembly', price: 219, time: '40 mins', warranty: '12 Months', grade: 'Google Genuine Part', desc: 'Includes under-display fingerprint calibration.' },
            { id: 'battery', title: 'OEM Battery Replacement', price: 79, time: '30 mins', warranty: '12 Months', grade: 'Google Genuine Cell', desc: 'Full fast-charge and thermal sensor check.' },
            { id: 'backglass', title: 'Matte Rear Glass Panel', price: 89, time: '35 mins', warranty: '12 Months', grade: 'OEM Back Glass', desc: 'Precision adhesive sealing.' },
            { id: 'port', title: 'USB-C Port Soldered Repair', price: 99, time: '60 mins', warranty: '12 Months', grade: 'Board Micro-Solder', desc: 'Clean micro-soldered USB-C port swap.' },
            { id: 'camera', title: 'Camera Visor Glass / Sensor', price: 129, time: '40 mins', warranty: '12 Months', grade: 'Original Module', desc: 'Protects Laser AF and periscope optics.' },
            { id: 'logic', title: 'Liquid & Bootloop Recovery', price: 119, time: '2–4 hrs', warranty: '6 Months', grade: 'Micro-Soldering Lab', desc: 'Deep ultrasonic clean and data-safe recovery.' }
          ]
        }
      ]
    },
    {
      brand: 'Xiaomi & OnePlus',
      id: 'android',
      models: [
        {
          name: 'OnePlus 12 / Xiaomi 14 Ultra',
          repairs: [
            { id: 'screen', title: 'LTPO AMOLED Curved Display', price: 199, time: '45 mins', warranty: '12 Months', grade: 'Original Service Pack', desc: 'Includes optical fingerprint re-calibration.' },
            { id: 'battery', title: '100W SuperVOOC Dual Battery', price: 75, time: '30 mins', warranty: '12 Months', grade: 'OEM High-Rate Cell', desc: 'Full 80W–120W fast charging compatibility.' },
            { id: 'backglass', title: 'Ceramic / Vegan Back Cover', price: 79, time: '30 mins', warranty: '12 Months', grade: 'Original Rear Shell', desc: 'Factory finish restoration.' },
            { id: 'port', title: 'Fast-Charge USB-C Sub-Board', price: 69, time: '30 mins', warranty: '12 Months', grade: 'Original Flex', desc: 'Restores Warp/SuperVOOC handshake.' },
            { id: 'camera', title: 'Leica / Hasselblad Lens & Sensor', price: 139, time: '45 mins', warranty: '12 Months', grade: 'Original Module', desc: 'Optical clarity and gimbal OIS check.' },
            { id: 'logic', title: 'Board & Liquid Micro-Soldering', price: 119, time: '2–4 hrs', warranty: '6 Months', grade: 'Micro-Soldering Lab', desc: 'PMIC & RF recovery.' }
          ]
        }
      ]
    }
  ],

  demoTickets: {
    'APX-2048': {
      id: 'APX-2048',
      device: 'iPhone 16 Pro Max (256GB Natural Titanium)',
      service: '120Hz ProMotion OLED Display + Sapphire Glass',
      customer: 'K. Perera',
      technician: 'Marcus Vance (Lead Apple Micro-Tech)',
      step: 4,
      eta: 'Ready for Pickup Today',
      estimate: '$289.00',
      warranty: '12-Month ApexShield Warranty',
      updatedAt: '18 mins ago',
      notes: 'Original True Tone data transferred via programmer. Water-resistance perimeter gasket sealed and vacuum-tested. Passed 18-point QA checklist.'
    },
    'APX-5519': {
      id: 'APX-5519',
      device: 'Samsung Galaxy S24 Ultra',
      service: 'Water Damage Ultrasonic Clean + USB-C Sub-Board',
      customer: 'D. Silva',
      technician: 'Elena Rostova (Board Specialist)',
      step: 3,
      eta: 'Today, 5:30 PM',
      estimate: '$149.00',
      warranty: '6-Month Lab Warranty',
      updatedAt: '42 mins ago',
      notes: 'Corrosion removed under trinocular microscope. Replaced shorted backlight filter capacitor; currently running 2-hour stress & fast-charge soak test.'
    },
    'APX-7731': {
      id: 'APX-7731',
      device: 'Google Pixel 9 Pro',
      service: 'OEM Battery Replacement + Port Diagnostics',
      customer: 'R. Fernando',
      technician: 'Liam Chen (Senior Mobile Tech)',
      step: 2,
      eta: 'Today, 4:15 PM',
      estimate: '$79.00',
      warranty: '12-Month ApexShield Warranty',
      updatedAt: '12 mins ago',
      notes: 'Device checked in and 14-point pre-repair diagnostics completed. Old cell safely discharged and removed; installing zero-cycle OEM battery.'
    }
  },

  testimonials: [
    {
      name: 'Liam Carter',
      role: 'iPhone 16 Pro Max Screen + MagSafe Case',
      rating: 5,
      quote: 'Shattered my OLED at noon, walked out at 12:40 PM with True Tone, Face ID, and waterproof seal 100% intact. Grabbed the Aramid MagSafe case too—unreal quality.'
    },
    {
      name: 'Nadia Al-Mansoor',
      role: 'Galaxy S24 Ultra Micro-Soldering',
      rating: 5,
      quote: 'Two other shops told me my water-damaged motherboard was dead. ApexCell recovered every single photo and got the phone running like day one.'
    },
    {
      name: 'Devon Brooks',
      role: 'VoltCore 100W GaN & PulseBuds Pro',
      rating: 5,
      quote: 'Their in-house accessories rival brands twice the price. The 100W GaN charger runs cool charging both my MacBook Air and phone simultaneously.'
    }
  ],

  faqs: [
    {
      q: 'How fast do standard screen and battery repairs take?',
      a: 'Most iPhone, Samsung Galaxy, and Pixel screen or battery replacements are completed in 25 to 45 minutes while you wait in our lounge or browse the accessories bar.'
    },
    {
      q: 'Do you erase my phone data during a repair?',
      a: 'No. Hardware repairs (screens, batteries, ports, cameras, back glass) never require wiping your device. We also offer ESD-safe offline diagnostics without needing your passcode unless you opt into full post-repair camera/audio QA.'
    },
    {
      q: 'What does your 12-Month ApexShield Warranty cover?',
      a: 'Every OEM-spec replacement part and labor service is backed for 12 full months against touch glitches, dead pixels, battery swelling, or adhesive lift. Accidental re-cracks are covered at 30% loyalty discount.'
    },
    {
      q: 'Do your repairs maintain factory water resistance?',
      a: 'Yes! Whenever we open a water-resistant smartphone, we clean the frame rails and apply a fresh OEM die-cut perimeter gasket, followed by a pressure seal test.'
    },
    {
      q: 'Are your accessories MagSafe & Qi2 certified for fast wireless charging?',
      a: 'All ApexCell magnetic cases, pads, stands, and power banks use N52 neodymium arrays and Qi2-certified coils for full 15W fast wireless output without overheating.'
    },
    {
      q: 'What happens if my water-damaged phone cannot be fixed?',
      a: 'We operate on a strict No-Fix, No-Fee policy for standard board diagnostics. If a logic board is beyond economical recovery, you pay $0 for the repair attempt.'
    }
  ]
};
