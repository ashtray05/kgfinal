/* ============================================================
   KITS & GIGGLES — SITE SETTINGS
   Edit the values below. Nothing else needs touching for
   contact details, links and form delivery.
   ============================================================ */
window.KG_CONFIG = {
  // WhatsApp number: country code + number, digits only (no +, no spaces)
  whatsapp: "6588678047",
  whatsappDisplay: "+65 8867 8047",

  instagram: "https://www.instagram.com/kitsandgiggles.sg/",
  tiktok: "https://www.tiktok.com/@kitsandgiggles.sg",
  email: "kits.giggles.sg@gmail.com",

  /* Where order / enquiry notifications go.
     1. Create a free form at https://formspree.io (or web3forms.com)
     2. Paste its endpoint here, e.g. "https://formspree.io/f/abcdwxyz"
     Every order, corporate enquiry and contact message is then emailed to
     the owners. While this is empty, forms fall back to opening WhatsApp
     with the message pre-filled. */
  formEndpoint: "",

  // Custom kit builder rules (mirrors the current Cocoacart form)
  builder: {
    basePrice: 30,           // Custom Kit price
    requireFullBalloons: true // true = must pick exactly 5 bundles (25 balloons)
  }
};
