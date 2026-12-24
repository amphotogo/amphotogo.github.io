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
  
  // Contact section details
  contact: {
    heading: "Let's work together",
    text: "Have a shoot, collaboration, or question? Send a message below.",
    email: "amphotogo1@gmail.com",
    location: "Hooghly, West Bengal, India"
  }
    // --------------------------------------------------------------------------
  // PHOTOGRAPHY PACKS ("Pick your pack" section on the homepage)
  // Edit names, prices, features, or move the "Most Popular" badge here.
  // --------------------------------------------------------------------------
  packs: [
    {
      name: "The Studio Snap",
      price: "₹999",
      meta: "Photos only · 1 hr session",
      badge: "",
      features: [
        "2 Outfits",
        "10–15 photos for IG and DPs",
        "Ready in 48 hrs"
      ]
    },
    {
      name: "The Studio Clip",
      price: "₹1499",
      meta: "Reel only · 1–2 hrs session",
      badge: "Most Popular",
      features: [
        "1 to 2 outfits",
        "1 edited reel (10–30s)",
        "3 to 5 B-roll clips",
        "Ready in 48 hrs"
      ]
    },
    {
      name: "The Studio Creator",
      price: "₹1999",
      meta: "Photos + Reel · 1–3 hrs session",
      badge: "",
      features: [
        "2 to 3 lighting looks",
        "10–15 photos",
        "1 edited Reel",
        "Ready in 3 days"
      ]
    }
  ],
};
