// Services shown in the grid. Icon names map to entries in Icon.astro.

export const services = [
  {
    icon: "flame",
    name: "Boiler repair & servicing",
    text: "Breakdowns fixed fast and annual services to keep your heating running through winter.",
  },
  {
    icon: "bath",
    name: "Bathroom installation",
    text: "Full bathroom fits and upgrades, from a new shower to a complete refit, done cleanly.",
  },
  {
    icon: "siren",
    name: "Emergency callouts",
    text: "Burst pipe or no heating? We aim to be with you the same day across the area.",
  },
  {
    icon: "file-check",
    name: "Landlord gas certificates",
    text: "CP12 gas safety checks for landlords, booked around your tenants and turned around quickly.",
  },
  {
    icon: "droplet",
    name: "Leaks & burst pipes",
    text: "We trace the source, stop the damage and put it right — not just paper over it.",
  },
  {
    icon: "radiator",
    name: "Central heating",
    text: "Radiators, power flushes and system upgrades to get every room warm again.",
  },
] as const;
