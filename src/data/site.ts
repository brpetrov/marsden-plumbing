// All business identity, contact and SEO details for the site live here.
// Fictional demonstration business — details kept internally consistent.

export const site = {
  name: "Marsden & Son",
  fullName: "Marsden & Son Plumbing & Heating",
  tagline: "Gas Safe plumbers covering Batley & Dewsbury",
  established: 2009,
  // Ofcom numbers reserved for fictional/demo use.
  phoneDisplay: "07700 900123",
  phoneHref: "tel:+447700900123",
  whatsappDisplay: "07700 900123",
  whatsappHref: "https://wa.me/447700900123",
  email: "hello@marsdenandson.co.uk",
  gasSafeReg: "123456",
  // Web3Forms: replace with the real access key (see CLAUDE.md). Submissions land in the owner's inbox.
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  areas: ["Batley", "Dewsbury", "Birstall", "Heckmondwike", "Mirfield", "Ossett"],
  hours: [
    { day: "Monday – Friday", time: "7:30am – 6:00pm" },
    { day: "Saturday", time: "8:00am – 1:00pm" },
    { day: "Sunday", time: "Emergencies only" },
  ],
  // Google Maps embed centred on the service area — no API key required.
  mapEmbed: "https://maps.google.com/maps?q=Batley%2C%20West%20Yorkshire&z=12&output=embed",
  seo: {
    title: "Marsden & Son | Gas Safe Plumbers in Batley & Dewsbury",
    description:
      "Family-run Gas Safe plumbers covering Batley, Dewsbury and West Yorkshire. Same-day callouts, boiler repairs, bathrooms and landlord certificates. Call today.",
  },
} as const;
