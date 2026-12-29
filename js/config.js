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
      name: "Studio Snap",
      descLead: "Just photos.",
      descText: "Fresh pictures for your profile and Instagram.",
      price: "₹999",
      badge: "",
      featured: false,
      specs: [
        { label: "You get", value: "10–15 photos" },
        { label: "You can bring", value: "2 outfits" },
        { label: "Shoot time", value: "1 hour" },
        { label: "Ready in", value: "2 days" }
      ]
    },
    {
      name: "Studio Clip",
      descLead: "Just video.",
      descText: "A short Reel ready to post.",
      price: "₹1,499",
      badge: "",
      featured: false,
      specs: [
        { label: "You get", value: "1 edited Reel (10–30 sec) with dynamic multi-angle video, including cutaway shots, captions & music sync" },
        { label: "You can bring", value: "1–2 outfits" },
        { label: "Shoot time", value: "1–2 hours" },
        { label: "Ready in", value: "2 days" }
      ]
    },
    {
      name: "Studio Creator",
      descLead: "Photos and video.",
      descText: "Both from one visit.",
      price: "₹1,999",
      badge: "MOST POPULAR",
      featured: true,
      specs: [
        { label: "You get", value: "10–15 photos + 1 edited Reel with dynamic multi-angle video, including cutaway shots, captions & music sync" },
        { label: "Variety", value: "2–3 lighting styles" },
        { label: "Shoot time", value: "1–3 hours" },
        { label: "Ready in", value: "3 days" }
      ]
    }
  ],
  // Contact section details
  contact: {
    heading: "Let's work together",
    text: "Have a shoot, collaboration, or question? Send a message.",
    email: "amphotogo1@gmail.com",
    location: "Hooghly, West Bengal, India"
  }
};
