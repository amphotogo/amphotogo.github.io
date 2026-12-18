// ============================================================================
// SITE CONFIGURATION
// Edit this file to change your brand text, contact details, social links,
// and the text on the floating green booking badge.
// ============================================================================

window.SITE_CONFIG = {
  brand: "amphotogo",
  byline: "by amrit",

  // Supabase connection (CMS database + image storage)
  supabaseUrl: "https://odtatudxcpoqgrpheeix.supabase.co",
  supabaseKey: "sb_publishable_-xGGnr7pyEQL6qBfoAO21w_aPDbZc4U",

  // Formspree endpoint (contact form emails)
  formspreeEndpoint: "https://formspree.io/f/mbgyajyo",

  // Portfolio category buttons (must match 'category' values in Supabase)
  categories: ["Portrait", "Landscape/Nature", "Festival"],

  // Social links — all use /amphotogo
  socials: [
    { name: "Instagram", url: "https://instagram.com/amphotogo" },
    { name: "Behance",   url: "https://behance.net/amphotogo" },
    { name: "Dribbble",  url: "https://dribbble.com/amphotogo" },
    { name: "YouTube",   url: "https://youtube.com/@amphotogo" },
    { name: "Facebook",  url: "https://facebook.com/amphotogo" }
  ],

  // Floating green badge settings
  bookingBadge: {
    lines: ["BOOK", "YOUR", "SLOT", "NOW"], // Each item appears on its own line
    targetSelector: "#contact"              // Where tapping the badge scrolls to
  },

  // Hero section placeholder text (update whenever your tagline is ready)
  hero: {
    title: "amphotogo",
    subtitle: "Photography portfolio — portraits, landscapes, and festival stories.",
    ctaText: "View Portfolio",
    ctaLink: "#portfolio"
  },

  // Contact section details
  contact: {
    heading: "Let's work together",
    text: "Have a shoot, collaboration, or question? Send a message below.",
    email: "hello@amphotogo.com",
    location: "India"
  }
};
