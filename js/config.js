/*
 * ============================================================
 *  SITE SETTINGS — edit this file to change prices, flavors,
 *  phone numbers and the contact email. Every page reads it.
 *
 *  Text written as { en: "...", es: "..." } is bilingual:
 *  "en" is shown in English, "es" in Spanish.
 *  (Page text lives in the HTML for English and js/i18n.js for Spanish.)
 * ============================================================
 */
window.SITE = {
  businessName: "Salteñas Bolivianas",

  // Phone used for Zelle and WhatsApp (digits only, with US country code for WhatsApp)
  phoneDisplay: "312-358-3889",
  whatsappNumber: "13123583889",
  zellePhone: "312-358-3889",

  // The contact form opens the visitor's email app addressed to this email
  contactEmail: "sergiobascon@gmail.com",

  // Delivery fee (set to 0 to make delivery free)
  deliveryFee: 5,

  // Language shown to first-time visitors whose browser is not set to Spanish
  defaultLanguage: "en",

  // Flavors shown on the home page and in the order builder
  flavors: [
    {
      id: "carne",
      name: "Salteña de Carne",
      tag: { en: "Classic", es: "Clásica" },
      color: "#c8102e",
      desc: {
        en: "Juicy beef stew with potatoes, peas, olive, raisin and hard-boiled egg in a sweet golden crust.",
        es: "Jugoso guiso de carne con papa, arvejas, aceituna, pasas y huevo duro en una masa dorada y dulce."
      }
    },
    {
      id: "pollo",
      name: "Salteña de Pollo",
      tag: { en: "Favorite", es: "Favorita" },
      color: "#e8a317",
      desc: {
        en: "Tender chicken in a savory, lightly sweet jigote with potatoes, peas and a touch of ají amarillo.",
        es: "Pollo tierno en un jigote sabroso y ligeramente dulce, con papa, arvejas y un toque de ají amarillo."
      }
    },
    {
      id: "picante",
      name: "Salteña Picante",
      tag: { en: "Spicy 🌶️", es: "Picante 🌶️" },
      color: "#d9572b",
      desc: {
        en: "Our beef recipe kicked up with ají colorado and locoto for those who like it hot.",
        es: "Nuestra receta de carne con el toque fuerte del ají colorado y el locoto, para los amantes del picante."
      }
    },
    {
      id: "veggie",
      name: "Salteña Vegetariana",
      tag: { en: "Veggie", es: "Vegetariana" },
      color: "#007a33",
      desc: {
        en: "Potatoes, peas, carrots, corn and queso fresco in the same rich, juicy filling. No meat needed.",
        es: "Papa, arvejas, zanahoria, choclo y queso fresco en el mismo relleno jugoso. ¡Sin carne!"
      }
    }
  ],

  // Packs: the order builder automatically applies the best price.
  // Keep them sorted from largest to smallest.
  packs: [
    { size: 24, name: "Fiesta Pack", price: 84,
      note: { en: "Perfect for parties & office breakfasts", es: "Perfecto para fiestas y desayunos de oficina" } },
    { size: 12, name: "Docena", price: 45, popular: true,
      note: { en: "Our most popular deal", es: "Nuestra oferta más popular" } },
    { size: 6, name: "Media Docena", price: 24,
      note: { en: "Great for a family brunch", es: "Ideal para un desayuno en familia" } },
    { size: 1, name: "Una Salteña", price: 4.5,
      note: { en: "Just craving one (or two)", es: "Para cuando se te antoja una (o dos)" } }
  ],

  // Short promo shown in the banner at the top of every page
  promo: {
    en: "🎉 Weekend special: order a Docena before Friday and get 1 salteña FREE!",
    es: "🎉 Especial de fin de semana: pide una Docena antes del viernes y llévate 1 salteña ¡GRATIS!"
  }
};
