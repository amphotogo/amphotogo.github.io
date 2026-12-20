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
  // HERO TESTIMONIALS (horizontally scrollable strip under hero buttons)
  // Edit these quotes anytime; the design updates automatically.
  // --------------------------------------------------------------------------
  testimonials: [
    {
      quote: "Made me feel completely at ease and delivered headshots that actually look like me.",
      author: "Ananya R.",
      role: "Creator"
    },
    {
      quote: "Captured the energy of our festival so naturally. Fast turnaround and zero fuss.",
      author: "Karthik M.",
      role: "Festival Organizer"
    },
    {
      quote: "Editorial portraits that elevated our entire brand launch.",
      author: "Rohan S.",
      role: "Product Brand"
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
