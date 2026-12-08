/* ==========================================================================
   HANSA MOBILE & TECH ACCESSORIES
   Product Catalog, Repair Services, Tickets & Site Data
   Static JavaScript — No Dependencies
   ========================================================================== */

window.APEX_DATA = {

  // =========================================================
  // BRAND DETAILS
  // =========================================================

  brand: {
    name: 'Hansa Mobile & Tech Accessories',
    shortName: 'Hansa Mobile',
    tagline: 'Mobile Phone Repairs & Quality Tech Accessories',

    phone: '+94712761202',
    whatsapp: '+94712761202',
    email: 'hansamobile@gmail.com',

    address: '117/11 Batawala, Padukka, Sri Lanka',
    hours: 'Monday - Saturday: 8:00 AM - 7:00 PM',

    currency: 'LKR',
    currencySymbol: 'Rs.',

    location: 'Padukka, Sri Lanka',

    social: {
      facebook: '',
      instagram: '',
      tiktok: ''
    }
  },


  // =========================================================
  // PRODUCT CATEGORIES
  // =========================================================

  categories: [
    {
      id: 'all',
      name: 'All Products',
      label: 'All Products'
    },
    {
      id: 'cables',
      name: 'Cables',
      label: 'Data Cables'
    },
    {
      id: 'chargers',
      name: 'Chargers',
      label: 'Chargers'
    },
    {
      id: 'phone-accessories',
      name: 'Phone Accessories',
      label: 'Phone Accessories'
    },
    {
      id: 'audio',
      name: 'Audio',
      label: 'Audio Accessories'
    },
    {
      id: 'lighting',
      name: 'Lighting',
      label: 'LED & Lighting'
    },
    {
      id: 'other',
      name: 'Other Accessories',
      label: 'Other Accessories'
    }
  ],


  // =========================================================
  // PRODUCTS
  // =========================================================

  products: [

    {
      id: 'HM001',
      name: 'Mico Cable',
      price: 550,
      compareAtPrice: 650,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      colors: ['Black', 'White'],
      category: 'cables',
      categoryLabel: 'Cables',
      rating: 4.8,
      reviewsCount: 12,
      shortDesc: 'Quality charging and data cable.',
      badge: 'Popular'
    },

    {
      id: 'HM002',
      name: 'Type-C Cable',
      price: 750,
      compareAtPrice: 900,
      image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=800',
      colors: ['Black', 'White'],
      category: 'cables',
      categoryLabel: 'Cables',
      rating: 4.8,
      reviewsCount: 8,
      shortDesc: 'Type-C charging and data cable.',
      badge: 'Popular'
    },

    {
      id: 'HM003',
      name: '3110 Tripod',
      price: 0,
      compareAtPrice: 0,
      image: 'https://images.unsplash.com/photo-1606986628253-4f5e8c6b6f5e?w=800',
      colors: ['Black'],
      category: 'other',
      categoryLabel: 'Accessories',
      rating: 4.7,
      reviewsCount: 5,
      shortDesc: 'Portable tripod. Extended: 1020mm. Folded: 350mm. Weight: 420g.',
      badge: 'New'
    },

    {
      id: 'HM004',
      name: '3-in-1 100W Night Light Cable',
      price: 1900,
      compareAtPrice: 2200,
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800',
      colors: ['Black'],
      category: 'cables',
      categoryLabel: 'Cables',
      rating: 4.9,
      reviewsCount: 6,
      shortDesc: '3-in-1 100W charging cable with night light.',
      badge: 'Featured'
    },

    {
      id: 'HM005',
      name: 'Type-C Data Cable',
      price: 900,
      compareAtPrice: 1100,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
      colors: ['Black', 'White'],
      category: 'cables',
      categoryLabel: 'Cables',
      rating: 4.8,
      reviewsCount: 9,
      shortDesc: 'Type-C data transfer and charging cable.',
      badge: ''
    }

  ],


  // =========================================================
  // REPAIR BRANDS
  // =========================================================

  repairBrands: [

    {
      id: 'apple',
      name: 'Apple',
      logo: 'apple',
      models: [
        'iPhone 16 Series',
        'iPhone 15 Series',
        'iPhone 14 Series',
        'iPhone 13 Series',
        'iPhone 12 Series',
        'iPhone 11 Series',
        'iPhone XR',
        'iPhone X'
      ]
    },

    {
      id: 'samsung',
      name: 'Samsung',
      logo: 'samsung',
      models: [
        'Galaxy S Series',
        'Galaxy A Series',
        'Galaxy M Series',
        'Galaxy Note Series'
      ]
    },

    {
      id: 'oppo',
      name: 'Oppo',
      logo: 'oppo',
      models: [
        'Oppo A Series',
        'Oppo F Series',
        'Oppo Reno Series'
      ]
    },

    {
      id: 'xiaomi',
      name: 'Xiaomi',
      logo: 'xiaomi',
      models: [
        'Redmi Series',
        'Redmi Note Series',
        'Poco Series'
      ]
    },

    {
      id: 'honor',
      name: 'Honor',
      logo: 'honor',
      models: [
        'Honor X Series',
        'Honor Magic Series'
      ]
    }

  ],


  // =========================================================
  // REPAIR SERVICES
  // =========================================================

  repairServices: [

    {
      id: 'display',
      name: 'Display Replacement',
      description: 'Broken, cracked or damaged mobile phone display replacement.',
      price: 'Contact for Price',
      icon: 'smartphone'
    },

    {
      id: 'battery',
      name: 'Battery Replacement',
      description: 'Mobile phone battery replacement service.',
      price: 'Contact for Price',
      icon: 'battery-charging'
    },

    {
      id: 'charging',
      name: 'Charging Port Repair',
      description: 'Charging port inspection and repair.',
      price: 'Contact for Price',
      icon: 'plug'
    },

    {
      id: 'software',
      name: 'Software Repair',
      description: 'Software troubleshooting and related services.',
      price: 'Contact for Price',
      icon: 'settings'
    },

    {
      id: 'other',
      name: 'Other Repairs',
      description: 'Contact us for other mobile phone repair requirements.',
      price: 'Contact for Price',
      icon: 'wrench'
    }

  ],


  // =========================================================
  // DEMO REPAIR TICKETS
  // =========================================================

  demoTickets: [],


  // =========================================================
  // CUSTOMER TESTIMONIALS
  // =========================================================

  testimonials: [

    {
      name: 'Customer',
      location: 'Sri Lanka',
      rating: 5,
      message: 'Quality mobile accessories at reasonable prices.'
    },

    {
      name: 'Customer',
      location: 'Sri Lanka',
      rating: 5,
      message: 'Good selection of mobile accessories and repair services.'
    },

    {
      name: 'Customer',
      location: 'Sri Lanka',
      rating: 5,
      message: 'Friendly service and affordable prices.'
    }

  ],


  // =========================================================
  // FREQUENTLY ASKED QUESTIONS
  // =========================================================

  faqs: [

    {
      question: 'What mobile phone brands do you support?',
      answer: 'We support popular brands including Apple, Samsung, Oppo, Xiaomi, Redmi, Poco and Honor.'
    },

    {
      question: 'Do you provide display replacement services?',
      answer: 'Yes. We provide mobile phone display replacement services. Contact us with your phone model to check availability and pricing.'
    },

    {
      question: 'How can I check product availability?',
      answer: 'Contact us through WhatsApp or phone to check current stock and prices.'
    },

    {
      question: 'Can I order products through WhatsApp?',
      answer: 'Yes. You can contact us through WhatsApp to place an order and get product information.'
    },

    {
      question: 'Do repair prices vary depending on the phone model?',
      answer: 'Yes. Repair prices depend on the phone model, part quality and availability. Contact us for an accurate quotation.'
    },

    {
      question: 'Where is Hansa Mobile located?',
      answer: 'We are located at 117/11 Batawala, Padukka, Sri Lanka.'
    }

  ]

};
