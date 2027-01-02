/**
 * siteData.js - Single source of truth for all site content.
 *
 * Rules:
 * 1. All titles, paragraphs, buttons, links and image paths live ONLY in this file.
 * 2. The HTML files define structure / styling only - no hard-coded copy or image paths.
 * 3. Images use relative paths (assets/xxx.jpg).
 * 4. To change layout/styling, edit the HTML files and never touch this file.
 */

window.siteData = {
  /* Shared inline SVG icons - single source of truth for social/WA icons */
  icons: {
    facebook: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"Facebook\"> <circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#1877F2\"/> <path d=\"M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z\" fill=\"#FFFFFF\" transform=\"translate(9.82, 6) scale(0.0390625)\"/> </svg>",
    instagram: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"Instagram\"> <defs> <linearGradient id=\"ig-grad\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"> <stop offset=\"0%\" stop-color=\"#FEDA75\"/> <stop offset=\"25%\" stop-color=\"#FA7E1E\"/> <stop offset=\"50%\" stop-color=\"#D62976\"/> <stop offset=\"75%\" stop-color=\"#962FBF\"/> <stop offset=\"100%\" stop-color=\"#4F5BD5\"/> </linearGradient> </defs> <rect width=\"32\" height=\"32\" rx=\"8\" fill=\"url(#ig-grad)\"/> <rect x=\"7\" y=\"7\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\"/> <circle cx=\"16\" cy=\"16\" r=\"4.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\"/> <circle cx=\"21.3\" cy=\"10.7\" r=\"1.3\" fill=\"#FFFFFF\"/> </svg>",
    twitter: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"X (Twitter)\"> <circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#000000\"/> <path d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\" fill=\"#FFFFFF\" transform=\"translate(8.56, 8.56) scale(0.62)\"/> </svg>",
    whatsapp: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"WhatsApp\"> <circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#25D366\"/> <path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z\" fill=\"#FFFFFF\" transform=\"translate(6, 6) scale(0.8333)\"/> </svg>",
  },
  /* Monochrome glyphs (inherit currentColor) - drawer CTA icons */
  iconsMono: {
    envelope: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Email\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3.5 7l8.5 6 8.5-6\"/></svg>",
    facebook: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"Facebook\"><path d=\"M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z\" fill=\"currentColor\" transform=\"translate(9.82, 6) scale(0.0390625)\"/></svg>",
    instagram: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"Instagram\"><rect x=\"5\" y=\"5\" width=\"22\" height=\"22\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><circle cx=\"16\" cy=\"16\" r=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><circle cx=\"22.2\" cy=\"9.8\" r=\"1.6\" fill=\"currentColor\"/></svg>",
    twitter: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"X (Twitter)\"><path d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\" fill=\"currentColor\" transform=\"translate(8.56, 8.56) scale(0.62)\"/></svg>",
    whatsapp: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"WhatsApp\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z\" fill=\"currentColor\" transform=\"translate(6, 6) scale(0.8333)\"/></svg>"
  },
  meta: {
    lang: "en",
    title: "AEONREALM | Health Tech Recovery Systems"
  },

  /* Bump this when you replace images with the same filenames.
     It forces browsers to re-download assets instead of showing the old cached image. */
  siteUrl: "https://aeonrealms.com", /* PLACEHOLDER: replace with real domain */
  assetVersion: "20261218d",

  /* ===== Homepage ROI calculator ===== */
  roi: {
    tagNum: "03",
    label: "ROI / INVESTMENT RETURN",
    heading: "Return on investment",
    intro: "Estimate payback with your own pricing, daily traffic and operating days.",
    fields: {
      cost: "DEVICE COST",
      price: "PRICE PER SESSION",
      customers: "CUSTOMERS / DAY",
      customersUnit: "/day",
      days: "OPERATING DAYS / YEAR",
      daysUnit: "/year"
    },
    v3Label: "V3",
    v1Label: "V1",
    customLabel: "Custom",
    currency: "¥",
    results: {
      daily: "DAILY REVENUE",
      dailyUnit: "receipts / day",
      annual: "ANNUAL REVENUE",
      annualUnit: "receipts / year",
      payback: "PAYBACK PERIOD",
      paybackUnit: "days to break even"
    },
    formula: "PAYBACK = DEVICE COST ÷ (PRICE PER SESSION × CUSTOMERS PER DAY)",
    presets: { V3: 43000, V1: 30000 },
    defaults: { price: 150, customers: 3, days: 365, custom: 40000 }
  },

  brand: {
    name: "AEONREALM",
    tagline: "HEALTH TECH",
    homeHref: "index.html",
    description: "A health-technology brand fusing PEMF, dual-wavelength red light, VAT vibration and hydrogen therapy for fast, comfortable recovery."
  },

  nav: [
    { label: "Home", href: "index.html", active: true },
    { label: "About AEONREALM", href: "about.html" },
    { label: "Products", href: "products.html" },
    { label: "ROI", href: "index.html#roi" },
    { label: "Applications", href: "scenes.html" },
    { label: "Service", href: "service.html" }
  ],

  whatsapp: {
    label: "WhatsApp",
    href: "https://wa.me/8618625072570",
    ctaLabel: "Contact us on WhatsApp"
  },

  email: {
    label: "Email",
    ctaLabel: "Email us",
    href: "mailto:aeonrealm2020@gmail.com"
  },

  labels: {
    heroImage: "Hero Image",
    clickToProduct: "Click image to view product",
    clickToKnowMore: "Tap the product image to learn more",
    prevColor: "Previous color",
    nextColor: "Next color",
    switchHint: "SWIPE LEFT / RIGHT TO SWITCH COLORS · 5 FINISHES",
    /* Template placeholders are resolved by the render script. */
    numTemplate: "{series} · {index}",
    badgeTemplate: "IMG {index} — SERIES {series} / {color}",
    imageAltTemplate: "{title} in {color}",
    imageAltFallback: "{title}"
  },

  products: {
    A: {
      title1: "AEONREALM CHAMBER",
      title2: "V3",
      display: "V3",
      description: "PEMF, 660/850 nm red light, VAT vibration and hydrogen therapy in one system. Custom color is available — contact our team to specify your finish.",
      stageNum: "SERIES V3 / PRODUCT VIEW",
      tabLabel: "V3",
      href: "product-a.html",
      colors: [
        { name: "Glacier White", c1: "#f7f9fa", c2: "#e6ebef", image: "assets/product-a-01.jpg" },
        { name: "Stellar Black", c1: "#dfe2e5", c2: "#b9bec4", image: "assets/product-a-02.jpg" }
      ]
    },
    B: {
      title1: "AEONREALM CHAMBER",
      title2: "V1",
      display: "V1",
      description: "PEMF, 660/850 nm red light, VAT vibration and hydrogen therapy in one system. Custom color and texture selection is supported — tap the image for the full feature breakdown.",
      stageNum: "SERIES V1 / PRODUCT VIEW",
      tabLabel: "V1",
      href: "product-b.html",
      colors: [
        { name: "Moonlight Silver", c1: "#f4f6f7", c2: "#e1e5e8", image: "assets/product-b-01.jpg" }
      ]
    }
  },

  socials: [
    { key: "facebook", label: "Facebook", footerLabel: "Facebook", href: "https://www.facebook.com/tommy.huang.5059" },
    { key: "instagram", label: "Instagram", footerLabel: "Instagram", href: "https://www.instagram.com/h18625072570" },
    { key: "twitter", label: "Twitter", footerLabel: "Twitter / X", href: "https://twitter.com/" },
    { key: "whatsapp", label: "WhatsApp", footerLabel: "WhatsApp", href: "https://wa.me/8618625072570" }
  ],

  footer: {
    exploreTitle: "Explore",
    socialTitle: "Social",
    copyright: "© 2026 AEONREALM HEALTH TECH. ALL RIGHTS RESERVED.",
    note: "Digital product catalog · Grayscale label edition v2.0"
  },

  /* ===== Shared copy ===== */
  shared: {
    productLab: "Product",
    colorLab: "COLOR / FINISH",
    colorNameTemplate: "{index} {color}",
    seriesKTemplate: "Series {series} · Product overview",
    waConsult: "Order via WhatsApp",
    learnMore: "Learn more",
    seriesLab: "Series · 5 finishes",
    cardDesc: "PEMF · 660/850 nm red light · VAT vibration · Hydrogen · 5 finishes"
  },

  /* ===== Core technologies (About / product pages) ===== */
  tech: {
    markNum: "02",
    markText: "TECHNOLOGY / CORE TECH",
    small: "Four in one",
    heading: "Four Core Technologies",
    intro: "PEMF, red light, VAT vibration and hydrogen therapy work in synergy — multi-dimensional synergy, empowering wellness from every dimension.",
    items: [
      { num: "01", tag: "TECH / 01", title: "PEMF Pulsed Electromagnetic Field", desc: "Low-frequency pulses act at the cellular level to support circulation and the body's natural repair, revitalizing you from within." },
      { num: "02", tag: "TECH / 02", title: "660 / 850 nm Dual-Wavelength Red Light", desc: "Red and near-infrared wavelengths work together to reach deeper skin layers, revive cell activity and enhance radiance." },
      { num: "03", tag: "TECH / 03", title: "VAT Vibration", desc: "High-frequency vibration eases muscle tension and delivers an immersive, comfortable relaxation experience." },
      { num: "04", tag: "TECH / 04", title: "Hydrogen Therapy", desc: "Molecular hydrogen acts as an antioxidant, helping neutralize free radicals for a new approach to wellness from the inside out." }
    ]
  },

  /* ===== Page content ===== */
  pages: {
    about: {
      title: "About AEONREALM | Health Tech",
      markNum: "01", markText: "ABOUT / AEONREALM",
      small: "Our story", heading: "About AEONREALM",
      tileNum: "08", tileLab: "Brand", tileBadge: "IMG 08 — ABOUT AEONREALM",
      image: "assets/about-01.jpg",
      lead: "Technology that helps the body bounce back, faster.",
      paragraphs: [
        "AEONREALM focuses on wellness technology, combining PEMF pulsed electromagnetic fields, 660/850 nm dual-wavelength red light, high-frequency VAT vibration and hydrogen therapy. With core technology developed in-house, we deliver safe, effective and comfortable wellness experiences to users worldwide.",
        "Our products are sold in many countries, backed by strong research and continuous product innovation."
      ],
      stats: [
        { value: "14", label: "YEARS" },
        { value: "49", label: "COUNTRIES" },
        { value: "600+", label: "PATENTS" }
      ]
    },

    products: {
      title: "Products | AEONREALM V3 & V1",
      markNum: "01", markText: "PRODUCTS / FLAGSHIP",
      small: "Our products", heading: "Products",
      intro: "Two flagship models. Click to view detailed information.",
      cards: [
        { key: "A", num: "V3", k: "Series V3", title: "AEONREALM V3", badge: "IMG — AEONREALM V3",
          href: "product-a.html", waHref: "https://wa.me/8618625072570?text=I%27d%20like%20to%20know%20more%20about%20AEONREALM%20V3" },
        { key: "B", num: "V1", k: "Series V1", title: "AEONREALM V1", badge: "IMG — AEONREALM V1",
          href: "product-b.html", waHref: "https://wa.me/8618625072570?text=I%27d%20like%20to%20know%20more%20about%20AEONREALM%20V1" }
      ]
    },

    productA: {
      title: "AEONREALM V3 | Recovery System Overview",
      title1: "AEONREALM V3",
      k: "Series V3 · Product overview",
      key: "A",
      heroDesc: "Four technologies in one system: PEMF, 660/850 nm dual-wavelength red light, VAT vibration and hydrogen therapy.",
      otherHref: "product-b.html", otherLabel: "View AEONREALM V1",
      images: ["assets/product-a-01.jpg", "assets/product-a-02.jpg"]
    },

    productB: {
      title: "AEONREALM V1 | Recovery System Overview",
      title1: "AEONREALM V1",
      k: "Series V1 · Product overview",
      key: "B",
      heroDesc: "Four technologies in one system: PEMF, 660/850 nm dual-wavelength red light, VAT vibration and hydrogen therapy.",
      otherHref: "product-a.html", otherLabel: "View AEONREALM V3",
      images: ["assets/product-b-01.jpg"]
    },

    scenes: {
      title: "Applications | AEONREALM",
      markNum: "01", markText: "SCENES / APPLICATIONS",
      small: "Everyday use", heading: "Applications",
      intro: "To Wellness. And beyond",
      items: [
        { num: "01", badge: "IMG 01", cap: "Premium spa", en: "SPA", image: "assets/scene-01.jpg" },
        { num: "02", badge: "IMG 02", cap: "Premium fitness center", en: "GYM", image: "assets/scene-02.jpg" },
        { num: "03", badge: "IMG 03", cap: "Five-star hotel", en: "HOTEL", image: "assets/scene-03.jpg" },
        { num: "04", badge: "IMG 04", cap: "High-end aesthetics clinic", en: "CLINIC", image: "assets/scene-04.jpg" }
      ]
    },

    service: {
      title: "Service Center | AEONREALM",
      markNum: "01", markText: "SERVICE / SUPPORT",
      small: "We care", heading: "Service Center",
      intro: "From purchase to after-sales support, we've got you covered.",
      items: [
        { title: "1-Year Warranty", desc: "Official authentic product with a full one-year warranty." },
        { title: "Worldwide Shipping", desc: "Delivered to over 49 countries, right to your door." },
        { title: "Online Support", desc: "WhatsApp support, seven days a week." }
      ],
      contact: {
        markNum: "02", markText: "CONTACT / GET IN TOUCH",
        heading: "Contact Us",
        desc: "Questions about products, pricing or partnership? Message us on WhatsApp and our team will reply right away. Or email us at aeonrealm2020@gmail.com.",
        btnLabel: "Contact us on WhatsApp"
      }
    }
  }
};
