// The shop's product list. This is the only place products are written.
// The page shows them, and the chat reads the same list,
// so the page and the chat can never disagree.
//
// Each product has 3 simple fields:
//   name  - what the product is called
//   price - sample price in BDT
//   about - one short line about the product

export const products = [
  {
    name: 'Chain Lube Spray 400ml',
    price: 650,
    about: 'Keeps the chain smooth and quiet. Spray after every wash.',
  },
  {
    name: 'Front Brake Pads (Gixxer)',
    price: 1200,
    about: 'Sintered pads for the front disc. Strong bite, low dust.',
  },
  {
    name: 'Engine Oil 10W-40 Full Synthetic 1L',
    price: 1450,
    about: 'For 150cc bikes like the Gixxer. Change every 3,000 km.',
  },
  {
    name: 'Air Filter (Gixxer / GSX-R150)',
    price: 550,
    about: 'Clean air means better mileage. Replace when it looks dark.',
  },
  {
    name: 'Iridium Spark Plug',
    price: 950,
    about: 'Easier cold start and a cleaner burn than a normal plug.',
  },
  {
    name: 'Waterproof Phone Holder',
    price: 850,
    about: 'Holds the phone steady on rough roads. Fits most handlebars.',
  },
];
