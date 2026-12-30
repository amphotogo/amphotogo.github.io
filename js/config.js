// ============================================================================
// SITE CONFIGURATION
// Edit this file to change brand text, contact details, social links,
// and floating badge text.
// ============================================================================

window.SITE_CONFIG = {
  brand: "amphotogo",
  byline: "by amrit",

  // Supabase CMS database + image storage
  supabaseUrl: "https://odtatudxcpoqgrpheeix.supabase.co",
  supabaseKey: "sb_publishable_-xGGnr7pyEQL6qBfoAO21w_aPDbZc4U",

  // Formspree contact form endpoint
  formspreeEndpoint: "https://formspree.io/f/mbgyajyo",

  // Portfolio category buttons (must match 'category' values in Supabase)
  categories: ["Portrait", "Nature", "Experimental", "Festival"],

  // Social links — all use /amphotogo
  socials: [
    { name: "Instagram", url: "https://instagram.com/amphotogo" },
    { name: "Behance",   url: "https://behance.net/amphotogo" },
    { name: "Dribbble",  url: "https://dribbble.com/amphotogo" },
    { name: "YouTube",   url: "https://youtube.com/@amphotogo" },
    { name: "Facebook",  url: "https://facebook.com/amphotogo" }
  ],

  // Floating green badge
  bookingBadge: {
    lines: ["FARM", "YOUR", "AURA", "NOW"],
    targetSelector: "#contact"
  },

  // Hero placeholder text
  hero: {
    title: "Scroll-stopping portraits and headshots built for creators ready to level up",
    subtitle: "Editorial portraits and modern headshots for creators growing their social presence.",
    ctaText: "View Portfolio",
    ctaLink: "#portfolio"
  },

    // --------------------------------------------------------------------------
  // HERO OFFERINGS TYPING ANIMATION
  // Edit the list below to change what cycles inside the hero headline.
  // Each phrase is typed, paused, deleted, then the next one appears.
  // --------------------------------------------------------------------------
  heroTyping: {
    offerings: [
      "editorial portrait shoot",
      "modern headshot photoshoots",
      "experimental concept shoot",
      "fun short-form videos"
    ]
  },

    // --------------------------------------------------------------------------
  // HERO TESTIMONIALS
  // Edit quotes, names, roles, or badges here — the card design updates automatically.
  // --------------------------------------------------------------------------
  testimonials: [
    {
      author: "Arijit",
      initial: "A",
      socialPlatform: "instagram",
      socialHandle: "@doracaxe.xc_",
      socialUrl: "https://instagram.com/doracaxe.xc_",
      quote: "Each and every pic looks wonderful blessed by ur skills damn 🙏🤌"
    },
    {
      author: "Subho",
      initial: "S",
      socialPlatform: "instagram",
      socialHandle: "@clickedbysubhooo_",
      socialUrl: "https://instagram.com/clickedbysubhooo_",
      quote: "Excellent portraits and super smooth shoot experience. The photos elevated my entire profile."
    },
    {
      author: "Rupam C",
      initial: "R",
      socialPlatform: "instagram",
      socialHandle: "@rupam_university",
      socialUrl: "https://instagram.com/rupam_university",
      quote: "Bhai, incredible photos bhai. I am very happy with the results."
    }
  ],
  // --------------------------------------------------------------------------
  // PHOTOGRAPHY PACKS ("Pick your pack" section on the homepage)
  // Informational cards only. Edit names, prices, descriptions, or specs here.
  // --------------------------------------------------------------------------
  packs: [
    {
      name: "The Studio Snap",
      meta: "Photos Only · 1 - 2 hours",
      oldPrice: "₹1,299",
      price: "₹999",
      badge: "",
      featured: false,
      specs: [
        { label: "You get", value: "10 - 15 edited photos (IG & DP ready)" },
        { label: "You can bring", value: "1 outfit · 1 lighting setup" },
        { label: "Shoot time", value: "1-2 hours" },
        { label: "Ready in", value: "2 days" }
      ]
    },
    {
      name: "The Studio Clip",
      meta: "Reel Only · 1 - 2 hours",
      oldPrice: "₹1,999",
      price: "₹1,499",
      badge: "",
      featured: false,
      specs: [
        { label: "You get", value: "1 dynamic multi-angle Reel (10–30s), includes cutaway shots, captions & music sync" },
        { label: "You can bring", value: "Up to 2 outfits" },
        { label: "Shoot time", value: "1–2 hours" },
        { label: "Ready in", value: "2 days" }
      ]
    },
    {
      name: "The Studio Creator",
      meta: "Photos + Reel · 2 - 4 hours",
      oldPrice: "₹3,499",
      price: "₹1,999",
      badge: "MOST POPULAR",
      featured: true,
      specs: [
        { label: "You get", value: "10-15 edited photos + 1 dynamic multi-angle Reel (10–30s)" },
        { label: "You can bring", value: "Up to 2 outfits · 2 lighting looks" },
        { label: "Shoot time", value: "2 - 3 hours" },
        { label: "Ready in", value: "3 days" }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // OPTIONAL ADD-ONS & BOOKING TERMS (placed right after Featured Work)
  // --------------------------------------------------------------------------
  addOns: [
    "Extra edited photos: ₹150/photo (or ₹599 for 5)",
    "All unedited raw photos (Drive link): ₹499",
    "Second Reel cut (same shoot): ₹999",
    "24-hour express delivery: ₹499"
  ],

  bookingTerms: [
    "50% advance to lock your slot; balance due on shoot day.",
    "Session timer starts at your scheduled slot — please arrive 10 mins early.",
    "Includes 1 free revision round (extra revisions at ₹250).",
    "Raw files are not included unless purchased as an add-on."
  ],

  extrasCta: {
    text: "Have a question or want to lock a date?",
    buttonText: "Get in touch →",
    buttonHref: "#contact"
  },
  // Contact section details
  contact: {
    heading: "Let's work together",
    text: "Have a shoot, collaboration, or question? Send a message.",
    email: "amphotogo1@gmail.com",
    location: "Hooghly, West Bengal, India"
  }
};
