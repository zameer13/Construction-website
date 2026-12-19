// Content from the old A & A site, with every personal detail left out. Varkaro Builders is made up.
const img = (name) => `./img/${name}.webp`;
export { img };

export const builds = [
  { no: '01', name: 'Homes', from: 1600, img: img('home4-960'), alt: 'A white two-storey house with a flat roof and tall windows', href: 'pricing.html#plans' },
  { no: '02', name: 'Apartments', from: 2000, img: img('app2-960'), alt: 'An apartment block with balconies and awnings', href: 'pricing.html#plans' },
  { no: '03', name: 'Villas', from: 2500, img: img('villa3-960'), alt: 'A white villa with a long pool in front of it', href: 'pricing.html#plans' },
  { no: '04', name: 'Additional decor', from: 100, img: img('pool3-960'), alt: 'A swimming pool between palm trees and a garden', href: 'pricing.html#decor' },
];

export const plans = [
  { key: 'silver', name: 'Silver Essence', short: 'Silver', rates: { home: 1600, apartment: 2000, villa: null },
    feats: ['Premium foundation package', 'Contemporary design templates', 'Smart space optimisation'],
    img: img('home4-960'), alt: 'A white house with a flat roof against the sky', tone: 'bone' },
  { key: 'gold', name: 'Gold Horizon', short: 'Gold', rates: { home: 1800, apartment: 2200, villa: null },
    feats: ['All Silver features', 'Premium material upgrades', 'Custom layout options'],
    img: img('house3-960'), alt: 'A house with arched windows covered in pink bougainvillea', tone: 'paper' },
  { key: 'diamond', name: 'Diamond Elite', short: 'Diamond', rates: { home: 2000, apartment: 2500, villa: 2500 },
    feats: ['All Gold features', 'Luxury tech integration', 'Architectural consultation'],
    img: img('villa4-960'), alt: 'A white two-storey house with a balcony above a pool', tone: 'clay' },
  { key: 'platinum', name: 'Platinum Legacy', short: 'Platinum', rates: { home: 2200, apartment: 2700, villa: 2700 },
    feats: ['All Diamond features', 'Bespoke design service', 'Concierge project management'],
    img: img('villa5-960'), alt: 'A villa lit up at dusk with glass balconies', tone: 'night' },
];

export const planRows = [
  { label: 'Granite finish', vals: ['Staircase', 'Staircase and balcony', 'Whole house', 'Whole house'] },
  { label: 'POP work in hall and bedrooms', vals: [true, true, true, true] },
  { label: 'Wardrobes and kitchen cabinets', vals: [false, false, true, true] },
  { label: 'Full interior finish', vals: [false, false, false, true] },
  { label: 'Lift', vals: [false, false, false, true] },
];

export const specs = [
  ['Steel', 'TMT 550, 12 mm and 16 mm rods'], ['Cement', 'Birla Super, 53 grade'],
  ['Plaster', 'UltraTech cement'], ['Blocks', 'M-sand, 6-inch blocks'],
  ['Main door', 'Teak wood'], ['Frames', 'Red sal wood'],
  ['Windows', 'UPVC or aluminium sliding'], ['Electrical', 'High-grade wiring and switches'],
  ['Floor tiles', '2×4 ft, up to ₹40 per sq ft'], ['Wall paint', 'Asian Tractor Emulsion, 3 coats'],
  ['Kitchen and bath', 'Granite slabs, tiles up to ₹30 per sq ft'], ['Plumbing', 'Astral or Supreme pipes'],
];

export const decor = [
  { name: 'Front or rooftop garden', price: '100–200', img: img('garden3-960'), alt: 'Garden steps between planted beds and a lawn' },
  { name: 'Swimming pool', price: '150', img: img('pool2-960'), alt: 'A villa with a long blue pool' },
  { name: 'Pool and front garden', price: '250', img: img('villa4-960'), alt: 'A white house with a pool and a garden' },
  { name: 'Pool, front and rooftop garden', price: '300', img: img('villa3-960'), alt: 'A villa above a pool with planted terraces' },
];

export const gallery = [
  { src: img('villa2-960'), alt: 'A modern house with a dark roof over a planted front garden', w: 'tall' },
  { src: img('home_inti-960'), alt: 'A bright living room with a leather sofa and an open kitchen', w: 'wide' },
  { src: img('villa1-960'), alt: 'A white villa with clean flat walls under a blue sky', w: 'tall' },
  { src: img('house3-960'), alt: 'A house with arched windows covered in pink bougainvillea', w: 'mid' },
  { src: img('inti5-960'), alt: 'A calm bedroom with soft light', w: 'tall' },
  { src: img('villa5-960'), alt: 'A villa lit up at dusk with glass balconies', w: 'wide' },
];

export const values = [
  { name: 'Quality', text: 'Branded steel, cement and fittings in every plan.' },
  { name: 'Innovation', text: 'Smart layouts and modern design from the first drawing.' },
  { name: 'Trust', text: 'One rate per square foot, written into your plan.' },
  { name: 'Excellence', text: 'Spaces that meet, and then exceed, what you expected.' },
];

export const inr = (n) => n.toLocaleString('en-IN');
