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
    lines: ["BOOK", "YOUR", "SLOT", "NOW"],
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
      author: "P. Sushama Kumari",
      initial: "P",
      meta: "2 weeks ago",
      badge: "New",
      quote: "Made me feel completely at ease and delivered headshots that actually look like me. Highly recommend to any creator."
    },
    {
      author: "Aswathi K P",
      initial: "A",
      meta: "Creator",
      badge: "",
      quote: "Excellent portraits and super smooth shoot experience. The photos elevated my entire profile."
    },
    {
      author: "Cinthu Vignesh",
      initial: "C",
      meta: "Brand Shoot",
      badge: "Verified",
      quote: "Very sharp editorial shots and great communication throughout. Highly recommended for brands and personal projects."
    }
  ],
  
  // Contact section details
  contact: {
    heading: "Let's work together",
    text: "Have a shoot, collaboration, or question? Send a message below.",
    email: "amphotogo1@gmail.com",
    location: "Hooghly, West Bengal, India"
  }
};
