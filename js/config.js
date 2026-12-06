/*
 * ============================================================
 *  SITE SETTINGS — edit this file to change prices, flavors,
 *  phone numbers and the contact email. Every page reads it.
 * ============================================================
 */
window.SITE = {
  businessName: "Salteñas Bolivianas",

  // Phone used for Zelle and WhatsApp (digits only, with US country code for WhatsApp)
  phoneDisplay: "312-358-3889",
  whatsappNumber: "13123583889",
  zellePhone: "312-358-3889",

  // Contact form messages are delivered here (through FormSubmit.co)
  contactEmail: "sergiobascon@gmail.com",

  // Delivery fee (set to 0 to hide the delivery option cost)
  deliveryFee: 5,

  // Flavors shown on the home page and in the order builder
  flavors: [
    {
      id: "carne",
      name: "Salteña de Carne",
      tag: "Classic",
      color: "#c8102e",
      desc: "Juicy beef stew with potatoes, peas, olive, raisin and hard-boiled egg in a sweet golden crust."
    },
    {
      id: "pollo",
      name: "Salteña de Pollo",
      tag: "Favorite",
      color: "#e8a317",
      desc: "Tender chicken in a savory, lightly sweet jigote with potatoes, peas and a touch of ají amarillo."
    },
    {
      id: "picante",
      name: "Salteña Picante",
      tag: "Spicy 🌶️",
      color: "#d9572b",
      desc: "Our beef recipe kicked up with ají colorado and locoto for those who like it hot."
    },
    {
      id: "veggie",
      name: "Salteña Vegetariana",
      tag: "Veggie",
      color: "#007a33",
      desc: "Potatoes, peas, carrots, corn and queso fresco in the same rich, juicy filling. No meat needed."
    }
  ],

  // Packs: the order builder automatically applies the best price.
  // Keep them sorted from largest to smallest.
  packs: [
    { size: 24, name: "Fiesta Pack", price: 84, note: "Perfect for parties & office breakfasts" },
    { size: 12, name: "Docena", price: 45, note: "Our most popular deal", popular: true },
    { size: 6, name: "Media Docena", price: 24, note: "Great for a family brunch" },
    { size: 1, name: "Una Salteña", price: 4.5, note: "Just craving one (or two)" }
  ],

  // Short promo shown in the banner at the top of every page
  promo: "🎉 Weekend special: order a Docena before Friday and get 1 salteña FREE!"
};
