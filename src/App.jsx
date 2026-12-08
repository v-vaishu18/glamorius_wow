import { useEffect, useRef, useState } from 'react'

// Product photos, lifestyle shots and reels are served from Buywow's own CDNs.
const MEDIA = 'https://media.buywow.in/'
const SITE = 'https://www.buywow.in/images/'
const STREAM = 'https://customer-mvokijgcwoovygu8.cloudflarestream.com/'

// Builds a product gallery from the CDN naming pattern: <base>-gallery-<n>-<version>.jpg
const gallery = (base, name, count = 4, version = 'v1') =>
  Array.from({ length: count }, (_, index) => ({
    src: `${MEDIA}${base}-gallery-${index + 1}-${version}.jpg`,
    alt: `${name}, product photo ${index + 1}`,
  }))

const brands = {
  wss: 'WOW Skin Science',
  wls: 'WOW Life Science',
  nd: 'Nature Derma',
  bc: 'Body Cupid',
}

// Every product on the Products page, in the bag, and at checkout comes from this list.
// Each id must be unique, and each value in `categories` must match an id in productCategories.
const productList = [
  {
    id: 'onion-oil',
    name: 'Onion Anti-Hairfall Oil',
    brand: brands.wss,
    line: 'Hair oil with onion, black seed & collagen',
    size: '150 ml',
    form: 'Hair Oil',
    categories: ['hair'],
    price: 499,
    mrp: 499,
    rating: { score: 4.8, count: 7189 },
    base: 'wow-skin-science/pdp/onion-collagen-hair-oil',
    title: 'WOW Skin Science Onion Anti-Hairfall Oil with Collagen · 150 ml',
    taglines: [
      '🧅 Red onion seed oil, black seed oil and collagen',
      '💪 Strength and fall control • Growth and thinning care',
      '👉 Care that starts with what’s inside.',
    ],
    highlights: [
      'Helps strengthen hair from the roots',
      'Supports hair-fall control with regular use',
      'Red onion seed oil, black seed oil and collagen',
      'Comb applicator reaches the scalp directly',
      'Non-sticky, light feel after the massage',
      'Free from mineral oil, silicones and parabens',
    ],
    tag: 'Bestseller',
    about: 'The bestselling WOW onion hair oil. Massaged into the scalp before the wash for stronger-feeling, fuller-looking hair.',
    specs: [
      ['Size', '150 ml with comb applicator'],
      ['Key actives', 'Onion seed oil, black seed oil, collagen'],
      ['Free from', 'Mineral oil, silicones, parabens'],
      ['For', 'Hair fall, thinning, weak roots'],
    ],
    use: ['Part the hair into sections.', 'Apply along the scalp with the comb nozzle.', 'Massage for 5 minutes, leave on 1–2 hours.', 'Wash with a mild shampoo.'],
  },
  {
    id: 'acv-shampoo',
    name: 'Apple Cider Vinegar Shampoo',
    brand: brands.wss,
    line: 'Organics shampoo for oily & greasy hair',
    size: '250 ml',
    form: 'Shampoo',
    categories: ['hair'],
    price: 333,
    mrp: 333,
    rating: { score: 4.9, count: 5402 },
    base: 'wow-skin-science/pdp/acv-anti-dandruff-shampoo',
    highlights: [
      'Clarifies an oily, greasy scalp',
      'Helps with flakes and dandruff build-up',
      'Leaves hair light, bouncy and fresh',
      'No sulphates, no parabens, no silicones',
    ],
    tag: 'Top rated',
    about: 'A clarifying apple cider vinegar shampoo for oily scalps and greasy roots.',
    specs: [
      ['Size', '250 ml'],
      ['Key actives', 'Apple cider vinegar'],
      ['Free from', 'Sulphates, parabens, silicones'],
      ['For', 'Oily scalp, dandruff, greasy roots'],
    ],
  },
  {
    id: 'onion-shampoo',
    name: 'Onion Hairfall Control Shampoo',
    brand: brands.wss,
    line: 'Shampoo with onion & collagen',
    size: '250 ml',
    form: 'Shampoo',
    categories: ['hair'],
    price: 459,
    mrp: 459,
    rating: { score: 4.9, count: 4541 },
    base: 'wow-skin-science/pdp/onion-collagen-shampoo',
    highlights: [
      'Onion and collagen in a daily cleanse',
      'Helps reduce hair fall from breakage',
      'Gentle lather, soft finish',
      'Pairs with the onion hair oil and conditioner',
    ],
    tag: 'Bestseller',
    about: 'The onion shampoo that follows the oil: a gentle cleanse for hair-fall prone hair.',
    specs: [
      ['Size', '250 ml'],
      ['Key actives', 'Onion, collagen'],
      ['Free from', 'Sulphates, parabens'],
      ['For', 'Hair fall, weak and thinning hair'],
    ],
  },
  {
    id: 'onion-conditioner',
    name: 'Onion Conditioner',
    brand: brands.wss,
    line: 'Conditioner with onion & collagen',
    size: '300 ml',
    form: 'Conditioner',
    categories: ['hair'],
    price: 429,
    mrp: 429,
    rating: { score: 5.0, count: 3483 },
    base: 'wow-skin-science/pdp/onion-collagen-conditioner',
    highlights: [
      'Detangles and softens after the wash',
      'Helps reduce breakage while combing',
      'Smooth, frizz-free finish',
      'Completes the onion hair routine',
    ],
    about: 'A softening onion conditioner that finishes the hair-fall routine.',
    specs: [
      ['Size', '300 ml'],
      ['Key actives', 'Onion, collagen'],
      ['Free from', 'Parabens, mineral oil'],
      ['For', 'Tangles, breakage, dry lengths'],
    ],
  },
  {
    id: 'rosemary-oil',
    name: 'Rosemary Hair Growth Oil',
    brand: brands.wss,
    line: 'Rosemary & biotin hair oil',
    size: '200 ml',
    form: 'Hair Oil',
    categories: ['hair'],
    price: 399,
    mrp: 399,
    rating: { score: 4.5, count: 233 },
    base: 'wow-skin-science/pdp/rosemary-biotin-hair-oil-100ml',
    galleryCount: 1,
    highlights: [
      'Rosemary and biotin for the scalp',
      'Supports thicker-looking hair',
      'Light oil that massages in easily',
    ],
    about: 'Rosemary hair oil with biotin, for hair that looks fuller and feels stronger.',
    specs: [
      ['Size', '200 ml'],
      ['Key actives', 'Rosemary, biotin'],
      ['For', 'Thinning, hair growth care'],
    ],
  },
  {
    id: 'rosemary-spray',
    name: 'Rosemary + Biotin Hair Water Spray',
    brand: brands.wss,
    line: 'Pro hair growth water spray',
    size: '200 ml',
    form: 'Hair Spray',
    categories: ['hair'],
    price: 399,
    mrp: 399,
    rating: { score: 4.2, count: 49 },
    base: 'wow-skin-science/pdp/rosemary-water-spray',
    highlights: [
      'Helps reduce hair breakage',
      'Water-based, no greasy feel',
      'Spray on the scalp, no rinse',
    ],
    tag: 'Bestseller',
    about: 'A leave-in rosemary water for the scalp, for days you skip the oil.',
    specs: [
      ['Size', '200 ml spray'],
      ['Key actives', 'Rosemary, biotin'],
      ['For', 'Breakage, thinning, daily scalp care'],
    ],
  },
  {
    id: 'ubtan-face-wash',
    name: 'Ubtan Foaming Face Wash',
    brand: brands.wss,
    line: 'Foaming face wash with ubtan & turmeric',
    size: '150 ml',
    form: 'Face Wash',
    categories: ['skin'],
    price: 479,
    mrp: 479,
    rating: { score: 4.7, count: 481 },
    base: 'wow-skin-science/pdp/ubtan-foaming',
    galleryVersion: 'v2',
    highlights: [
      'Ubtan, turmeric and saffron in a rich foam',
      'Cleanses and brightens dull skin',
      'Soft, comfortable skin after the rinse',
    ],
    about: 'The classic ubtan face wash, in a foam pump for a quick, bright cleanse.',
    specs: [
      ['Size', '150 ml foam pump'],
      ['Key actives', 'Ubtan, turmeric, saffron'],
      ['For', 'Dull skin, tan, daily cleansing'],
    ],
  },
  {
    id: 'vitamin-c-face-wash',
    name: 'Vitamin C Brightening Face Wash',
    brand: brands.nd,
    line: 'Derm-led face wash with 3-O-ethyl ascorbic acid',
    size: '175 ml',
    form: 'Face Wash',
    categories: ['skin'],
    price: 499,
    mrp: 499,
    base: 'nature-derma/pdp/vitc',
    highlights: [
      'Vitamin C brightens dull skin',
      'Cleans without stripping',
      'Fragrance free, pH balanced, soap free',
      'Allantoin and glycerin keep skin comfortable',
      'Free from parabens, sulphates and silicones',
    ],
    tag: 'New',
    about: 'A gentle, derm-led vitamin C face wash for morning and night.',
    specs: [
      ['Size', '175 ml'],
      ['Key actives', '3-O-ethyl ascorbic acid, allantoin'],
      ['Free from', 'Parabens, sulphates, silicones, fragrance'],
      ['For', 'Dull skin, all skin types'],
    ],
  },
  {
    id: 'blemish-serum',
    name: 'Blemish Care Serum',
    brand: brands.wss,
    line: 'Oil-free anti-acne, spot-reducing serum',
    size: '50 ml',
    form: 'Face Serum',
    categories: ['skin'],
    price: 499,
    mrp: 499,
    rating: { score: 4.8, count: 89 },
    base: 'wow-skin-science/pdp/blemish-care-serum',
    galleryCount: 1,
    highlights: ['Oil-free, lightweight serum', 'Targets acne and spots', 'Helps even out marks over time'],
    about: 'An oil-free serum for breakouts and the spots they leave behind.',
    specs: [
      ['Size', '50 ml'],
      ['For', 'Acne, spots, oily skin'],
    ],
  },
  {
    id: 'charcoal-mask',
    name: 'Activated Charcoal Peel Off Mask',
    brand: brands.wss,
    line: 'Peel-off mask with activated charcoal',
    size: '100 ml',
    form: 'Face Mask',
    categories: ['skin'],
    price: 429,
    mrp: 429,
    rating: { score: 4.8, count: 418 },
    base: 'wow-skin-science/pdp/charcoal-peel-off-mask',
    highlights: ['Lifts dirt and excess oil from pores', 'Peels off in one sheet', 'Leaves skin feeling smoother'],
    about: 'A charcoal peel-off mask for a weekly deep clean of the pores.',
    specs: [
      ['Size', '100 ml'],
      ['Key actives', 'Activated charcoal'],
      ['For', 'Oily skin, clogged pores'],
    ],
  },
  {
    id: 'sunscreen-spray',
    name: 'Sunscreen Spray SPF 50 PA++++',
    brand: brands.wss,
    line: 'Broad-spectrum sun protection mist',
    size: '100 ml',
    form: 'Sunscreen',
    categories: ['skin', 'body'],
    price: 499,
    mrp: 499,
    rating: { score: 4.6, count: 285 },
    base: 'wow-skin-science/pdp/aqua-beem-mist',
    highlights: ['SPF 50 broad-spectrum sun protection', 'Sprays on face and body', 'No white cast, easy to re-apply'],
    about: 'An SPF 50 PA++++ mist that makes re-applying sunscreen easy.',
    specs: [
      ['Size', '100 ml spray'],
      ['Protection', 'SPF 50 PA++++'],
      ['For', 'Face and body, daily sun care'],
    ],
  },
  {
    id: 'aqua-sunscreen',
    name: 'Hyaluronic Acid Aqua Sunscreen SPF 50',
    brand: brands.nd,
    line: 'Hydrating sunscreen with Natural Biome-Boost',
    size: '50 ml',
    form: 'Sunscreen',
    categories: ['skin'],
    price: 399,
    mrp: 399,
    rating: { score: 4.2, count: 13 },
    base: 'nature-derma/pdp/aqua-sunscreen',
    highlights: ['SPF 50 PA++++ protection', 'Hyaluronic acid for hydration', 'Light, watery texture'],
    about: 'A hydrating aqua sunscreen with hyaluronic acid for everyday wear.',
    specs: [
      ['Size', '50 ml'],
      ['Protection', 'SPF 50 PA++++'],
      ['Key actives', 'Hyaluronic acid'],
    ],
  },
  {
    id: 'coffee-body-butter',
    name: 'Coffee Bean Body Butter',
    brand: brands.bc,
    line: 'Rich body butter with coffee bean',
    size: '100 ml',
    form: 'Body Butter',
    categories: ['body'],
    price: 799,
    mrp: 799,
    base: 'body-cupid/pdp/coffee-bean-body-butter',
    galleryVersion: 'v2',
    highlights: ['Helps keep your skin hydrated', 'Rich, melt-in texture', 'Warm coffee fragrance'],
    about: 'A rich coffee bean body butter for soft, hydrated skin.',
    specs: [
      ['Size', '100 ml'],
      ['Key actives', 'Coffee bean, shea butter'],
      ['For', 'Dry skin, daily body care'],
    ],
  },
  {
    id: 'aqua-wave-perfume',
    name: 'Aqua Wave Perfume',
    brand: brands.bc,
    line: 'Fresh aquatic eau de parfum',
    size: '100 ml',
    form: 'Perfume',
    categories: ['body'],
    price: 1199,
    mrp: 1199,
    rating: { score: 4.5, count: 948 },
    base: 'body-cupid/pdp/aqua-wave-perfume',
    highlights: ['Fresh, aquatic fragrance', 'Long-lasting wear', 'Everyday signature scent'],
    about: 'A fresh aquatic perfume from Body Cupid.',
    specs: [
      ['Size', '100 ml'],
      ['Family', 'Fresh, aquatic'],
    ],
  },
  {
    id: 'omega-3',
    name: 'Omega-3 High Strength Fish Oil',
    brand: brands.wls,
    line: '1300 mg with 550 mg EPA & 350 mg DHA',
    size: '30 softgels',
    form: 'Supplement',
    categories: ['wellness'],
    price: 699,
    mrp: 699,
    rating: { score: 4.7, count: 2700 },
    image: `${MEDIA}wow-life-science/pdp/omega-3-hs-30-lead-v2.jpg`,
    gallery: [
      { src: `${MEDIA}wow-life-science/pdp/omega-3-hs-30-lead-v2.jpg`, alt: 'Omega-3 High Strength Fish Oil bottle' },
      { src: `${SITE}brand-tiles/wow-life-science-omega-3.webp`, alt: 'Omega-3 softgels beside the bottle' },
    ],
    highlights: ['Supports heart and brain health', '550 mg EPA and 350 mg DHA per serving', 'Easy-to-swallow softgels'],
    tag: 'Bestseller',
    about: 'High-strength omega-3 fish oil for heart and brain health.',
    specs: [
      ['Pack', '30 softgels'],
      ['Per serving', '1300 mg fish oil · 550 mg EPA · 350 mg DHA'],
      ['For', 'Heart, brain and joint wellness'],
    ],
  },
  {
    id: 'veg-omega',
    name: 'Veg Omega 3-6-7-9',
    brand: brands.wls,
    line: '300 mg EPA, 250 mg DHA & 10 mg GLA',
    size: '60 capsules',
    form: 'Supplement',
    categories: ['wellness'],
    price: 999,
    mrp: 999,
    base: 'wow-life-science/pdp/veg-omega-3679',
    highlights: ['Plant-based omega 3, 6, 7 and 9', '300 mg EPA, 250 mg DHA, 10 mg GLA', 'Vegetarian capsules'],
    tag: 'Bestseller',
    about: 'A vegetarian omega blend for everyday wellness.',
    specs: [
      ['Pack', '60 capsules'],
      ['Per serving', '300 mg EPA · 250 mg DHA · 10 mg GLA'],
      ['Diet', 'Vegetarian'],
    ],
  },
]

const products = productList.map((product) => {
  const pics = product.gallery || gallery(product.base, product.name, product.galleryCount || 4, product.galleryVersion)
  return {
    ...product,
    gallery: pics,
    image: product.image || pics[0].src,
    alt: product.alt || `${product.brand} ${product.name}, ${product.size}`,
    title: product.title || `${product.brand} ${product.name} · ${product.size}`,
  }
})

const productCategories = [
  { id: 'hair', label: 'Hair care', icon: 'strand' },
  { id: 'skin', label: 'Skin care', icon: 'spark' },
  { id: 'body', label: 'Body care', icon: 'leaf' },
  { id: 'wellness', label: 'Wellness', icon: 'heart' },
]

const productById = (id) => products.find((product) => product.id === id)

const MAX_QTY = 6

// The hero product featured on the home page.
const FEATURED = 'onion-oil'
const PRICE = productById(FEATURED).price
const MRP = productById(FEATURED).mrp

const company = {
  name: 'Glamorius Brands Private Limited',
  brand: 'Glamorius',
  phones: [{ number: '92253 92474', href: 'tel:+919225392474' }],
  whatsappDisplay: '+91 92253 92474',
  // WhatsApp number (country code + number, digits only) that receives orders and messages.
  whatsapp: '919225392474',
  email: 'glamoriusbrands@gmail.com',
  emailHref: 'mailto:glamoriusbrands@gmail.com',
  // Address that receives emailed orders and notes from this site.
  deskEmail: 'glamoriusbrands@gmail.com',
  gstin: '27AANCG3360R1ZV',
  licence: 'GSTIN 27AANCG3360R1ZV',
  hours: 'Monday to Saturday, 10:00 AM – 7:00 PM IST',
  address: [
    'House No. 103, Tapovan MHADA Nagar',
    'Savedi Road',
    'Ahilyanagar, Maharashtra 414003',
    'India',
  ],
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=House%20No%20103%20Tapovan%20MHADA%20Nagar%20Savedi%20Road%20Ahilyanagar%20Maharashtra%20414003%20India',
}

// How orders, contact notes, and newsletter sign-ups reach the business.
// With no server, each form hands its details to WhatsApp (or email) for the customer to send.
// To receive them silently instead, set VITE_FORM_ENDPOINT in a .env file to a form service URL
// that accepts JSON (for example Formspree, Web3Forms, or a Google Apps Script web app).
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''

const whatsappLink = (text) =>
  `https://wa.me/${company.whatsapp ? company.whatsapp : ''}?text=${encodeURIComponent(text)}`
const mailLink = (subject, body) =>
  `mailto:${company.deskEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

async function postToDesk(kind, fields) {
  if (!FORM_ENDPOINT) return false
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ kind, ...fields, sentAt: new Date().toISOString() }),
    })
    return res.ok
  } catch {
    return false
  }
}

// Opens WhatsApp in a new tab. Call it straight from a click or submit so the browser allows it.
function openWhatsApp(text) {
  window.open(whatsappLink(text), '_blank', 'noopener')
}

function orderMessage(order) {
  return [
    `New order ${order.id} — Glamorius`,
    '',
    ...order.lines.map((line) => `• ${line.name} (${line.product.size}) × ${line.qty} = ₹${line.total}`),
    `Total: ₹${order.total} (free shipping · confirmed on the call)`,
    '',
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}, ${order.city} ${order.pincode}`,
  ].join('\n')
}

function noteMessage(note) {
  return [
    `Message from the Glamorius website — ${note.topic}`,
    '',
    note.message,
    '',
    `Name: ${note.name}`,
    `Phone: ${note.phone}`,
    `Email: ${note.email}`,
  ].join('\n')
}

const shots = [
  {
    src: `${SITE}brand-tiles/wow-skin-science-onion-black-seed-oil.webp`,
    title: 'What’s inside counts',
    caption: 'Onion, black seed and collagen in the bestselling hair oil.',
    alt: 'WOW Onion Black Seed hair oil bottle beside a halved red onion',
  },
  {
    src: `${SITE}brand-tiles/body-cupid-citrus-crush.webp`,
    title: 'Four brands, one cart',
    caption: 'Hair, skin, body and wellness, together.',
    alt: 'Body Cupid Citrus Crush body wash with oranges and a loofah',
  },
  {
    src: `${MEDIA}wow-skin-science/pdp/rosemary-water-spray-gallery-2-v1.jpg`,
    title: 'Nature-powered actives',
    caption: 'Rosemary, biotin and the ingredients you can name.',
    alt: 'Rosemary + Biotin hair water spray with rosemary sprigs and a wooden comb',
  },
  {
    src: `${MEDIA}wow-skin-science/pdp/onion-collagen-shampoo-gallery-2-v1.jpg`,
    title: 'Starts at the roots',
    caption: 'Onion shampoo for hair-fall prone hair.',
    alt: 'WOW Onion shampoo bottle with onions, black seeds and a comb',
  },
  {
    src: `${MEDIA}nature-derma/pdp/vitc-gallery-2-v1.jpg`,
    title: 'Derm-led glow',
    caption: 'Vitamin C, for skin that looks brighter.',
    alt: 'Nature Derma Vitamin C face wash tube with sliced oranges',
  },
  {
    src: `${MEDIA}wow-life-science/pdp/veg-omega-3679-gallery-2-v1.jpg`,
    title: 'Wellness, daily',
    caption: 'Omega for heart, brain and everyday energy.',
    alt: 'WOW Life Science Veg Omega 3-6-7-9 bottle with capsules and seeds',
  },
  {
    src: `${MEDIA}body-cupid/pdp/coffee-bean-body-butter-gallery-2-v2.jpg`,
    title: 'Body care, rich',
    caption: 'Coffee bean body butter for hydrated skin.',
    alt: 'Body Cupid Coffee Bean body butter tin among coffee beans',
  },
  {
    src: `${MEDIA}wow-skin-science/pdp/onion-collagen-hair-oil-gallery-2-v1.jpg`,
    title: 'Strong hair starts at the roots',
    caption: 'A drop of onion oil, a better hair routine.',
    alt: 'Onion hair oil bottle with a golden pool of oil and a red onion',
  },
  {
    src: `${MEDIA}wow-skin-science/pdp/onion-collagen-hair-oil-gallery-3-v1.jpg`,
    title: 'From hair fall to hair full',
    caption: 'Care that starts at the scalp.',
    alt: 'Hand holding the WOW Onion anti-hairfall oil',
  },
  {
    src: `${SITE}concerns/hair-fall.webp`,
    title: 'Your hairbrush knows first',
    caption: 'Is your hairbrush trying to tell you something?',
    alt: 'Woman looking at fallen hair caught in her hairbrush',
  },
]

// Real Buywow reels (vertical 9:16 videos), streamed from Buywow's video CDN.
// They play on the home page "Watch & shop" section and in the product page's video reel.
const reel = (id, product, title, caption, length) => ({
  src: `${STREAM}${id}/downloads/default.mp4`,
  poster: `${STREAM}${id}/thumbnails/thumbnail.jpg?time=1s&height=720`,
  product,
  title,
  caption,
  length,
})

const films = [
  reel('0eb4d582ccef9ef2e61b81006b71649a', 'onion-oil', 'Onion oil, comb on', 'The comb nozzle takes onion and black seed oil straight to the scalp.', '0:09'),
  reel('3f7ae1e9a17955f1608926a7bb9f9ec3', 'vitamin-c-face-wash', 'Vitamin C, every wash', 'Nature Derma’s vitamin C face wash for a brighter-looking cleanse.', '0:23'),
  reel('2d39a3f4dda0798e5234b9dba72c7596', 'omega-3', 'One softgel a day', 'Omega-3 fish oil for heart and overall health.', '0:05'),
  reel('bd86d6710215596212eaa05ac1081739', 'coffee-body-butter', 'Coffee, for the body', 'Body Cupid’s coffee bean body care, scrub to butter.', '0:15'),
  reel('c0aa37791f7669d5230845a7a288b9e1', 'blemish-serum', 'Serum, then glow', 'A few drops of serum where the skin needs it.', '0:17'),
].map((film) => ({ ...film, label: film.title, name: 'Glamorius reel' }))

const isPage = (id) =>
  ['about', 'products', 'reviews', 'faq', 'contact', 'checkout'].includes(id) || policyIds.includes(id)

function pageFromPath() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (isPage(path.slice(1))) return path.slice(1)
  if (path.startsWith('/product/')) return 'product'
  return 'home'
}

function productIdFromPath() {
  const path = window.location.pathname.replace(/\/$/, '')
  return path.startsWith('/product/') ? decodeURIComponent(path.slice('/product/'.length)) : null
}

const activeFor = (page) => (page === 'home' ? 'top' : page === 'product' ? 'products' : page)

function pathFor(id) {
  if (isPage(id)) return `/${id}`
  if (id === 'top') return '/'
  return `/#${id}`
}

const shopShots = productById(FEATURED)
  .gallery.map((pic, index) => ({ ...pic, title: `Photo ${index + 1}`, focus: '50% 50%' }))
  .concat([{ ...shots[0], focus: '50% 50%' }])

const reasons = [
  {
    id: 'inside',
    icon: 'leaf',
    title: 'Natural actives you can name',
    detail: 'Onion, rosemary, apple cider vinegar, vitamin C, niacinamide. Care that starts with what’s inside.',
    src: shots[2].src,
    alt: shots[2].alt,
    pos: '50% 50%',
  },
  {
    id: 'derm',
    icon: 'shield',
    title: 'Derm-led, label-honest',
    detail: 'Nature Derma formulas are pH balanced and fragrance free. Many WOW formulas leave out parabens, sulphates and silicones.',
    src: shots[4].src,
    alt: shots[4].alt,
    pos: '50% 50%',
  },
  {
    id: 'four',
    icon: 'spark',
    title: 'Four brands, one cart',
    detail: 'WOW Skin Science, WOW Life Science, Nature Derma and Body Cupid. Mix hair, skin, body and wellness in one order.',
    src: shots[1].src,
    alt: shots[1].alt,
    pos: '50% 50%',
  },
  {
    id: 'authentic',
    icon: 'truck',
    title: '100% authentic. Free shipping.',
    detail: 'Straight from the brand, with free shipping on every order and Cash on Delivery available.',
    src: shots[5].src,
    alt: shots[5].alt,
    pos: '50% 50%',
  },
]

const botanicals = [
  {
    name: 'Onion',
    role: 'Hair fall',
    color: '#8c3a5c',
    note: 'Red onion seed oil is the heart of the bestselling WOW hair range: oil, shampoo and conditioner.',
  },
  {
    name: 'Rosemary',
    role: 'Thinning & growth',
    color: '#56633f',
    note: 'Paired with biotin in the rosemary oil and the leave-in water spray, for fuller-looking hair.',
  },
  {
    name: 'Apple cider vinegar',
    role: 'Oily scalp',
    color: '#b2622d',
    note: 'The clarifying active in the top-rated ACV shampoo, for greasy roots and flakes.',
  },
  {
    name: 'Vitamin C',
    role: 'Dull skin & dark spots',
    color: '#d67f48',
    note: 'In Nature Derma’s brightening face wash and serums, for skin that looks more even.',
  },
  {
    name: 'Niacinamide',
    role: 'Pores & oil control',
    color: '#7a8a5e',
    note: 'A derm favourite for oily skin and visible pores, across face washes and serums.',
  },
  {
    name: 'Hyaluronic acid',
    role: 'Deep hydration',
    color: '#4f7f8f',
    note: 'Water-loving hydration in the aqua sunscreen and serums, without a heavy feel.',
  },
]

const steps = [
  {
    title: 'Oil',
    copy: 'Massage onion or rosemary oil into the scalp. Leave it on for an hour or overnight.',
  },
  {
    title: 'Wash',
    copy: 'Rinse it out with the onion or ACV shampoo. Work the lather at the roots.',
  },
  {
    title: 'Condition',
    copy: 'Smooth the conditioner through the lengths, wait two minutes, then rinse.',
  },
  {
    title: 'Spray',
    copy: 'Mist rosemary water on the scalp between washes. No rinse needed.',
  },
]

const feels = [
  {
    title: 'Hair.',
    copy: 'Onion, rosemary and ACV routines for hair fall, thinning and an oily scalp.',
  },
  {
    title: 'Skin.',
    copy: 'Vitamin C, niacinamide and SPF 50 for dull skin, breakouts and daily sun.',
  },
  {
    title: 'Wellness.',
    copy: 'Omega-3, magnesium and effervescents for heart, gut and energy.',
  },
]

const faqs = [
  {
    q: 'What is Glamorius?',
    a: 'Glamorius brings together WOW Skin Science, WOW Life Science, Nature Derma and Body Cupid in one store. You can shop hair care, skincare, body care and wellness from all four brands in one cart.',
  },
  {
    q: 'Are the products authentic?',
    a: 'Yes. Every product is 100% authentic and comes straight from the brand.',
  },
  {
    q: 'Is shipping free?',
    a: 'Yes. Shipping is free on every order. In-stock products usually ship within 24 hours.',
  },
  {
    q: 'How does Buy 1 Get 1 FREE work?',
    a: 'Mix any eligible products and the offer is applied automatically in the cart: Buy 1 Get 1, Buy 2 Get 2, or Buy 3 Get 3 FREE.',
  },
  {
    q: 'Which products suit hair fall?',
    a: 'Start with the Onion Anti-Hairfall Oil, then the Onion Shampoo and Conditioner. Add the Rosemary + Biotin water spray between washes. For persistent hair loss, please consult a dermatologist.',
  },
  {
    q: 'What should I use for an oily scalp or dandruff?',
    a: 'The Apple Cider Vinegar Shampoo is made for oily, greasy hair and flakes. Keep oils to the lengths, or use the water-based rosemary spray instead.',
  },
  {
    q: 'What is the simplest skin routine?',
    a: 'Cleanse, serum, moisturise, and SPF 50 every morning. A vitamin C face wash and an SPF 50 sunscreen are a good place to start.',
  },
  {
    q: 'Nature Derma or WOW Skin Science: which should I pick?',
    a: 'Nature Derma is gentle, derm-led skincare: pH balanced and fragrance free. WOW Skin Science is hair and skin care with natural actives. You can mix both in one routine.',
  },
  {
    q: 'Can I mix brands in one order?',
    a: 'Yes. Hair, skin, body and wellness from all four brands go in one cart and one delivery.',
  },
  {
    q: 'Do I need sunscreen indoors?',
    a: 'If you sit near windows or in front of screens for long hours, a daily SPF 50 is a good habit. Re-apply every two to three hours outdoors.',
  },
  {
    q: 'When will I see results?',
    a: 'Many people notice a difference in feel from the first use. Visible results vary from person to person, so give a routine four to six weeks of regular use.',
  },
  {
    q: 'Is Cash on Delivery available?',
    a: 'Yes. You can pay with UPI, cards, net banking, or Cash on Delivery. On this site nothing is charged when you place an order: the order desk confirms by phone first.',
  },
  {
    q: 'How long does delivery take?',
    a: 'In-stock orders usually ship within 24 hours. Standard delivery takes 3–7 business days across India, subject to PIN code serviceability.',
  },
  {
    q: 'Can I cancel my order?',
    a: 'Yes. You can cancel free of charge any time before your order is dispatched. Contact us with your order reference starting with GL-.',
  },
  {
    q: 'What if a product arrives damaged or leaking?',
    a: 'Don’t use it. Contact us as soon as possible with your order reference and a photo or video of the issue. Damaged, defective, or wrong products are eligible for a replacement or refund.',
  },
  {
    q: 'Are the products safe for sensitive skin?',
    a: 'Many formulas are free from parabens, sulphates and silicones, but every skin is different. Patch test first, and check with a dermatologist for persistent breakouts or sensitivity.',
  },
  {
    q: 'How many units can I order at once?',
    a: `Up to ${MAX_QTY} units of each product per order. For bulk orders, please contact us.`,
  },
  {
    q: 'How do I reach customer support?',
    a: `Email ${company.email}, WhatsApp ${company.whatsappDisplay}, or call +91 ${company.phones[0].number}. ${company.hours}. Replies within 24–48 hours.`,
  },
]

const nav = [
  ['top', 'Home'],
  ['about', 'About Us'],
  ['products', 'Products'],
  ['reviews', 'Reviews'],
  ['faq', 'FAQ'],
  ['contact', 'Contact'],
]

// Sample customer notes shown on the site. Replace them with your own verified reviews.
const reviews = [
  { product: 'onion-oil', name: 'Meera K.', place: 'Pune', stars: 5, text: 'The comb nozzle makes oiling so easy. Less hair in the brush after a few weeks.' },
  { product: 'acv-shampoo', name: 'Ananya S.', place: 'Jaipur', stars: 5, text: 'My roots used to get greasy by evening. With the ACV shampoo they stay fresh for days.' },
  { product: 'onion-shampoo', name: 'Rahul D.', place: 'Bengaluru', stars: 4, text: 'Gentle lather, and the hair feels stronger. I use it with the onion oil.' },
  { product: 'vitamin-c-face-wash', name: 'Kavya N.', place: 'Mumbai', stars: 5, text: 'No fragrance, no tight feeling after washing. My skin looks brighter in the morning.' },
  { product: 'onion-conditioner', name: 'Sneha P.', place: 'Hyderabad', stars: 5, text: 'Detangles in seconds. Soft, smooth, and much less breakage when I comb.' },
  { product: 'omega-3', name: 'Arjun M.', place: 'Chennai', stars: 4, text: 'Easy to swallow, no fishy aftertaste. Part of my morning now.' },
  { product: 'coffee-body-butter', name: 'Priya R.', place: 'Delhi', stars: 5, text: 'Smells like a café and keeps my skin soft all day.' },
  { product: 'sunscreen-spray', name: 'Neha T.', place: 'Ahmedabad', stars: 5, text: 'Finally a sunscreen I actually re-apply. No white cast at all.' },
  { product: 'onion-oil', name: 'Vikram S.', place: 'Kochi', stars: 4, text: 'Not sticky like other oils. I leave it on overnight and wash in the morning.' },
  { product: 'charcoal-mask', name: 'Ishita G.', place: 'Kolkata', stars: 5, text: 'Peels off in one go and my nose looks so much cleaner.' },
  { product: 'aqua-wave-perfume', name: 'Rohan B.', place: 'Goa', stars: 5, text: 'Fresh, beachy, and still there in the evening.' },
  { product: 'ubtan-face-wash', name: 'Aditi V.', place: 'Lucknow', stars: 4, text: 'Love the foam pump. Skin looks less dull after a sunny day.' },
]

// Real customer video reviews. Add entries like:
// { product: 'onion-oil', src: '/videos/meera.mp4', poster: '/images/meera.jpg', label: 'Customer Review', name: 'Meera K.' }
const videoReviews = []

const promiseCard = {
  title: '✨ The Glamorius Promise',
  intro: 'Every order on Glamorius stands for:',
  plain: true,
  items: [
    '🌿 100% authentic, straight from the brand',
    '🚚 Free shipping on every order',
    '💳 UPI, cards, net banking or Cash on Delivery',
    '📞 Orders confirmed by phone before anything is charged',
  ],
}

const defaultAssurances = [
  ['check', '100% authentic'],
  ['truck', 'Free shipping'],
  ['refund', 'Cash on Delivery'],
  ['phone', 'Confirmed by phone'],
]

const defaultTrust = {
  title: ['Authentic. Honest.', 'Straight From the Brand.'],
  line: 'Glamorius brings you WOW Skin Science, WOW Life Science, Nature Derma and Body Cupid in one cart.',
  items: [
    ['100% Authentic', 'Every product comes straight from the brand.'],
    ['Free Shipping', 'On every order, across India.'],
    ['Secure Payments', 'UPI, cards, net banking or Cash on Delivery.'],
    ['Confirmed by Phone', 'Nothing is charged until the order desk calls.'],
  ],
}

// Long-form content for a product page, keyed by product id. Products without a hand-written
// entry get a story built from their own highlights, specs and how-to-use steps.
const handStories = {
  'onion-oil': {
    offers: ['Buy 1 Get 1 FREE on eligible products', 'Free shipping on every order', 'Cash on Delivery available'],
    assurances: [
      ['leaf', 'Onion + black seed'],
      ['shield', 'No mineral oil'],
      ['spark', 'No silicones'],
      ['phone', 'Confirmed by phone'],
    ],
    perks: [
      ['shield', 'Strength'],
      ['strand', 'Fall control'],
      ['spark', 'Fuller-looking hair'],
    ],
    faqs: [
      { q: 'How often should I use the onion oil?', a: 'Two to three times a week. Massage it into the scalp, leave it on for one to two hours or overnight, then wash.' },
      { q: 'Can I layer rosemary water with onion shampoo?', a: 'Yes. Wash with the onion shampoo, then mist rosemary water on the scalp between washes.' },
      { q: 'Is it sticky?', a: 'It is a light oil that massages in easily. Wash with a mild shampoo to remove it completely.' },
      ...faqs.slice(4, 6),
      { q: 'When will I see a difference?', a: 'Results vary. Give it six to eight weeks of regular oiling. For persistent hair loss, please consult a dermatologist.' },
    ],
    why: {
      title: ['Why Choose', 'Onion Hair Oil?'],
      line: 'The bestselling WOW hair oil, with 7,000+ ratings.',
      points: [
        { id: 'roots', icon: 'strand', title: 'Strength from the roots', detail: 'Massaged into the scalp, where the hair begins.' },
        { id: 'fall', icon: 'shield', title: 'Fall control', detail: 'Supports less hair fall with regular use.' },
        { id: 'actives', icon: 'leaf', title: 'Onion + black seed', detail: 'Red onion seed oil and black seed oil, with collagen.' },
        { id: 'comb', icon: 'spark', title: 'Comb applicator', detail: 'The nozzle reaches the scalp, not just the lengths.' },
      ],
    },
    ingredients: {
      title: ['What’s Inside', 'the Bottle'],
      line: 'The actives behind the bestselling WOW hair range.',
      items: botanicals.slice(0, 3),
    },
    about: {
      pill: 'WOW Skin Science',
      title: ['Onion Care for', 'Stronger Hair'],
      line: '🧅 Onion seed oil • Black seed oil • Collagen • No mineral oil',
      blocks: [
        [
          '🌿 Care That Starts at the Roots',
          'Hair fall usually shows up in the brush, but it begins at the scalp. The comb nozzle takes onion and black seed oil straight to the roots for a slow, nourishing massage.',
        ],
        [
          '🫧 Part of a Simple Routine',
          'Oil, wash with the onion shampoo, finish with the onion conditioner. Add rosemary water between washes. That is the whole routine.',
        ],
      ],
      specialTitle: '💛 Why It’s a Bestseller',
      special: [
        'Red onion seed oil, black seed oil and collagen',
        'Comb applicator for the scalp',
        'Light, non-sticky feel',
        'Free from mineral oil, silicones and parabens',
        '7,000+ ratings at 4.8 out of 5',
      ],
      closer: '👉 Care that starts with what’s inside.',
    },
    cards: [
      {
        title: '🌞 Key Benefits',
        items: ['Strength and fall control', 'Growth and thinning care', 'Nourishes the scalp', 'Shinier, softer lengths', 'Light, non-sticky finish'],
      },
      {
        title: '🧡 How to Use',
        items: steps.slice(0, 3).map((step) => `${step.title}: ${step.copy}`),
        note: '👉 Use two to three times a week.',
      },
      promiseCard,
    ],
    process: {
      pill: 'How it works',
      title: ['The Hair Routine,', 'Step by Step'],
      line: 'Four steps. Then fuller-looking hair.',
      steps,
    },
    trust: defaultTrust,
    closing: ['Your Hair. Your WOW.', 'Thank you for choosing WOW Onion Anti-Hairfall Oil.'],
  },
}

function storyFor(product) {
  if (!product) return null
  if (handStories[product.id]) return handStories[product.id]
  const category = productCategories.find((item) => item.id === product.categories[0])
  const how = product.use || [
    'Read the label before first use.',
    product.form === 'Supplement' ? 'Take as directed on the pack, with water.' : 'Apply as directed on the pack.',
    product.form === 'Supplement' ? 'Use daily for best results.' : 'Use regularly for best results.',
  ]
  return {
    offers: ['Buy 1 Get 1 FREE on eligible products', 'Free shipping on every order'],
    assurances: defaultAssurances,
    perks: (product.highlights || []).slice(0, 3).map((item, index) => [['shield', 'strand', 'spark'][index], item.split(/[,.]/)[0]]),
    faqs: [
      { q: `What is ${product.name}?`, a: `${product.about} ${product.size}, by ${product.brand}.` },
      { q: 'How do I use it?', a: how.join(' ') },
      ...faqs.filter((item) => /authentic|shipping|Cash on Delivery|damaged/i.test(item.q)),
    ],
    about: {
      pill: product.brand,
      title: [product.name, category ? `for ${category.label}` : ''],
      line: product.specs.map(([label, value]) => `${label}: ${value}`).join(' • '),
      blocks: [[`🌿 About ${product.name}`, product.about]],
      specialTitle: '💛 Why You’ll Love It',
      special: product.highlights,
      closer: '👉 Care that starts with what’s inside.',
    },
    cards: [
      { title: '🌞 Key Benefits', items: product.highlights },
      { title: '🧡 How to Use', items: how },
      promiseCard,
    ],
    trust: defaultTrust,
    closing: [`Your ${category ? category.label : 'Care'}. Your WOW.`, `Thank you for choosing ${product.brand} ${product.name}.`],
  }
}

const inr = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n)

// Policy pages. Each section can have: text, intro, list, table { head, rows }, note.
const policies = [
  {
    id: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    icon: 'shield',
    updated: 'November 5, 2026',
    lead: [
      `At **${company.name}** ("Glamorius", "we", "us", or "our"), we are committed to protecting your privacy and keeping your personal information secure.`,
      'This Privacy Policy explains what information we collect, why we collect it, how we use and share it, how long we keep it, and the choices and rights you have. It applies when you browse this website, place an order, contact us, or sign up for updates.',
      'We collect only the information we need to confirm, deliver, and support your orders. By using this website or sharing your information with us, you agree to the practices described in this policy.',
    ],
    contents: true,
    sections: [
      {
        title: '1. Scope of This Policy',
        body: [
          { p: 'This policy applies to personal information collected through:' },
          {
            ul: [
              'This website, including the checkout, contact form, and updates sign-up.',
              'Order confirmation calls and customer support conversations.',
              'Messages, emails, photographs, or videos you send us about an order.',
            ],
          },
          { p: 'It does not apply to third-party websites or services that may be linked from our website, such as courier tracking pages or maps.' },
        ],
      },
      {
        title: '2. Information We Collect',
        body: [
          { p: 'We collect only the information you choose to share with us, along with limited technical information needed to run the website.' },
          { h3: '2.1 Order Information' },
          { p: 'When you place an order through checkout, we collect:' },
          {
            ul: [
              'Full name.',
              '10-digit mobile number.',
              'Delivery address.',
              'City.',
              'PIN code.',
              'The products and quantities you order.',
            ],
          },
          { h3: '2.2 Contact Form Information' },
          { p: 'When you contact us through the website, we collect your name, email address, phone number, the product your query relates to, and your message.' },
          { h3: '2.3 Updates Sign-Up' },
          { p: 'If you sign up for newsletter or product updates, we collect your email address.' },
          { h3: '2.4 Information Shared During Calls and Support' },
          { p: 'During order confirmation calls or support requests, you may share additional details, such as delivery instructions, address corrections, or photographs and videos of a damaged or incorrect product.' },
          { h3: '2.5 Technical Information' },
          { p: 'Like most websites, our hosting provider may automatically process basic technical information, such as your IP address, browser type, and device type, to deliver pages securely and protect the website from misuse.' },
          { h3: '2.6 Information We Do Not Collect' },
          {
            note: [
              'No payment details on this website',
              'This website does not collect payments. We never ask for your card number, UPI PIN, CVV, OTP, net-banking password, or bank details on this website.',
            ],
          },
        ],
      },
      {
        title: '3. How We Use Your Information',
        body: [
          { p: 'We use your information for the following purposes:' },
          {
            ul: [
              'To call you and confirm your order, delivery address, and final payable amount before anything is charged.',
              'To pack, dispatch, and deliver your order to the address you provide.',
              'To share shipment and tracking details on your registered mobile number.',
              'To respond to your questions, messages, and support requests.',
              'To process cancellations, returns, replacements, and refunds.',
              'To send the newsletter and product updates, only if you asked for them.',
              'To improve our website, products, packaging, and customer service.',
              'To prevent fraud, misuse, and unauthorised activity.',
              'To comply with legal, accounting, and tax requirements, including GST invoicing.',
            ],
          },
        ],
      },
      {
        title: '4. Consent and Legal Basis',
        body: [
          { p: 'We process your personal information on the basis of your consent and for legitimate purposes connected with your orders, in accordance with applicable Indian laws, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.' },
          { p: 'By submitting your information through our website or sharing it with our team, you consent to its use for the purposes described in this policy.' },
          { p: 'You may withdraw your consent at any time by contacting us. Withdrawing consent will not affect processing already carried out, but it may mean we are unable to complete a pending order.' },
        ],
      },
      {
        title: '5. Your Bag and Browser Storage',
        body: [
          { p: 'To remember the products in your bag while you browse, the website stores your bag contents in your own browser using session storage.' },
          {
            ul: [
              'This information stays on your device and is cleared when you close the browser tab.',
              'It contains only the products and quantities in your bag, not your name, phone number, or address.',
              'We do not use advertising or third-party tracking cookies on this website.',
            ],
          },
        ],
      },
      {
        title: '6. How We Share Your Information',
        body: [
          { p: '**We do not sell, rent, or trade your personal information.**' },
          { p: 'We share information only where necessary, with:' },
          {
            term: [
              'A. Courier and Logistics Partners',
              'Your name, mobile number, and delivery address are shared with the courier partner delivering your order, so they can deliver it and contact you if needed.',
            ],
          },
          {
            term: [
              'B. Payment and Collection Partners',
              'Where Cash on Delivery or another payment option is used, the courier or payment partner may process the amount payable for your order.',
            ],
          },
          {
            term: [
              'C. Service Providers',
              'Trusted providers who help us operate our website, email, and communication services may process information on our behalf, only for that purpose.',
            ],
          },
          {
            term: [
              'D. Legal and Regulatory Authorities',
              'We may disclose information when required by law, court order, or government authority, or to protect our rights, customers, or the public.',
            ],
          },
          {
            term: [
              'E. Business Changes',
              'If our business is reorganised, merged, or transferred, customer information may be transferred as part of that process, subject to this policy.',
            ],
          },
        ],
      },
      {
        title: '7. Calls, Messages and Emails',
        body: [
          {
            ul: [
              'Our team will call the mobile number you provide to confirm your order.',
              'Shipment and tracking details may be sent to your registered mobile number.',
              'The newsletter and product updates are sent by email only if you signed up for them.',
              'You can ask us to stop updates at any time by calling or emailing us.',
            ],
          },
          {
            note: [
              'Stay safe',
              'Glamorius will never ask you to share an OTP, PIN, CVV, or banking password over a call or message. If someone claiming to represent Glamorius asks for these details, please do not share them and contact us immediately.',
            ],
          },
        ],
      },
      {
        title: '8. Data Retention',
        body: [
          { p: 'We keep your personal information only for as long as it is needed for the purposes described in this policy, including:' },
          {
            ul: [
              'Completing, delivering, and supporting your order.',
              'Handling returns, replacements, refunds, and complaints.',
              'Meeting legal, accounting, and tax record-keeping requirements.',
            ],
          },
          { p: 'When information is no longer required, we take reasonable steps to delete it or make it anonymous.' },
        ],
      },
      {
        title: '9. Data Security',
        body: [
          { p: 'We take reasonable technical and organisational measures to protect your personal information from unauthorised access, alteration, disclosure, or destruction.' },
          {
            ul: [
              'Access to customer information is limited to people who need it to process and support orders.',
              'Information is shared with partners only to the extent needed for delivery and support.',
            ],
          },
          { p: 'However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.' },
        ],
      },
      {
        title: '10. Your Rights and Choices',
        body: [
          { p: 'Subject to applicable law, you have the right to:' },
          {
            ul: [
              'Ask what personal information we hold about you.',
              'Request correction of inaccurate or incomplete information.',
              'Request deletion of your information, where we are not required to keep it by law.',
              'Withdraw your consent for future processing.',
              'Unsubscribe from the newsletter and product updates.',
              'Raise a grievance about how your information has been handled.',
            ],
          },
          { p: 'To make a request, contact us using the details below. We may ask you to verify your identity, for example with your registered mobile number or order reference starting with **GL-**, before acting on your request.' },
        ],
      },
      {
        title: '11. Children’s Privacy',
        body: [
          { p: 'Our website is intended for use by adults. We do not knowingly collect personal information from children under 18 without the consent of a parent or legal guardian.' },
          { p: 'If you believe a child has shared personal information with us, please contact us and we will take appropriate steps to delete it.' },
        ],
      },
      {
        title: '12. Third-Party Links and Services',
        body: [
          { p: 'Our website may link to third-party services, such as courier tracking websites and maps. These services have their own privacy policies, and we are not responsible for how they collect or use your information.' },
          { p: 'We encourage you to read the privacy policies of any third-party services you use.' },
        ],
      },
      {
        title: '13. Grievances',
        body: [
          { p: 'If you have any concern or complaint about how your personal information is handled, please contact our customer support team using the details below, with a short description of your concern.' },
          { p: 'We will acknowledge your grievance and work to resolve it within the timelines required by applicable law.' },
        ],
      },
      {
        title: '14. Changes to This Policy',
        body: [
          { p: `${company.name} may update this Privacy Policy from time to time to reflect changes in our practices, services, or legal requirements.` },
          { p: 'Any changes will be published on this page with an updated "Last Updated" date. We encourage you to review this page periodically.' },
        ],
      },
    ],
    contact: [
      '15. Contact Us',
      'If you have any questions, requests, or concerns about this Privacy Policy or your personal information, please contact us.',
    ],
    contactLabels: true,
    contactInContents: true,
    contactRef: 'For order-related privacy requests, please mention your order number starting with **GL-**.',
    closing: {
      title: 'Our Commitment to Your Privacy',
      body: [
        { p: 'Your trust matters to us. We collect only what we need, use it only to serve you, and never sell your personal information.' },
        { p: `Thank you for choosing **${company.name}**.` },
      ],
    },
  },
  {
    id: 'shipping',
    label: 'Shipping & Delivery',
    title: 'Shipping & Delivery Policy',
    icon: 'truck',
    updated: 'November 5, 2026',
    lead: [
      `At **${company.name}**, we are committed to providing our customers with a smooth, reliable, and convenient shopping experience. We understand that receiving your order safely and on time is an important part of online shopping.`,
      'Our Shipping & Delivery Policy explains how we process, pack, dispatch, ship, and deliver orders placed through our website. It also provides information about estimated delivery timelines, shipping charges, order tracking, delivery exceptions, and customer support.',
      'We work with reputable courier and logistics partners to ensure that your products reach your doorstep safely and efficiently.',
      'By placing an order on our website, you acknowledge and agree to the terms and conditions outlined in this policy.',
    ],
    contents: true,
    sections: [
      {
        title: '1. Shipping Methods and Delivery Timeframes',
        body: [
          { p: `${company.name} offers shipping services across India through reliable courier and logistics partners.` },
          { p: 'Depending on your delivery location, order availability, and courier service coverage, different shipping options may be available.' },
          { p: 'Our estimated delivery options are as follows:' },
          {
            table: {
              head: ['Service Type', 'Estimated Delivery', 'Coverage'],
              rows: [
                ['Standard Shipping', '3–7 business days', 'All over India, subject to serviceability'],
                ['Express Shipping', '1–3 business days', 'Major cities and selected serviceable locations'],
              ],
            },
          },
          { h3: '1.1 Standard Shipping' },
          { p: 'Standard Shipping is our regular delivery option, designed to provide convenient and reliable delivery to customers across India.' },
          {
            ul: [
              'Estimated delivery time is 3–7 business days after dispatch.',
              'Available across serviceable locations in India.',
              'Delivery is handled through our selected courier partners.',
              'Delivery timelines may vary depending on the destination and courier operations.',
              'Customers will receive shipment details once their order has been dispatched.',
            ],
          },
          { h3: '1.2 Express Shipping' },
          { p: 'Express Shipping is an expedited delivery option available in selected major cities and serviceable locations.' },
          {
            ul: [
              'Estimated delivery time is 1–3 business days after dispatch.',
              'Availability depends on the delivery PIN code.',
              'Express delivery may not be available in remote or non-serviceable areas.',
              'Additional shipping charges may apply.',
              'Availability and applicable charges will be communicated during order confirmation.',
            ],
          },
          {
            note: [
              'Please note',
              'All delivery timelines are estimates and may be affected by circumstances beyond our control.',
            ],
          },
        ],
      },
      {
        title: '2. Shipping Coverage',
        body: [
          { p: 'We currently provide domestic shipping services throughout India, subject to courier partner availability and PIN code serviceability.' },
          { p: 'Our delivery network covers various locations, including:' },
          {
            ul: [
              'Metropolitan cities.',
              'Major urban areas.',
              'Tier 1 and Tier 2 cities.',
              'Towns and selected semi-urban locations.',
              'Other locations serviced by our logistics partners.',
            ],
          },
          { p: 'Delivery availability depends on the serviceability of the customer’s PIN code.' },
          { p: 'If a particular location is not serviced by our courier partners, our team will inform the customer during order confirmation or processing.' },
          { p: 'We continuously aim to improve our delivery coverage and provide convenient shipping services to customers across India.' },
        ],
      },
      {
        title: '3. Shipping Charges and Delivery Fees',
        body: [
          { p: 'Shipping charges may vary depending on several factors, including:' },
          {
            ul: [
              'Customer delivery location.',
              'Selected shipping method.',
              'Total order value.',
              'Package weight and dimensions.',
              'Applicable courier and logistics charges.',
            ],
          },
          { h3: '3.1 Shipping Charge Communication' },
          {
            ul: [
              'Any applicable delivery charges will be communicated during the order confirmation call.',
              'Customers will be informed of the total payable amount, including applicable delivery charges, before making payment.',
              'No amount is charged automatically when an order is placed on our website.',
              'Customers can review and confirm the final payable amount before completing payment.',
            ],
          },
          { h3: '3.2 Transparency in Delivery Charges' },
          { p: 'We believe in maintaining transparency throughout the shopping experience.' },
          { p: 'Our team will communicate the applicable product amount and delivery charges before confirming the order.' },
          { p: 'There will be no undisclosed delivery charges added after the customer has agreed to the final payable amount, except where a change is expressly communicated and accepted by the customer.' },
        ],
      },
      {
        title: '4. Order Placement and Confirmation',
        body: [
          { p: 'Once a customer places an order through our website, the order details are received by our system for further processing.' },
          { h3: '4.1 Order Placement' },
          { p: 'Customers are requested to provide accurate information while placing an order, including:' },
          {
            ul: [
              'Full name.',
              'Active mobile number.',
              'Complete delivery address.',
              'Correct PIN code.',
              'State and city.',
              'Any additional delivery instructions, if applicable.',
            ],
          },
          { p: 'Providing accurate information helps us process orders efficiently and avoid unnecessary delivery delays.' },
          { h3: '4.2 Order Confirmation Call' },
          { p: 'After receiving an order, our team may contact the customer through a confirmation call.' },
          { p: 'During the confirmation process, our team may:' },
          {
            ul: [
              'Verify the customer’s name and contact number.',
              'Confirm the selected products and quantities.',
              'Verify the complete shipping address.',
              'Confirm the delivery PIN code.',
              'Communicate applicable delivery charges.',
              'Share the final payable amount.',
              'Confirm the customer’s willingness to proceed with the order.',
            ],
          },
          { p: 'Since no payment is collected at the time of placing an order on the website, the final amount will be communicated before payment.' },
          { p: 'Orders may be held or cancelled if the customer cannot be reached or the necessary details cannot be verified.' },
        ],
      },
      {
        title: '5. Order Processing Time',
        body: [
          { p: 'Once an order is successfully confirmed, it enters our order processing system.' },
          { p: 'Our standard order processing time is **1–2 business days**.' },
          { p: 'During this period, we may:' },
          {
            ol: [
              'Verify the order details.',
              'Check product availability.',
              'Prepare the order for packaging.',
              'Conduct necessary quality checks.',
              'Pack the products securely.',
              'Arrange shipment through our courier partner.',
            ],
          },
          { h3: '5.1 Weekend and Public Holiday Orders' },
          { p: 'Orders placed on Saturdays, Sundays, or public holidays will generally be processed on the next working business day.' },
          { p: 'Processing and dispatch may take additional time during:' },
          {
            ul: [
              'Public holidays.',
              'National festivals.',
              'Regional holidays.',
              'High-volume shopping periods.',
              'Special promotional campaigns.',
              'Unexpected operational disruptions.',
            ],
          },
          { p: 'We appreciate your understanding during such periods.' },
        ],
      },
      {
        title: '6. Packaging and Product Handling',
        body: [
          { p: `At ${company.name}, we understand the importance of delivering products in proper condition.` },
          { p: 'We take reasonable precautions while preparing orders for shipment.' },
          { p: 'Our packaging process is intended to:' },
          {
            ul: [
              'Protect products during transportation.',
              'Reduce the possibility of physical damage.',
              'Maintain product packaging and presentation.',
              'Prevent leakage or accidental opening wherever applicable.',
              'Ensure products are packed appropriately for courier handling.',
            ],
          },
          { p: 'The packaging method may vary depending on the nature, size, and quantity of the products ordered.' },
          { p: 'We work with our logistics partners to ensure that packages are handled responsibly throughout the delivery process.' },
        ],
      },
      {
        title: '7. Order Dispatch and Shipment Confirmation',
        body: [
          { p: 'Once your order has been processed and packed, it will be handed over to the selected courier or logistics partner.' },
          { p: 'After dispatch:' },
          {
            ul: [
              'Your order status will be updated.',
              'A shipment confirmation message will be sent to your registered mobile number.',
              'A tracking number or tracking reference will be shared, where available.',
              'Courier details may be provided to help you follow your shipment.',
            ],
          },
          { p: 'The delivery timeline generally begins after dispatch and handover to the courier partner.' },
          { p: 'Please note that order confirmation and shipment dispatch are separate stages of the order process.' },
        ],
      },
      {
        title: '8. Tracking Your Order',
        body: [
          { p: 'We understand that customers want to stay informed about their orders.' },
          { p: 'Once your order has been shipped, you will receive a confirmation message on your registered mobile number containing the tracking number or shipment reference, where available.' },
          { h3: '8.1 How to Track Your Shipment' },
          { p: 'You can track your order by following these steps:' },
          {
            ol: [
              'Locate the shipment confirmation message received on your mobile phone.',
              'Note the tracking number or shipment reference.',
              'Visit the official website of the courier partner.',
              'Enter the tracking number in the shipment tracking section.',
              'View the latest available shipment status.',
            ],
          },
          { h3: '8.2 Tracking Status Updates' },
          { p: 'Depending on the courier partner, you may see updates such as:' },
          {
            ul: [
              'Order processed.',
              'Shipment information received.',
              'Picked up by courier.',
              'In transit.',
              'Reached destination facility.',
              'Out for delivery.',
              'Delivery attempted.',
              'Successfully delivered.',
            ],
          },
          { p: 'Tracking updates are generated and maintained by the courier partner. Therefore, there may occasionally be a delay between the physical movement of a shipment and the appearance of a tracking update.' },
          { p: 'If your tracking information is unavailable or has not been updated for an extended period, please contact our customer support team.' },
        ],
      },
      {
        title: '9. Estimated Delivery Timelines',
        body: [
          { p: 'Our estimated delivery timelines are provided to help customers understand when they can expect their orders.' },
          { p: 'However, actual delivery time may vary depending on:' },
          {
            ul: [
              'Delivery PIN code.',
              'Distance between the dispatch location and destination.',
              'Courier partner operations.',
              'Weather conditions.',
              'Road and transportation conditions.',
              'Public holidays and festivals.',
              'Unexpected logistics disruptions.',
              'Other circumstances beyond our reasonable control.',
            ],
          },
          { p: 'Business days generally exclude Sundays and applicable public holidays.' },
          { p: 'We make reasonable efforts to ensure that orders are dispatched and delivered within the estimated timelines.' },
          { p: 'However, delivery dates are estimates and should not be considered guaranteed delivery commitments unless expressly confirmed.' },
        ],
      },
      {
        title: '10. Delivery Attempts and Customer Availability',
        body: [
          { p: 'Our courier partners generally attempt delivery at the address provided by the customer.' },
          { p: 'To ensure successful delivery, customers are requested to:' },
          {
            ul: [
              'Keep their registered mobile number active.',
              'Be available at the delivery address.',
              'Respond to calls from the delivery executive.',
              'Provide accurate address and location details.',
              'Arrange for an authorized person to receive the package if necessary.',
            ],
          },
          { p: 'If the customer is unavailable during a delivery attempt, the courier partner may attempt redelivery according to its operational procedures.' },
          { p: 'The number of delivery attempts depends on the courier partner.' },
        ],
      },
      {
        title: '11. Failed or Unsuccessful Deliveries',
        body: [
          { p: 'Sometimes, an order may not be delivered successfully due to circumstances such as:' },
          {
            ul: [
              'Customer unavailable at the delivery address.',
              'Incorrect or incomplete shipping address.',
              'Incorrect PIN code.',
              'Customer unreachable by phone.',
              'Restricted access to the delivery location.',
              'Courier service limitations.',
              'Other delivery-related issues.',
            ],
          },
          { p: 'In such situations, our team or courier partner may contact the customer for clarification or further instructions.' },
          { p: 'If delivery cannot be completed after the applicable delivery attempts, the shipment may be returned to our warehouse.' },
          { p: 'Depending on the circumstances, our team may discuss the available options with the customer, including reshipment or other appropriate resolution.' },
        ],
      },
      {
        title: '12. Address Changes and Delivery Information Updates',
        body: [
          { p: 'Customers are requested to carefully verify their delivery address before confirming an order.' },
          { p: 'If you need to change your delivery address after placing an order, please contact our customer support team immediately.' },
          { p: 'Address changes may be possible only before the order is dispatched and are subject to verification and operational feasibility.' },
          { p: 'Once an order has been handed over to the courier partner, address modifications may not be possible.' },
          { p: 'Customers should provide the following information when requesting an address update:' },
          {
            ul: [
              'Order reference number.',
              'Customer name.',
              'Registered mobile number.',
              'Original delivery address.',
              'Corrected delivery address.',
              'New PIN code, if applicable.',
            ],
          },
          { p: 'Any address change request will be evaluated based on shipment status and courier partner capabilities.' },
        ],
      },
      {
        title: '13. Damaged Packages and Products Received in Damaged Condition',
        body: [
          { p: 'We take reasonable care while packing products for delivery. However, damage may occasionally occur during transportation.' },
          { p: 'If you receive a package that appears damaged, tampered with, leaking, or physically affected, please contact our customer support team.' },
          { h3: '13.1 What Should You Do?' },
          { p: 'We recommend the following steps:' },
          {
            ol: [
              'Inspect the outer packaging upon delivery.',
              'Take photographs of any visible external damage.',
              'If possible, record a video while opening the package.',
              'Retain the original packaging and shipping label.',
              'Avoid using the affected product.',
              'Contact our support team with your order reference number.',
            ],
          },
          { h3: '13.2 Resolution of Damaged Shipments' },
          { p: 'After receiving your complaint, our team may request photographs, videos, and other relevant information.' },
          { p: 'Once the issue is reviewed and verified, we will provide an appropriate resolution in accordance with our Cancellation, Return & Refund Policy and applicable law.' },
          { p: 'Depending on the circumstances, an eligible customer may receive a replacement or refund.' },
        ],
      },
      {
        title: '14. Wrong Product or Missing Items',
        body: [
          { p: 'If you receive a product different from what you ordered, or if any item appears to be missing from your package, please inform us.' },
          { p: 'To help us investigate, provide:' },
          {
            ul: [
              'Order reference number.',
              'Customer name.',
              'Product name.',
              'Description of the issue.',
              'Photographs of the package and received items.',
              'Other supporting details requested by our team.',
            ],
          },
          { p: 'Our team will review the complaint and coordinate an appropriate resolution.' },
          { p: 'Eligible claims will be handled in accordance with our Return & Refund Policy and applicable consumer protection requirements.' },
        ],
      },
      {
        title: '15. Delivery Delays',
        body: [
          { p: 'Although we aim to deliver orders within the estimated timelines, unforeseen circumstances may occasionally cause delays.' },
          { p: 'Possible reasons include:' },
          {
            ul: [
              'Heavy rainfall or extreme weather.',
              'Natural disasters.',
              'Transportation disruptions.',
              'Road closures.',
              'Courier network interruptions.',
              'Public holidays.',
              'Festival-related shipment volumes.',
              'Operational difficulties.',
              'Other unexpected circumstances.',
            ],
          },
          { p: 'If your order is delayed beyond the estimated delivery period, please contact our customer support team.' },
          { p: 'We will make reasonable efforts to check the shipment status with the relevant courier partner and provide available updates.' },
        ],
      },
      {
        title: '16. Cash on Delivery and Payment at Delivery',
        body: [
          { p: 'Where Cash on Delivery (COD) is offered, customers may pay the applicable payable amount at the time of delivery, subject to the payment options supported by the courier partner.' },
          { p: 'Important information:' },
          {
            ul: [
              'COD availability may depend on the delivery PIN code.',
              'Applicable delivery charges will be communicated before order confirmation.',
              'Customers should keep the confirmed payable amount ready.',
              'The delivery executive may accept only the payment methods supported by the courier service.',
              'Customers should verify the order details before making payment.',
            ],
          },
          { p: 'If COD is unavailable for a particular location or order, our team will communicate the available payment arrangements.' },
        ],
      },
      {
        title: '17. International Shipping',
        tone: 'note',
        body: [
          { p: `Currently, ${company.name} provides shipping services only within India.` },
          { p: '**International shipping is not available at this time.**' },
          { p: 'We do not currently accept delivery requests for addresses outside India through our website.' },
          { p: 'If international shipping becomes available in the future, the relevant information, service coverage, delivery timelines, and applicable charges will be updated on this page.' },
        ],
      },
      {
        title: '18. Shipping Restrictions and Non-Serviceable Locations',
        body: [
          { p: 'Although we aim to provide nationwide delivery coverage, certain locations may be temporarily or permanently non-serviceable due to courier partner limitations.' },
          { p: 'Some areas may also have restricted delivery services because of:' },
          {
            ul: [
              'Remote geographical locations.',
              'Limited courier availability.',
              'Transportation restrictions.',
              'Security-related restrictions.',
              'Operational or logistical limitations.',
            ],
          },
          { p: 'If your PIN code is not serviceable, our team will inform you wherever possible during order verification.' },
          { p: 'We reserve the right to decline or cancel an order if delivery cannot reasonably be arranged to the provided address, subject to applicable law.' },
        ],
      },
      {
        title: '19. Incorrect Customer Information',
        body: [
          { p: 'Customers are responsible for ensuring that the shipping information submitted while placing an order is accurate and complete.' },
          { p: `${company.name} cannot guarantee successful delivery when incorrect or incomplete information is provided.` },
          { p: 'Examples include:' },
          {
            ul: [
              'Incorrect mobile number.',
              'Incorrect house or flat number.',
              'Missing street or locality details.',
              'Incorrect city or state.',
              'Incorrect PIN code.',
            ],
          },
          { p: 'If an incorrect address results in a failed delivery or returned shipment, our team will review the situation and communicate the appropriate next steps.' },
        ],
      },
      {
        title: '20. Proof of Delivery',
        body: [
          { p: 'Our courier partners may maintain delivery confirmation records, which can include:' },
          {
            ul: [
              'Delivery status updates.',
              'Delivery timestamps.',
              'Recipient confirmation.',
              'Delivery confirmation records.',
              'Other shipment-related information.',
            ],
          },
          { p: 'If you believe your order has been marked as delivered but you have not received it, please contact us promptly.' },
          { p: 'Our team may coordinate with the courier partner to investigate the delivery status.' },
        ],
      },
      {
        title: '21. Order Cancellation During Shipping',
        body: [
          { p: 'Once an order has been dispatched, cancellation may no longer be possible.' },
          { p: 'If you wish to cancel an order after dispatch, please contact our customer support team immediately.' },
          { p: 'Any available resolution will depend on the shipment status and courier partner capabilities.' },
          { p: 'For further details, please refer to our Cancellation, Return & Refund Policy.' },
        ],
      },
      {
        title: '22. Shipping Policy Modifications',
        body: [
          { p: `${company.name} reserves the right to revise, update, or modify this Shipping & Delivery Policy from time to time.` },
          { p: 'Any modifications will be published on this page with an updated revision date.' },
          { p: 'Customers are encouraged to review this policy periodically to remain informed about our shipping practices.' },
          { p: 'All modifications will be subject to applicable laws and regulations.' },
        ],
      },
      {
        title: '23. Customer Support and Delivery Assistance',
        body: [
          { p: 'We believe that clear communication is essential for a positive shopping experience.' },
          { p: 'Our customer support team is available to assist with shipping and delivery-related questions, including:' },
          {
            ul: [
              'Order confirmation inquiries.',
              'Shipping charge information.',
              'Order processing updates.',
              'Dispatch confirmation.',
              'Shipment tracking assistance.',
              'Delivery delays.',
              'Failed delivery attempts.',
              'Address correction requests.',
              'Damaged shipment complaints.',
              'Wrong or missing product complaints.',
              'General shipping-related questions.',
            ],
          },
          { p: 'If you require assistance, please contact us through the details below.' },
        ],
      },
    ],
    contact: ['Contact Information'],
    contactLabels: true,
    addressLabel: 'Business Address',
    contactRef: 'Please keep your order reference number (starting with **GL-**) ready when contacting our support team.',
    closing: {
      title: 'Our Commitment to You',
      inContents: true,
      body: [
        { p: `At ${company.name}, we believe that a great shopping experience does not end when an order is placed. It continues until the product reaches your doorstep safely.` },
        { p: 'We are committed to:' },
        {
          ul: [
            'Providing clear and transparent shipping information.',
            'Communicating applicable delivery charges before payment.',
            'Processing confirmed orders responsibly.',
            'Working with reputable courier partners.',
            'Providing shipment tracking information wherever available.',
            'Assisting customers with delivery-related concerns.',
            'Addressing genuine shipping and product delivery complaints fairly.',
          ],
        },
        { p: 'We continuously strive to improve our order processing, packaging, and delivery experience.' },
        { p: `Thank you for choosing **${company.name}**. We appreciate your trust and look forward to delivering a convenient and satisfying shopping experience!` },
      ],
    },
  },
  {
    id: 'terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions',
    icon: 'doc',
    updated: 'November 5, 2026',
    lead: [
      `Welcome to the official website of **${company.name}** ("Glamorius", "we", "us", or "our"). These Terms & Conditions set out the rules for using this website and for ordering our products.`,
      'Please read these terms carefully before browsing the website, placing an order, or contacting us. They explain your rights and responsibilities, how orders are confirmed, and the limits that apply to the use of our website and products.',
      'By accessing or using this website, or by placing an order with us, you agree to be bound by these Terms & Conditions and by the policies referred to in them. If you do not agree, please do not use this website.',
    ],
    contents: true,
    sections: [
      {
        title: '1. Acceptance of Terms',
        body: [
          { p: 'These Terms & Conditions apply to every visitor, customer, and user of this website.' },
          { p: 'They should be read together with our:' },
          {
            ul: [
              '**Privacy Policy**, which explains how we collect and use your information.',
              '**Shipping & Delivery Policy**, which explains how orders are processed and delivered.',
              '**Cancellation, Return & Refund Policy**, which explains cancellations, returns, replacements, and refunds.',
            ],
          },
          { p: 'Where there is a conflict between these Terms and a specific policy, the specific policy will apply to the matter it covers.' },
        ],
      },
      {
        title: '2. About Glamorius',
        body: [
          { p: `This website is owned and operated by **${company.name}**, a company registered in India.` },
          {
            ul: [
              `Registered/Business Address: ${company.address.join(', ')}.`,
              `GSTIN: ${company.gstin}.`,
              `Customer Support Phone: +91 ${company.phones[0].number}.`,
              `Customer Support Email: ${company.email}.`,
            ],
          },
        ],
      },
      {
        title: '3. Eligibility and Use of the Website',
        body: [
          { h3: '3.1 Eligibility' },
          {
            ul: [
              'You must be at least 18 years of age, or use this website under the supervision of a parent or legal guardian, to place an order.',
              'You must be legally capable of entering into a binding contract under the laws of India.',
              'Orders are accepted only for delivery addresses within India.',
            ],
          },
          { h3: '3.2 Permitted Use' },
          { p: 'You may use this website for personal, non-commercial purposes, including browsing products, placing orders, reading our policies, and contacting our support team.' },
          { p: 'We may suspend, restrict, or refuse access to the website, or decline orders, where we reasonably believe these Terms have been breached.' },
        ],
      },
      {
        title: '4. Information You Provide',
        body: [
          { p: 'When you place an order, contact us, or sign up for updates, you agree that:' },
          {
            ul: [
              'The name, mobile number, delivery address, city, PIN code, and email address you provide are accurate, complete, and your own (or provided with the permission of the person concerned).',
              'You will keep your phone number reachable so that our team can confirm your order.',
              'You will inform us promptly if any of your order details change before dispatch.',
            ],
          },
          { p: 'We are not responsible for delays, failed deliveries, or cancellations caused by incorrect or incomplete information. Please see our Shipping & Delivery Policy for details.' },
          { p: 'Your information is handled in accordance with our Privacy Policy.' },
        ],
      },
      {
        title: '5. Products and Product Information',
        body: [
          { p: 'We make reasonable efforts to describe and display our products accurately. However:' },
          {
            ul: [
              'Product images, campaign artwork, and illustrations of herbs or ingredients are for presentation and may differ slightly from the actual product or packaging.',
              'Colours may appear differently depending on your screen and device settings.',
              'Packaging designs may be updated from time to time without prior notice.',
              'The label printed on the product is the primary source of information on ingredients, net quantity, directions for use, and precautions.',
            ],
          },
          { p: 'All products are subject to availability. We may limit order quantities, discontinue products, or change product listings at any time.' },
        ],
      },
      {
        title: '6. Prices, MRP and Offers',
        body: [
          {
            ul: [
              'All prices on this website are listed in Indian Rupees (₹).',
              'The price, MRP, and any offer are shown on each product page.',
              'Prices, offers, and Buy 1 Get 1 FREE eligibility may change without prior notice.',
              'Offers are valid only for the period and conditions stated, and cannot be combined unless expressly mentioned.',
              'Any applicable delivery charges will be communicated during the order confirmation call, before you pay.',
            ],
          },
          { p: 'If a product is listed at an incorrect price due to a technical or typographical error, we may cancel the order or contact you to confirm the correct price before proceeding. You will not be charged without your agreement.' },
        ],
      },
      {
        title: '7. Orders and Order Confirmation',
        body: [
          { h3: '7.1 Placing an Order' },
          { p: 'When you submit an order on our website, you receive an order reference number starting with **GL-**. Submitting an order is a request to purchase and does not by itself create a binding contract.' },
          { h3: '7.2 Confirmation by Phone' },
          { p: 'Our team will contact you on the mobile number you provided to:' },
          {
            ol: [
              'Verify your name and contact details.',
              'Confirm the products and quantities ordered.',
              'Confirm your delivery address and PIN code.',
              'Share any applicable delivery charges and the final payable amount.',
              'Confirm that you wish to proceed with the order.',
            ],
          },
          { p: 'Your order is confirmed only after this confirmation is completed.' },
          { h3: '7.3 Our Right to Decline Orders' },
          { p: 'We may decline or cancel an order, before or after confirmation, where:' },
          {
            ul: [
              'The product is out of stock or unavailable.',
              'The delivery PIN code is not serviceable.',
              'We are unable to reach you or verify your details.',
              'There is an error in the price or product information.',
              'We reasonably suspect fraudulent, abusive, or unauthorised activity.',
            ],
          },
          { p: 'If an order is cancelled after a payment has been collected, any eligible amount will be refunded in accordance with our Cancellation, Return & Refund Policy.' },
        ],
      },
      {
        title: '8. Payment',
        body: [
          {
            ul: [
              '**No payment is collected on this website** when you place an order.',
              'The final payable amount, including any delivery charges, is communicated during the order confirmation call.',
              'Where Cash on Delivery (COD) is offered, you may pay at the time of delivery using the payment options supported by the courier partner.',
              'Any other available payment arrangements will be communicated by our team.',
              'Please verify the order details and amount before making any payment.',
            ],
          },
          { p: 'We will never ask for your card PIN, CVV, OTP, or banking passwords. If anyone claiming to represent Glamorius asks for these details, please do not share them and contact us immediately.' },
        ],
      },
      {
        title: '9. Shipping and Delivery',
        body: [
          { p: 'Orders are shipped within India through our courier and logistics partners. Delivery timelines are estimates and may vary depending on location, courier operations, and circumstances beyond our control.' },
          { p: 'Full details on shipping methods, delivery timelines, charges, tracking, failed deliveries, and damaged packages are available in our **Shipping & Delivery Policy**.' },
        ],
      },
      {
        title: '10. Cancellation, Returns and Refunds',
        body: [
          { p: 'You may cancel an order free of charge before it is dispatched. Returns, replacements, and refunds are available for eligible cases, such as damaged, defective, or wrong products.' },
          { p: 'Due to the personal-care nature of our products, opened or used products are generally not eligible for return, unless they were damaged or defective upon arrival.' },
          { p: 'Please refer to our **Cancellation, Return & Refund Policy** for the complete terms and process.' },
        ],
      },
      {
        title: '11. Product Use and Safety',
        tone: 'note',
        body: [
          { p: 'The information on this website is for general informational purposes only and **does not constitute medical advice**.' },
          {
            ul: [
              'Always read the label and use every product as directed.',
              'For external use only, unless the label states otherwise.',
              'Avoid contact with eyes. If contact occurs, rinse thoroughly with water.',
              'Discontinue use if irritation, redness, or discomfort occurs.',
              'Keep products out of reach of children.',
              'For a persistent skin, scalp, or hair condition, consult a doctor or dermatologist.',
            ],
          },
          { p: 'Results and experiences may vary from person to person.' },
        ],
      },
      {
        title: '12. Reviews, Feedback and Submissions',
        body: [
          { p: 'Customer reviews and notes shown on this website describe personal experiences. They are not clinical studies and should not be treated as professional advice.' },
          { p: 'When you send us a review, feedback, question, or other content, you confirm that it is genuine and lawful, and you allow us to use, edit for length or clarity, and display it on our website and communication channels.' },
          { p: 'We may decline or remove content that is false, offensive, misleading, unrelated to our products, or that infringes the rights of others.' },
        ],
      },
      {
        title: '13. Intellectual Property Rights',
        body: [
          { p: `Unless otherwise stated, ${company.name} and/or its licensors own the intellectual property rights for all material on this website, including:` },
          {
            ul: [
              'The Glamorius name, logo, and brand identity. Product names and brand marks such as WOW Skin Science, WOW Life Science, Nature Derma and Body Cupid belong to their respective owners.',
              'Product names, packaging designs, and labels.',
              'Product photographs, campaign artwork, and videos.',
              'Website text, layout, graphics, and design.',
            ],
          },
          { p: 'All intellectual property rights are reserved. Nothing on this website grants you a licence to use our trademarks or content without our prior written permission.' },
        ],
      },
      {
        title: '14. Prohibited Uses',
        body: [
          { p: 'You are specifically restricted from all of the following:' },
          {
            ul: [
              'Publishing any website material in any other media without permission.',
              'Selling, sublicensing, and/or otherwise commercialising any website material.',
              'Using this website in any way that is or may be damaging to this website or its users.',
              'Placing false, fake, or fraudulent orders, or orders on behalf of others without their consent.',
              'Attempting to gain unauthorised access to the website, its servers, or related systems.',
              'Using bots, scrapers, or automated tools to collect data from this website.',
              'Reselling our products as an unauthorised seller or misrepresenting your association with Glamorius.',
              'Using this website contrary to applicable laws and regulations.',
            ],
          },
        ],
      },
      {
        title: '15. Third-Party Services and Links',
        body: [
          { p: 'Our website may contain links to, or rely on, third-party services such as courier tracking websites, maps, and payment or delivery partners.' },
          { p: 'We do not control these third-party services and are not responsible for their content, availability, or practices. Your use of them is subject to their own terms and policies.' },
        ],
      },
      {
        title: '16. Privacy',
        body: [
          { p: 'We respect your privacy. The personal information you share with us is collected, used, and protected as described in our **Privacy Policy**.' },
        ],
      },
      {
        title: '17. Disclaimer of Warranties',
        body: [
          { p: 'This website and its content are provided on an "as is" and "as available" basis. While we make reasonable efforts to keep the website accurate, secure, and available, we do not guarantee that:' },
          {
            ul: [
              'The website will be uninterrupted, error-free, or free of viruses.',
              'All information on the website is complete, current, or free of typographical errors.',
              'Any particular result will be achieved by using our products.',
            ],
          },
          { p: 'Nothing in this section limits any warranty or right that cannot be excluded under applicable law.' },
        ],
      },
      {
        title: '18. Limitation of Liability',
        body: [
          { p: `To the maximum extent permitted by law, ${company.name}, its directors, officers, and employees shall not be liable for any indirect, incidental, special, or consequential loss arising out of or in connection with your use of this website.` },
          { p: 'Where liability cannot be excluded, our total liability in relation to any order shall be limited to the amount actually paid by you for that order.' },
          { p: 'Nothing in these Terms limits your statutory rights as a consumer under applicable Indian law.' },
        ],
      },
      {
        title: '19. Indemnity',
        body: [
          { p: `You agree to indemnify and hold harmless ${company.name}, its directors, officers, and employees from any claims, losses, or expenses arising from your breach of these Terms, your misuse of the website, or your violation of any law or the rights of a third party.` },
        ],
      },
      {
        title: '20. Events Beyond Our Control',
        body: [
          { p: 'We shall not be responsible for any delay or failure to perform our obligations caused by events beyond our reasonable control, including:' },
          {
            ul: [
              'Natural disasters, floods, heavy rainfall, or extreme weather.',
              'Epidemics, pandemics, or government restrictions.',
              'Strikes, transport disruptions, or courier network failures.',
              'Internet, server, or power outages.',
              'Any other circumstances beyond our reasonable control.',
            ],
          },
        ],
      },
      {
        title: '21. Governing Law and Jurisdiction',
        body: [
          { p: 'These Terms will be governed by and interpreted in accordance with the laws of India.' },
          { p: 'You submit to the non-exclusive jurisdiction of the courts located in Maharashtra for the resolution of any disputes arising from these Terms or your use of this website.' },
          { p: 'Before taking any formal action, we encourage you to contact our customer support team so that we can try to resolve your concern amicably.' },
        ],
      },
      {
        title: '22. Changes to These Terms',
        body: [
          { p: `${company.name} reserves the right to revise, update, or modify these Terms & Conditions from time to time.` },
          { p: 'Any changes will be published on this page with an updated "Last Updated" date. The Terms in effect at the time you place an order will apply to that order.' },
          { p: 'We encourage you to review this page periodically.' },
        ],
      },
      {
        title: '23. Severability and Entire Agreement',
        body: [
          { p: 'If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect.' },
          { p: 'These Terms, together with our Privacy Policy, Shipping & Delivery Policy, and Cancellation, Return & Refund Policy, form the entire agreement between you and us regarding the use of this website.' },
          { p: 'Our failure to enforce any right or provision of these Terms will not be considered a waiver of that right or provision.' },
        ],
      },
    ],
    contact: [
      '24. Contact Us',
      'If you have any questions about these Terms & Conditions, please contact our customer support team.',
    ],
    contactLabels: true,
    contactInContents: true,
    contactRef: 'Please mention your order number starting with **GL-** for order-related questions.',
    closing: {
      title: 'Thank You for Choosing Glamorius',
      body: [
        { p: 'We value the trust you place in us and are committed to clear, fair, and transparent dealings with every customer.' },
        { p: `Thank you for choosing **${company.name}**. We look forward to serving you.` },
      ],
    },
  },
  {
    id: 'refunds',
    label: 'Cancellation, Return & Refund',
    title: 'Cancellation, Return & Refund Policy',
    icon: 'refund',
    updated: 'November 5, 2026',
    lead: [
      `At **${company.name}**, we value your trust and strive to provide a smooth, transparent, and satisfying shopping experience. We carefully inspect and process orders to ensure that you receive products in good condition and as described on our website.`,
      'We understand that sometimes you may need to cancel an order, return a product, or request a refund. This policy explains the terms, conditions, procedures, and responsibilities associated with cancellations, returns, and refunds when shopping with us.',
      'By placing an order on our website, you agree to the terms outlined in this policy.',
    ],
    contents: true,
    sections: [
      {
        title: '1. Order Cancellation Policy',
        body: [
          { p: 'We understand that plans can change. Therefore, we provide customers with the option to cancel orders before dispatch.' },
          { h3: '1.1 Cancellation Before Dispatch' },
          {
            ul: [
              'Customers can request order cancellation at any time before the order is dispatched.',
              'No payment is collected when an order is placed, so cancellation before dispatch is free of charge.',
              'There are no cancellation fees for eligible orders cancelled before dispatch.',
              'Once your cancellation request is received and confirmed, we will stop further processing of the order wherever possible.',
            ],
          },
          { h3: '1.2 Cancellation After Dispatch' },
          {
            ul: [
              'Once an order has been dispatched from our warehouse, cancellation may not be possible.',
              'If the shipment is already handed over to the delivery partner, we may not be able to stop the delivery.',
              'In such situations, customers should contact our support team for assistance.',
              'Any return or refund request after dispatch will be handled according to our Return & Refund Policy.',
            ],
          },
          { h3: '1.3 How to Cancel an Order' },
          { p: 'To cancel your order, you can:' },
          {
            ol: [
              'Inform our customer support team during the order confirmation call.',
              'Contact us directly using the phone number or email address provided below.',
              'Share your order reference number, which starts with **GL-**.',
              'Mention your registered name and contact number to help us identify your order.',
            ],
          },
          { p: 'Cancellation requests are subject to order processing and dispatch status.' },
        ],
      },
      {
        title: '2. Return Policy',
        body: [
          { p: `At ${company.name}, we aim to deliver products that meet the quality standards and descriptions displayed on our website.` },
          { p: 'Customers may request a return if the product received falls under any of the following eligible circumstances:' },
          { h3: '2.1 Eligible Reasons for Return' },
          { p: 'We accept return requests in the following situations:' },
          {
            term: [
              'A. Damaged Product Received',
              'If your product arrives damaged, broken, leaking, or otherwise physically damaged during transportation, you may contact our customer support team.',
            ],
          },
          {
            term: [
              'B. Defective Product Received',
              'If the product has a manufacturing defect or does not function as intended, you may request a return or replacement, subject to verification.',
            ],
          },
          {
            term: [
              'C. Wrong Product Delivered',
              'If you receive a product different from the one ordered, please inform us so that we can investigate and arrange an appropriate resolution.',
            ],
          },
          {
            term: [
              'D. Product Not as Described',
              'If the product received significantly differs from its description, specifications, or other important information displayed on our website, you may submit a return request.',
            ],
          },
          { h3: '2.2 Conditions for Accepting Returns' },
          { p: 'For a return request to be considered:' },
          {
            ul: [
              'The issue must fall under one of our eligible return categories.',
              'Customers should contact us as soon as possible after receiving the product.',
              'The product should be retained in its original packaging, wherever possible.',
              'Customers may be asked to provide photographs or videos showing the issue.',
              'The order reference number and relevant purchase details must be provided.',
              'All return requests are subject to verification and approval by our team.',
            ],
          },
        ],
      },
      {
        title: '3. Personal-Care Products: Important Return Restrictions',
        tone: 'note',
        body: [
          { p: 'Due to the personal-care nature of our products, hygiene and customer safety are extremely important to us.' },
          { p: 'Therefore:' },
          {
            ul: [
              'Opened or used products are generally not eligible for return or refund.',
              'Products that have been unsealed, partially consumed, or used cannot be returned for reasons such as personal preference or dissatisfaction with the product.',
              'Products with damaged or defective conditions upon arrival may still qualify for a return or refund, even if the packaging has been opened solely to identify the issue.',
              'Customers should not continue using a product if they notice any damage, leakage, or defect.',
            ],
          },
          { p: 'These restrictions do not affect customers’ applicable legal rights.' },
        ],
      },
      {
        title: '4. How to Request a Return',
        body: [
          { p: 'If you receive an incorrect, damaged, defective, or incorrectly described product, follow these steps:' },
          { step: ['Step 1: Contact Our Support Team', 'Reach out to us through our official phone number or email address.'] },
          {
            step: [
              'Step 2: Provide Order Details',
              'Share the following information:',
              [
                'Order reference number (starting with GL-).',
                'Customer name.',
                'Registered mobile number.',
                'Name of the product.',
                'Reason for requesting a return.',
              ],
            ],
          },
          {
            step: [
              'Step 3: Share Supporting Evidence',
              'Our team may request photographs or videos of the product, packaging, shipping label, or visible damage to help verify your claim.',
            ],
          },
          { step: ['Step 4: Verification', 'Our team will review your request and may contact you for additional information.'] },
          {
            step: [
              'Step 5: Return Instructions',
              'If your request is approved, we will communicate the return procedure and collection or shipping instructions.',
            ],
          },
          {
            step: [
              'Step 6: Inspection and Resolution',
              'Once the returned product is received and inspected, we will inform you of the available resolution, subject to this policy and applicable law.',
            ],
          },
        ],
      },
      {
        title: '5. Refund Policy',
        body: [
          { p: 'We offer refunds for eligible orders and approved return requests in accordance with this policy.' },
          { h3: '5.1 When Are Refunds Available?' },
          { p: 'Refunds may be considered in the following situations:' },
          {
            ul: [
              'A damaged product was delivered.',
              'A defective product was delivered.',
              'The wrong product was delivered.',
              'The delivered product significantly differs from its website description.',
              'An eligible order was successfully cancelled before dispatch and a payment was collected, if applicable.',
            ],
          },
          { h3: '5.2 Refund Approval' },
          { p: 'All refund requests are subject to verification.' },
          { p: 'Our team may review:' },
          {
            ul: [
              'The original order details.',
              'The reason for the refund request.',
              'Photographs or videos submitted by the customer.',
              'The condition of the returned product.',
              'The results of the product inspection.',
            ],
          },
          { p: 'Once the claim is verified and approved, we will initiate the refund process.' },
        ],
      },
      {
        title: '6. Refund Processing and Timeline',
        body: [
          { p: 'After receiving and inspecting an eligible returned product:' },
          {
            ol: [
              'Our team will verify the returned product and the reported issue.',
              'We will communicate the refund approval or other applicable resolution.',
              'Approved refunds will be processed through the original payment method, wherever applicable.',
              'The time required for the refund to appear in your account may depend on your bank, payment provider, or financial institution.',
              'Our support team will communicate the applicable refund timeline.',
            ],
          },
          { p: 'Please note that processing and crediting times may vary depending on the payment method and banking procedures.' },
        ],
      },
      {
        title: '7. Replacement Policy',
        body: [
          { p: 'Depending on product availability and the nature of the reported issue, we may offer a replacement instead of a refund.' },
          { p: 'A replacement may be considered when:' },
          {
            ul: [
              'The product delivered was damaged.',
              'The product delivered was defective.',
              'The wrong product was delivered.',
              'The product received did not match the product ordered.',
            ],
          },
          { p: 'Replacement requests are subject to verification, stock availability, and applicable consumer protection requirements.' },
          { p: 'If a replacement cannot reasonably be provided, an eligible refund may be offered.' },
        ],
      },
      {
        title: '8. Non-Refundable and Non-Returnable Items',
        body: [
          { p: 'Except where required by applicable law or where the product is defective or damaged upon arrival, the following are generally not eligible for return or refund:' },
          {
            ul: [
              'Opened or used personal-care products.',
              'Products that are not in their original condition due to customer handling or misuse.',
              'Products damaged after delivery due to improper storage, handling, or usage by the customer.',
              'Products returned without prior authorization, where authorization is required.',
              'Products that do not meet the eligibility conditions specified in this policy.',
              'Shipping or delivery charges, except where otherwise required by applicable law or where the charge resulted from our error.',
            ],
          },
          {
            note: [
              'Important',
              'Nothing in this section limits your statutory rights concerning defective, damaged, misrepresented, or incorrectly supplied products.',
            ],
          },
        ],
      },
      {
        title: '9. Return Shipping Charges',
        body: [
          { p: 'We aim to make the return process fair and transparent.' },
          { h3: '9.1 Returns Due to Our Error' },
          { p: 'If the return is required because of an issue attributable to us, including:' },
          {
            ul: [
              'Wrong product delivered.',
              'Damaged product delivered.',
              'Defective product delivered.',
              'Product significantly different from its website description.',
            ],
          },
          { p: 'We will bear the applicable return shipping costs.' },
          { h3: '9.2 Other Return Requests' },
          { p: 'If a return is accepted for a reason not attributable to our error, the return shipping cost may be the customer’s responsibility, subject to applicable law and the terms communicated during return approval.' },
          { h3: '9.3 Unauthorized Returns' },
          { p: 'Customers should contact our support team before sending any product back. Returns sent without prior coordination may experience processing delays.' },
        ],
      },
      {
        title: '10. Order Delivery and Failed Delivery',
        body: [
          { p: 'If a delivery attempt is unsuccessful, our delivery partner may attempt redelivery according to its operational procedures.' },
          { p: 'Customers are requested to:' },
          {
            ul: [
              'Provide accurate delivery details while placing an order.',
              'Ensure their registered phone number is reachable.',
              'Be available to receive the shipment.',
              'Contact our support team if there is a delivery-related issue.',
            ],
          },
          { p: 'If an order is returned to us because of an unsuccessful delivery, our team may contact the customer to determine the appropriate next steps.' },
          { p: 'Any applicable refund or reshipment will be handled in accordance with the circumstances and applicable law.' },
        ],
      },
      {
        title: '11. Important Customer Responsibilities',
        body: [
          { p: 'To ensure a smooth return and refund experience, customers are requested to:' },
          {
            ul: [
              'Check their order details carefully before confirming an order.',
              'Provide accurate contact and shipping information.',
              'Inspect delivered products upon receipt.',
              'Report damaged, defective, or incorrect products promptly.',
              'Preserve original packaging wherever possible.',
              'Provide genuine and accurate information when submitting a return or refund request.',
              'Keep the order reference number available for all communications.',
            ],
          },
        ],
      },
      {
        title: '12. Fraud Prevention and Verification',
        body: [
          { p: `To protect our customers and maintain the integrity of our services, ${company.name} reserves the right to verify return and refund requests.` },
          { p: 'We may request additional information or supporting evidence where reasonably necessary.' },
          { p: 'Any suspected fraudulent or misleading claim may be investigated in accordance with applicable law.' },
          { p: 'However, legitimate consumer complaints and statutory rights will be handled in accordance with applicable consumer protection requirements.' },
        ],
      },
      {
        title: '13. Changes to This Policy',
        body: [
          { p: `${company.name} reserves the right to update, modify, or revise this Cancellation, Return & Refund Policy from time to time.` },
          { p: 'Any changes will be published on this page along with the revised "Last Updated" date.' },
          { p: 'Customers are encouraged to review this page periodically to stay informed about our latest policies.' },
          { p: 'The policy applicable to an order will be interpreted in accordance with applicable law and the circumstances of the transaction.' },
        ],
      },
    ],
    contact: [
      '14. Contact Us',
      'If you have questions, concerns, or requests relating to order cancellation, returns, replacements, or refunds, please contact our customer support team.',
    ],
    contactLabels: true,
    contactInContents: true,
    contactRef: 'Please mention your order number starting with **GL-** when contacting us.',
    contactHelps: [
      'Order cancellation requests.',
      'Return and refund inquiries.',
      'Damaged or defective product complaints.',
      'Wrong product delivery complaints.',
      'Replacement requests.',
      'Delivery-related assistance.',
    ],
    closing: {
      title: 'Our Commitment to Customers',
      body: [
        { p: `At ${company.name}, customer satisfaction, transparency, product quality, and trust are important to us.` },
        { p: 'We are committed to addressing genuine customer concerns fairly and providing appropriate assistance throughout the shopping experience.' },
        { p: `Thank you for choosing **${company.name}**. We appreciate your trust and look forward to serving you.` },
      ],
    },
  },
]

const policyIds = policies.map((policy) => policy.id)

function Icon({ name }) {
  const props = {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }
  if (name === 'shield') {
    return (
      <svg {...props}>
        <path d="M16 4.5 26 8.5v8.2c0 6-4.2 9.6-10 11.8-5.8-2.2-10-5.8-10-11.8V8.5L16 4.5z" />
        <path d="M12 16.5 15 19.5 20.5 13" />
      </svg>
    )
  }
  if (name === 'strand') {
    return (
      <svg {...props}>
        <path d="M18 5c2 6-6 8-4 14s6 8 4 12" />
        <path d="M13 9c-2 1.2-3 2.4-3 4" />
      </svg>
    )
  }
  if (name === 'spark') {
    return (
      <svg {...props}>
        <path d="M18 5c2 6-6 8-4 14s6 8 4 12" />
        <path d="M8 12.5 10.2 13 11 15.2 11.8 13 14 12.5 11.8 12 11 9.8 10.2 12 8 12.5z" />
      </svg>
    )
  }
  if (name === 'leaf') {
    return (
      <svg {...props}>
        <path d="M8 20c8-1 14-8 16-16-8 2-15 8-16 16z" />
        <path d="M12 16c2 2 4 3 7 4" />
        <path d="M16 22c-1 3-1 5 0 6" />
      </svg>
    )
  }
  if (name === 'user') {
    return (
      <svg {...props}>
        <circle cx="16" cy="11" r="4.5" />
        <path d="M7.5 26c1.4-4 4.4-6 8.5-6s7.1 2 8.5 6" />
      </svg>
    )
  }
  if (name === 'phone') {
    return (
      <svg {...props}>
        <path d="M9.2 6.8c.4 3.2 2 6.2 4.4 8.6s5.4 4 8.6 4.4l1.3-2.8-3-1.5-1.1 1.1a11 11 0 0 1-4.8-4.8l1.1-1.1-1.5-3L9.2 6.8z" />
      </svg>
    )
  }
  if (name === 'mail') {
    return (
      <svg {...props}>
        <rect x="5.5" y="8" width="21" height="16" rx="2" />
        <path d="m6.5 10 9.5 7 9.5-7" />
      </svg>
    )
  }
  if (name === 'pin') {
    return (
      <svg {...props}>
        <path d="M16 27s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
        <circle cx="16" cy="15" r="2.3" />
      </svg>
    )
  }
  if (name === 'grid') {
    return (
      <svg {...props}>
        <rect x="6" y="6" width="8" height="8" rx="1.5" />
        <rect x="18" y="6" width="8" height="8" rx="1.5" />
        <rect x="6" y="18" width="8" height="8" rx="1.5" />
        <rect x="18" y="18" width="8" height="8" rx="1.5" />
      </svg>
    )
  }
  if (name === 'sliders') {
    return (
      <svg {...props}>
        <path d="M6 10h20M6 16h20M6 22h20" />
        <circle cx="12" cy="10" r="2.2" fill="currentColor" />
        <circle cx="21" cy="16" r="2.2" fill="currentColor" />
        <circle cx="14" cy="22" r="2.2" fill="currentColor" />
      </svg>
    )
  }
  if (name === 'check') {
    return (
      <svg {...props}>
        <circle cx="16" cy="16" r="11" />
        <path d="M11 16.5 14.5 20 21 12.5" />
      </svg>
    )
  }
  if (name === 'truck') {
    return (
      <svg {...props}>
        <path d="M3.5 9h14v12h-14z" />
        <path d="M17.5 13h5.5l4 4.5V21h-9.5" />
        <circle cx="9" cy="22.5" r="2.5" />
        <circle cx="22" cy="22.5" r="2.5" />
      </svg>
    )
  }
  if (name === 'doc') {
    return (
      <svg {...props}>
        <path d="M8 4h11l6 6v18H8z" />
        <path d="M19 4v6h6M12 16h9M12 20h9M12 24h6" />
      </svg>
    )
  }
  if (name === 'refund') {
    return (
      <svg {...props}>
        <path d="M6 12a10.5 10.5 0 1 1 1.6 10.4" />
        <path d="M5 5.5V12h6.5" />
        <path d="M16 10.5v11M19 13c-.6-1-1.7-1.5-3-1.5-1.8 0-3 .9-3 2.2 0 3.2 6 1.8 6 4.8 0 1.3-1.3 2.3-3 2.3-1.4 0-2.6-.6-3.2-1.6" />
      </svg>
    )
  }
  if (name === 'alert') {
    return (
      <svg {...props}>
        <path d="M16 5 28 26H4z" />
        <path d="M16 13v6M16 22.5v.5" />
      </svg>
    )
  }
  if (name === 'play') {
    return (
      <svg {...props}>
        <path d="M12 9.5v13l11-6.5-11-6.5z" fill="currentColor" />
      </svg>
    )
  }
  if (name === 'video') {
    return (
      <svg {...props}>
        <rect x="5" y="9" width="16" height="14" rx="2.5" />
        <path d="m21 14 6-3.5v11L21 18" />
      </svg>
    )
  }
  if (name === 'expand') {
    return (
      <svg {...props}>
        <path d="M19 6h7v7M13 26H6v-7M26 6l-8 8M6 26l8-8" />
      </svg>
    )
  }
  if (name === 'heart') {
    return (
      <svg {...props}>
        <path d="M16 26s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z" />
      </svg>
    )
  }
  return (
    <svg {...props}>
      <path d="M8 10h16l-1.2 14.2a2 2 0 0 1-2 1.8H11.2a2 2 0 0 1-2-1.8L8 10z" />
      <path d="M12 10V8.5A4 4 0 0 1 16 4.5 4 4 0 0 1 20 8.5V10" />
    </svg>
  )
}

function Logo({ onHome }) {
  return (
    <a
      className="logo"
      href="/"
      aria-label="Glamorius home"
      onClick={(event) => {
        event.preventDefault()
        onHome()
      }}
    >
      <img src="/images/logo.png" alt="" width="804" height="199" />
    </a>
  )
}

function Reveal({ className = '', children, delay = 0 }) {
  return (
    <div
      className={`reveal ${className}`.trim()}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}

function cartLines(cart) {
  return cart
    .map((item) => {
      const product = productById(item.id)
      if (!product) return null
      return { ...item, product, name: product.name, total: item.qty * product.price }
    })
    .filter(Boolean)
}

function orderSummary(order) {
  return order.lines.map((line) => `${line.qty} × ${line.name}`).join(', ')
}

function loadCart() {
  try {
    const raw = sessionStorage.getItem('glamorius-cart')
    const parsed = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => item && item.qty > 0 && productById(item.id))
  } catch {
    return []
  }
}

function AboutPage({ onShop }) {
  return (
    <main className="about-page" id="about-main">
      <section className="about-hero">
        <div className="about-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="2.1" fill="currentColor" />
            <circle cx="12" cy="6" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="12" cy="18" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="6" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="18" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
        <div className="wrap about-hero-copy">
          <p className="about-pill">About Glamorius</p>
          <h1>
            Care that starts with what’s inside.
          </h1>
          <p className="lede">
            Glamorius brings you WOW Skin Science, WOW Life Science, Nature Derma
            and Body Cupid. Hair, skin, body and wellness from four WOW brands,
            in one cart.
          </p>
          <div className="about-chips">
            <span>WOW Skin Science</span>
            <span>WOW Life Science</span>
            <span>Nature Derma</span>
            <span>Body Cupid</span>
          </div>
        </div>
      </section>

      <section className="about-sheet">
        <div className="wrap">
          <div className="mv-grid">
            <article className="mv-card">
              <span className="mv-icon mission" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="7" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
                </svg>
              </span>
              <div>
                <h3>Our mission</h3>
                <p>
                  Make everyday care simple: natural actives and derm-led formulas for
                  hair, skin, body and wellness, all from one trusted store.
                </p>
              </div>
            </article>
            <article className="mv-card">
              <span className="mv-icon vision" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M2.5 12S6.5 6.5 12 6.5 21.5 12 21.5 12 17.5 17.5 12 17.5 2.5 12 2.5 12z" />
                  <circle cx="12" cy="12" r="2.4" />
                </svg>
              </span>
              <div>
                <h3>Our vision</h3>
                <p>
                  A routine for every concern, built from ingredients you can name and
                  powered by nature and science for real results.
                </p>
              </div>
            </article>
          </div>

          <div className="value-grid">
            {[
              ['What’s inside', 'Onion, rosemary, vitamin C, niacinamide: actives you can name.'],
              ['Clean labels', 'Many formulas leave out parabens, sulphates and silicones.'],
              ['100% authentic', 'Every product comes straight from the brand.'],
              ['Honest checkout', 'Nothing is charged on this page. The desk confirms by phone first.'],
            ].map(([title, detail]) => (
              <article className="value-card" key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section journey">
        <div className="wrap">
          <p className="kicker">The path here</p>
          <h2>
            Four brands. <em>One cart.</em>
          </h2>
          <div className="journey-track">
            {[
              ['01', 'WOW Skin Science', 'Hair and skin care with natural actives, from onion oil to ACV shampoo.'],
              ['02', 'WOW Life Science', 'Daily wellness and supplements: omega-3, magnesium and effervescents.'],
              ['03', 'Nature Derma', 'Gentle, derm-led skincare: pH balanced, fragrance-free face washes and serums.'],
              ['04', 'Body Cupid', 'Body care and fragrance: body butters, scrubs, mists and perfumes.'],
            ].map(([num, title, detail]) => (
              <article className="step-card" key={num}>
                <span className="num">{num}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="about-blend">
          <div className="about-blend-copy">
            <p className="kicker">Pick your focus</p>
            <h2>
              Real routines, real results.
            </h2>
            <p>
              Hair fall, dandruff, acne, dark spots, dull skin or low energy: start
              with your concern and build a routine from what’s inside. Mix any
              eligible products for Buy 1 Get 1 FREE.
            </p>
            <a className="btn btn-gold" href="/products" onClick={onShop}>
              Shop bestsellers
            </a>
          </div>
          <img src={shots[8].src} alt={shots[8].alt} />
        </div>
      </section>
    </main>
  )
}

const storeCats = [{ id: 'all', label: 'All Products', icon: 'leaf' }, ...productCategories]
const storeForms = [...new Set(products.map((product) => product.form))]
const PRICE_CAP = Math.max(500, Math.ceil(Math.max(...products.map((product) => product.price)) / 100) * 100)

function ratingFor(product) {
  if (product.rating) return { score: product.rating.score.toFixed(1), count: product.rating.count }
  const notes = reviews.filter((review) => review.product === product.id)
  if (!notes.length) return null
  return { score: (notes.reduce((sum, review) => sum + review.stars, 0) / notes.length).toFixed(1), count: notes.length }
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

function ProductsPage({ onAdd, onOpen }) {
  const [cat, setCat] = useState('all')
  const [maxPrice, setMaxPrice] = useState(PRICE_CAP)
  const [forms, setForms] = useState(storeForms)
  const [sort, setSort] = useState('popular')
  const [wish, setWish] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('glamorius-wish') || '[]')
      return Array.isArray(saved) ? saved.filter((id) => productById(id)) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('glamorius-wish', JSON.stringify(wish))
    } catch {
      // Storage can be unavailable (private mode); the wishlist still works for this visit.
    }
  }, [wish])
  const [filtersOpen, setFiltersOpen] = useState(false)

  const inCat = (product, id) => id === 'all' || (id === 'wish' ? wish.includes(product.id) : product.categories.includes(id))
  const visible = products
    .map((product, index) => ({ product, index }))
    .filter(({ product }) => inCat(product, cat) && product.price <= maxPrice && forms.includes(product.form))
    .sort((a, b) => {
      if (sort === 'low') return a.product.price - b.product.price
      if (sort === 'high') return b.product.price - a.product.price
      if (sort === 'rated') return (b.product.rating?.score || 0) - (a.product.rating?.score || 0)
      return a.index - b.index
    })
    .map(({ product }) => product)
  const catLabel = cat === 'wish' ? 'Wishlist' : storeCats.find((item) => item.id === cat).label

  function resetFilters() {
    setCat('all')
    setMaxPrice(PRICE_CAP)
    setForms(storeForms)
  }

  function toggleForm(form, on) {
    setForms((current) => (on ? [...current, form] : current.filter((item) => item !== form)))
  }

  return (
    <main className="store-page" id="products-main">
      <section className="store-hero">
        <div className="wrap store-hero-grid">
          <div>
            <p className="store-kicker">Shop our</p>
            <h1>
              WOW
              <br />
              Bestsellers
            </h1>
            <p>
              Hair, skin, body and wellness.
              <br />
              Four WOW brands, one cart.
            </p>
          </div>
          <img className="store-brand" src="/images/logo.png" alt="" width="804" height="199" />
        </div>
      </section>

      <section className="store-board">
        <div className="wrap store-grid">
          <aside className="store-side">
            <div className="store-box">
              <h2>
                <Icon name="grid" />
                Categories
              </h2>
              <div className="store-cats">
                {storeCats.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={cat === item.id ? 'active' : undefined}
                    aria-pressed={cat === item.id}
                    onClick={() => setCat(item.id)}
                  >
                    <Icon name={item.icon} />
                    <span>{item.label}</span>
                    <i>{products.filter((product) => inCat(product, item.id)).length}</i>
                  </button>
                ))}
                <button
                  type="button"
                  className={cat === 'wish' ? 'active' : undefined}
                  aria-pressed={cat === 'wish'}
                  onClick={() => setCat('wish')}
                >
                  <Icon name="heart" />
                  <span>Wishlist</span>
                  <i>{wish.length}</i>
                </button>
              </div>
            </div>

            <div className={`store-box store-filter-box${filtersOpen ? ' open' : ''}`}>
              <h2>
                <button type="button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((open) => !open)}>
                  <Icon name="sliders" />
                  Filters
                  <span className="store-chevron" aria-hidden="true">
                    ▾
                  </span>
                </button>
              </h2>
              <div className="store-filters">
                <label className="store-range">
                  <span className="store-filter-head">
                    Price range
                    <b>
                      {inr(0)} – {inr(maxPrice)}
                      {maxPrice === PRICE_CAP ? '+' : ''}
                    </b>
                  </span>
                  <input
                    type="range"
                    min="0"
                    max={PRICE_CAP}
                    step="50"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(Number(event.target.value))}
                  />
                  <span className="store-range-ends">
                    <span>{inr(0)}</span>
                    <span>{inr(PRICE_CAP)}+</span>
                  </span>
                </label>
                <div className="store-form">
                  <span className="store-filter-head">Product form</span>
                  {storeForms.map((form) => (
                    <label key={form}>
                      <input
                        type="checkbox"
                        checked={forms.includes(form)}
                        onChange={(event) => toggleForm(form, event.target.checked)}
                      />
                      {form}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="store-main">
            <div className="store-bar">
              <p>
                Showing <b>{visible.length}</b> of {plural(products.length, 'product')} · {catLabel}
              </p>
              <label>
                Sort by:
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="popular">Popular</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                  <option value="rated">Top rated</option>
                </select>
              </label>
            </div>

            {visible.length ? (
              <div className="store-results">
                <div className="store-products">
                  {visible.map((product) => {
                    const rating = ratingFor(product)
                    const wished = wish.includes(product.id)
                    return (
                      <article className="store-card" key={product.id}>
                        <div className="store-img">
                          <a
                            className="store-img-btn"
                            href={`/product/${product.id}`}
                            aria-label={`View ${product.name}`}
                            onClick={(event) => onOpen(product.id, event)}
                          >
                            <img src={product.image} alt={product.alt} />
                          </a>
                          {product.tag ? <span className="store-tag">{product.tag}</span> : null}
                          <button
                            type="button"
                            className={`store-wish${wished ? ' on' : ''}`}
                            aria-pressed={wished}
                            aria-label={`${wished ? 'Remove' : 'Add'} ${product.name} ${wished ? 'from' : 'to'} wishlist`}
                            onClick={() =>
                              setWish((current) =>
                                wished ? current.filter((id) => id !== product.id) : [...current, product.id],
                              )
                            }
                          >
                            <Icon name="heart" />
                          </button>
                        </div>
                        <h3>
                          <a href={`/product/${product.id}`} onClick={(event) => onOpen(product.id, event)}>
                            {product.name}
                          </a>
                        </h3>
                        <p className="store-sub">{product.brand} · {product.size}</p>
                        {rating ? (
                          <p className="store-stars" aria-label={`${rating.score} out of 5 from ${rating.count} ratings`}>
                            <span aria-hidden="true">★★★★★</span> {rating.score} ({rating.count.toLocaleString('en-IN')})
                          </p>
                        ) : (
                          <p className="store-stars">New</p>
                        )}
                        <div className="store-price">
                          <b>{inr(product.price)}</b>
                          {product.mrp > product.price ? (
                            <span>
                              <s>{inr(product.mrp)}</s>
                              <em>Save {inr(product.mrp - product.price)}</em>
                            </span>
                          ) : null}
                        </div>
                        <button className="store-add" type="button" onClick={() => onAdd(product.id, 1)}>
                          Add to Cart
                          <Icon name="bag" />
                        </button>
                      </article>
                    )
                  })}
                </div>
              </div>
            ) : (
              <div className="store-empty">
                <h3>{cat === 'wish' && !wish.length ? 'Your wishlist is empty.' : 'No products match these filters.'}</h3>
                <p>
                  {cat === 'wish' && !wish.length
                    ? 'Tap the heart on any product to save it here.'
                    : 'Try another category, a higher price, or a different product form.'}
                </p>
                <button className="btn btn-wine" type="button" onClick={resetFilters}>
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

function TwoTone({ parts, as: Tag = 'h2' }) {
  return (
    <Tag className="pd-title-2">
      {parts[0]} <em>{parts[1]}</em>
    </Tag>
  )
}

function AssureRow({ items }) {
  return (
    <ul className="pd-assure">
      {items.map(([icon, label]) => (
        <li key={label}>
          <Icon name={icon} />
          {label}
        </li>
      ))}
    </ul>
  )
}

function ProductPage({ product, onAdd, onBuy, onShop, onHome, onContact, onReviews }) {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [qty, setQty] = useState(1)
  const [open, setOpen] = useState(0)
  const [media, setMedia] = useState(null)
  const [showBar, setShowBar] = useState(false)
  const buyRef = useRef(null)
  const reelRef = useRef(null)
  const [live, setLive] = useState(null)
  const gallery = product?.gallery || (product ? [{ src: product.image, alt: product.alt }] : [])

  useEffect(() => {
    if (paused || gallery.length < 2) return
    const timer = setInterval(() => setSlide((index) => (index + 1) % gallery.length), 4500)
    return () => clearInterval(timer)
  }, [paused, gallery.length])

  useEffect(() => {
    const box = buyRef.current
    if (!box) return
    const watcher = new IntersectionObserver(([entry]) =>
      setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    )
    watcher.observe(box)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    reelRef.current?.querySelectorAll('[data-key]').forEach((card) => {
      const video = card.querySelector('video')
      if (!video) return
      if (card.dataset.key === live) video.play().catch(() => {})
      else video.pause()
    })
  }, [live])

  useEffect(() => {
    const row = reelRef.current
    if (!row || window.matchMedia('(hover: hover)').matches) return
    const cards = [...row.querySelectorAll('[data-key]')]
    const seen = new Set()
    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting ? seen.add(entry.target.dataset.key) : seen.delete(entry.target.dataset.key),
        )
        setLive(cards.find((card) => seen.has(card.dataset.key))?.dataset.key ?? null)
      },
      { threshold: 0.85 },
    )
    cards.forEach((card) => watcher.observe(card))
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('pd-bar-on', showBar)
    return () => document.body.classList.remove('pd-bar-on')
  }, [showBar])

  if (!product) {
    return (
      <main className="pd-page" id="product-main">
        <div className="wrap pd-missing">
          <h1>This product isn’t here.</h1>
          <p>It may have moved. Every product is on the shop page.</p>
          <a className="btn btn-wine" href="/products" onClick={onShop}>
            Shop products
          </a>
        </div>
      </main>
    )
  }

  const story = storyFor(product)
  const rating = ratingFor(product)
  const notes = reviews.filter((review) => review.product === product.id)
  const rows = [5, 4, 3, 2, 1].map((stars) => {
    const count = notes.filter((review) => review.stars === stars).length
    return { stars, count, pct: notes.length ? Math.round((count / notes.length) * 100) : 0 }
  })
  const category = productCategories.find((item) => item.id === product.categories[0])
  const save = product.mrp - product.price
  const offers = [
    `${product.brand} · ${inr(product.price)}`,
    ...(save > 0 ? [`MRP ${inr(product.mrp)} · Save ${inr(save)}`] : []),
    ...(story?.offers || []),
  ]
  const go = (step) => setSlide((index) => (index + step + gallery.length) % gallery.length)
  const current = gallery[slide]
  const reviewClips = videoReviews.filter((clip) => clip.product === product.id)
  const clips = [
    ...reviewClips,
    ...films.filter((film) => film.product === product.id),
    ...films.filter((film) => film.product !== product.id),
  ]

  return (
    <main className="pd-page" id="product-main">
      <div className="pd-offer" aria-hidden="true">
        <div className="pd-offer-track">
          {[0, 1].map((copy) => (
            <div key={copy}>
              {offers.map((offer) => (
                <span key={`${copy}-${offer}`}>{offer}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap">
        <nav className="pd-crumbs" aria-label="Breadcrumb">
          <a href="/" onClick={onHome}>
            Home
          </a>
          <span aria-hidden="true">›</span>
          <a href="/products" onClick={onShop}>
            Shop
          </a>
          {category ? (
            <>
              <span aria-hidden="true">›</span>
              <a href="/products" onClick={onShop}>
                {category.label}
              </a>
            </>
          ) : null}
          <span aria-hidden="true">›</span>
          <b>{product.name}</b>
        </nav>

        <section className="pd-main">
          <div className="pd-top">
            <div
              className="pd-gallery"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <div className="pd-stage">
                <img key={current.src} src={current.src} alt={current.alt} />
                {gallery.length > 1 ? (
                  <>
                    <button className="pd-arrow prev" type="button" aria-label="Previous image" onClick={() => go(-1)}>
                      ‹
                    </button>
                    <button className="pd-arrow next" type="button" aria-label="Next image" onClick={() => go(1)}>
                      ›
                    </button>
                  </>
                ) : null}
              </div>
              {gallery.length > 1 ? (
                <>
                  <div className="pd-thumbs">
                    {gallery.map((item, index) => (
                      <button
                        key={item.src}
                        type="button"
                        className={slide === index ? 'active' : undefined}
                        aria-label={`View gallery image ${index + 1}`}
                        aria-pressed={slide === index}
                        onClick={() => setSlide(index)}
                      >
                        <img src={item.src} alt="" />
                      </button>
                    ))}
                  </div>
                  <div className="pd-dots">
                    {gallery.map((item, index) => (
                      <button
                        key={item.src}
                        type="button"
                        className={slide === index ? 'active' : undefined}
                        aria-label={`Go to slide ${index + 1}`}
                        onClick={() => setSlide(index)}
                      />
                    ))}
                  </div>
                </>
              ) : null}
            </div>

            <div className="pd-info">
              {product.tag ? <span className="pd-badge">{product.tag}</span> : null}
              <h1>{product.name}</h1>
              <p className="pd-sub">{product.title || `${product.line} · ${product.size}`}</p>
              {(product.taglines || []).map((line, index, all) => (
                <p className={`pd-tagline${index === all.length - 1 ? ' accent' : ''}`} key={line}>
                  {line}
                </p>
              ))}
              {rating ? (
                <a className="pd-rating" href="#pd-reviews">
                  <span aria-hidden="true">★★★★★</span>
                  <b>{rating.score}</b>
                  <em>({rating.count.toLocaleString('en-IN')} ratings)</em>
                </a>
              ) : null}
              <div className="pd-price">
                <b>{inr(product.price)}</b>
                {save > 0 ? (
                  <>
                    <s>{inr(product.mrp)}</s>
                    <em>Save {inr(save)}</em>
                  </>
                ) : null}
              </div>
              <p className="pd-tax">MRP incl. of all taxes · Free delivery · Cash on delivery</p>
              {product.highlights ? (
                <ul className="pd-highlights">
                  {product.highlights.map((item) => (
                    <li key={item}>
                      <Icon name="check" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="pd-size">
                <p>Size</p>
                <span className="pd-size-chip">
                  {product.size}
                  <small>{inr(product.price)}</small>
                </span>
              </div>
              <div className="pd-buy" ref={buyRef}>
                <QtyStepper value={qty} onChange={(next) => setQty(Math.max(1, next))} />
                <button className="pd-cart" type="button" onClick={() => onAdd(product.id, qty)}>
                  <Icon name="bag" />
                  Add to Cart
                </button>
                <button className="pd-now" type="button" onClick={() => onBuy(product.id, qty)}>
                  Buy Now
                </button>
              </div>
              <p className="pd-note">In stock · ships in 24 hours. Nothing is charged on this site: the order desk confirms every order by phone.</p>
            </div>
          </div>
          {story?.assurances ? <AssureRow items={story.assurances} /> : null}
        </section>

        {story?.perks ? (
          <ul className="pd-perks">
            {story.perks.map(([icon, label]) => (
              <li key={label}>
                <span>
                  <Icon name={icon} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        ) : null}

        <section className="pd-reel" aria-label="Video reviews and ads">
          <h4>{clips.length > reviewClips.length || !clips.length ? 'Video Reviews & Ads' : 'Video Reviews'}</h4>
          <div className="pd-reel-row" ref={reelRef}>
            {clips.map((clip, index) => (
              <button
                key={clip.src}
                type="button"
                data-key={`v${index}`}
                className={`pd-clip${live === `v${index}` ? ' playing' : ''}`}
                onClick={() => setMedia({ kind: 'video', index })}
                onMouseEnter={() => setLive(`v${index}`)}
                onMouseLeave={() => setLive(null)}
                onFocus={() => setLive(`v${index}`)}
                onBlur={() => setLive(null)}
              >
                <video src={clip.src} poster={clip.poster} muted loop playsInline preload="none" />
                <span className="pd-reel-play" aria-hidden="true">
                  <Icon name="play" />
                </span>
                <span className="pd-reel-live" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <b>
                  {clip.label || 'Customer Review'}
                  {clip.name ? <small>{clip.name}</small> : null}
                </b>
              </button>
            ))}
            {shots.map((shot, index) => (
              <button
                key={shot.src}
                type="button"
                data-key={`a${index}`}
                className={`pd-ad${live === `a${index}` ? ' playing' : ''}`}
                onClick={() => setMedia({ kind: 'ad', index })}
                onMouseEnter={() => setLive(`a${index}`)}
                onMouseLeave={() => setLive(null)}
                onFocus={() => setLive(`a${index}`)}
                onBlur={() => setLive(null)}
              >
                <img src={shot.src} alt="" />
                <span className="pd-ad-tag">Look</span>
                <span className="pd-reel-play" aria-hidden="true">
                  <Icon name="play" />
                </span>
                <span className="pd-reel-live" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <b>
                  {shot.title}
                  <span className="pd-reel-caption">{shot.caption}</span>
                  <small>Glamorius</small>
                </b>
                <span className="pd-reel-bar" aria-hidden="true">
                  <i />
                </span>
              </button>
            ))}
            {!reviewClips.length ? (
              <a className="pd-clip-ask" href="/contact" onClick={onContact}>
                <span aria-hidden="true">
                  <Icon name="video" />
                </span>
                <b>Your video review</b>
                <small>Tried {product.name}? Send us a short clip and it can appear here.</small>
                <em>Share yours →</em>
              </a>
            ) : null}
          </div>
        </section>

        {story?.faqs ? (
          <Reveal className="pd-block pd-faq">
            <span className="pd-pill">FAQ</span>
            <TwoTone parts={['❓ Frequently Asked', 'Questions']} />
            <div className="pd-faq-grid">
              {story.faqs.map((item, index) => {
                const isOpen = open === index
                return (
                  <div className={`pd-faq-item${isOpen ? ' open' : ''}`} key={item.q}>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : index)}>
                      <span>
                        👉 {index + 1}. {item.q}
                      </span>
                      <i aria-hidden="true">⌄</i>
                    </button>
                    {isOpen ? <p>{item.a}</p> : null}
                  </div>
                )
              })}
            </div>
          </Reveal>
        ) : null}

        {story?.why ? (
          <Reveal className="pd-block pd-card">
            <span className="pd-pill">Key benefits</span>
            <TwoTone parts={story.why.title} />
            <p className="pd-line">{story.why.line}</p>
            <div className="pd-why">
              <div>
                {story.why.points.slice(0, 2).map((point) => (
                  <article key={point.id}>
                    <span>
                      <Icon name={point.icon} />
                    </span>
                    <div>
                      <h4>{point.title}</h4>
                      <p>{point.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
              <figure>
                <img src={product.image} alt={product.alt} />
              </figure>
              <div>
                {story.why.points.slice(2).map((point) => (
                  <article key={point.id}>
                    <span>
                      <Icon name={point.icon} />
                    </span>
                    <div>
                      <h4>{point.title}</h4>
                      <p>{point.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            {story.assurances ? <AssureRow items={story.assurances} /> : null}
          </Reveal>
        ) : null}

        {story?.ingredients ? (
          <Reveal className="pd-block pd-card">
            <span className="pd-pill">The power of nature</span>
            <TwoTone parts={story.ingredients.title} />
            <p className="pd-line">{story.ingredients.line}</p>
            <div className="pd-ingredients">
              {story.ingredients.items.map((item) => (
                <article key={item.name}>
                  <span style={{ '--leaf': item.color }}>{item.name.charAt(0)}</span>
                  <h4>{item.name}</h4>
                  <em>{item.role}</em>
                  <p>{item.note}</p>
                </article>
              ))}
            </div>
            {story.assurances ? <AssureRow items={story.assurances} /> : null}
          </Reveal>
        ) : null}

        {story?.about ? (
          <Reveal className="pd-block pd-card pd-about">
            <span className="pd-pill">🌿 {story.about.pill}</span>
            <TwoTone parts={story.about.title} />
            <p className="pd-line strong">{story.about.line}</p>
            {story.about.blocks.map(([title, text]) => (
              <div className="pd-about-block" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
            <div className="pd-about-block">
              <h3>{story.about.specialTitle}</h3>
              <ul className="pd-ticks">
                {story.about.special.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="pd-closer">{story.about.closer}</p>
            </div>
          </Reveal>
        ) : null}

        {story?.cards ? (
          <div className="pd-cards">
            {story.cards.map((card, index) => (
              <Reveal className="pd-mini" key={card.title} delay={index * 90}>
                <h3>{card.title}</h3>
                {card.intro ? <p>{card.intro}</p> : null}
                <ul className={card.plain ? 'plain' : 'pd-ticks'}>
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {card.note ? <p className="pd-closer">{card.note}</p> : null}
              </Reveal>
            ))}
          </div>
        ) : null}

        {story?.process ? (
          <Reveal className="pd-block pd-card">
            <span className="pd-pill">{story.process.pill}</span>
            <TwoTone parts={story.process.title} />
            <p className="pd-line">{story.process.line}</p>
            <ol className="pd-steps">
              {story.process.steps.map((step, index) => (
                <li key={step.title}>
                  <b>{index + 1}</b>
                  <span>
                    <Icon name={['strand', 'spark', 'leaf', 'shield'][index % 4]} />
                  </span>
                  <h4>{step.title}</h4>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>
            {story.assurances ? <AssureRow items={story.assurances} /> : null}
          </Reveal>
        ) : null}

        {story?.trust ? (
          <Reveal className="pd-block pd-card">
            <span className="pd-pill">Trust that matters</span>
            <TwoTone parts={story.trust.title} />
            <p className="pd-line">{story.trust.line}</p>
            <div className="pd-trust">
              {story.trust.items.map(([title, text]) => (
                <article key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        ) : null}

        {notes.length ? (
          <section className="pd-block pd-card pd-reviews" id="pd-reviews">
            <span className="pd-pill">Reviews</span>
            <TwoTone parts={['Loved by', 'Real People.']} />
            <p className="pd-line">Notes from people who tried {product.name}. Experiences vary, this is not a clinical study.</p>
            <div className="pd-score">
              <p>
                <span aria-hidden="true">★★★★★</span>
                <b>{plural(notes.length, 'review')}</b>
                <em>{(notes.reduce((sum, review) => sum + review.stars, 0) / notes.length).toFixed(1)} out of 5</em>
              </p>
              <ul>
                {rows.map((row) => (
                  <li key={row.stars}>
                    <span>{row.stars}</span>
                    <i aria-hidden="true">★</i>
                    <span className="pd-bar">
                      <span style={{ width: `${row.pct}%` }} />
                    </span>
                    <span>{row.count}</span>
                    <em>({row.pct}%)</em>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pd-review-grid">
              {notes.slice(0, 6).map((review) => (
                <article key={review.name}>
                  <p className="pd-review-stars" aria-label={`${review.stars} out of 5 stars`}>
                    {'★'.repeat(review.stars)}
                    <span>{'★'.repeat(5 - review.stars)}</span>
                  </p>
                  <blockquote>“{review.text}”</blockquote>
                  <footer>
                    <b>{review.name}</b>
                    <span>{review.place}</span>
                  </footer>
                </article>
              ))}
            </div>
            {notes.length > 6 ? (
              <a className="pd-more" href="/reviews" onClick={onReviews}>
                Read all {notes.length} notes →
              </a>
            ) : null}
          </section>
        ) : null}

        <div className="pd-closing">
          <div>
            <b>{story?.closing?.[0] || 'Your Care. Your WOW.'}</b>
            <span>{story?.closing?.[1] || `Thank you for choosing ${product.name}.`}</span>
          </div>
          <a className="pd-now" href="/products" onClick={onShop}>
            Shop all products →
          </a>
        </div>
      </div>

      <div className={`pd-sticky${showBar ? ' show' : ''}`} inert={!showBar}>
        <div className="wrap pd-sticky-inner">
          <img src={product.image} alt="" />
          <div className="pd-sticky-name">
            <b>{product.name}</b>
            <small>({product.size})</small>
          </div>
          <strong className="pd-sticky-price">
            {inr(product.price)}
            {save > 0 ? <s>{inr(product.mrp)}</s> : null}
          </strong>
          <QtyStepper value={qty} onChange={(next) => setQty(Math.max(1, next))} />
          <button className="pd-cart" type="button" onClick={() => onAdd(product.id, qty)}>
            Add to Cart
          </button>
          <button className="pd-now" type="button" onClick={() => onBuy(product.id, qty)}>
            Buy Now
          </button>
        </div>
      </div>

      {media ? (
        <MediaPlayer
          items={media.kind === 'video' ? clips : shots}
          kind={media.kind}
          index={media.index}
          setMedia={setMedia}
          onBuy={() => {
            setMedia(null)
            onBuy(product.id, qty)
          }}
        />
      ) : null}
    </main>
  )
}

const AD_SECONDS = 6

function MediaPlayer({ items, kind, index, setMedia, onBuy }) {
  const [hold, setHold] = useState(false)
  const item = items[index]
  const setIndex = (next) => setMedia(next === null ? null : { kind, index: next })
  const step = (by) => setIndex((index + by + items.length) % items.length)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setMedia(null)
      if (event.key === 'ArrowRight') setMedia({ kind, index: (index + 1) % items.length })
      if (event.key === 'ArrowLeft') setMedia({ kind, index: (index - 1 + items.length) % items.length })
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, items.length, kind, setMedia])

  return (
    <div className="mp" role="dialog" aria-modal="true" aria-label={kind === 'ad' ? item.title : item.label || 'Video review'}>
      <button className="mp-bg" type="button" aria-label="Close player" onClick={() => setIndex(null)} />
      <button className="icon-btn mp-close" type="button" onClick={() => setIndex(null)} aria-label="Close">
        ×
      </button>
      {items.length > 1 ? (
        <button className="arrow prev" type="button" aria-label="Previous" onClick={() => step(-1)}>
          ‹
        </button>
      ) : null}
      <figure
        className={`mp-stage ${kind}`}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onTouchStart={() => setHold(true)}
        onTouchEnd={() => setHold(false)}
      >
        {kind === 'ad' ? (
          <>
            <div className="mp-bars" aria-hidden="true">
              {items.map((shot, at) => (
                <span key={shot.src} className={at < index ? 'done' : undefined}>
                  {at === index ? (
                    <i
                      style={{ animationDuration: `${AD_SECONDS}s`, animationPlayState: hold ? 'paused' : 'running' }}
                      onAnimationEnd={() => setIndex(index + 1 < items.length ? index + 1 : null)}
                    />
                  ) : null}
                </span>
              ))}
            </div>
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              style={{ animationDuration: `${AD_SECONDS}s`, animationPlayState: hold ? 'paused' : 'running' }}
            />
            <span className="pd-ad-tag">Look</span>
            <button className="mp-tap prev" type="button" aria-label="Previous ad" onClick={() => step(-1)} />
            <button className="mp-tap next" type="button" aria-label="Next ad" onClick={() => step(1)} />
            <figcaption key={`${item.src}-cap`}>
              <small>Glamorius · Four WOW brands</small>
              <strong>{item.title}</strong>
              <span>{item.caption}</span>
              <button className="pd-now" type="button" onClick={onBuy}>
                Shop now
              </button>
            </figcaption>
          </>
        ) : (
          <>
            <video key={item.src} src={item.src} poster={item.poster} controls autoPlay playsInline />
            <figcaption className="mp-video-cap">
              <strong>{item.label || 'Customer Review'}</strong>
              {item.name ? <span>{item.name}</span> : null}
            </figcaption>
          </>
        )}
      </figure>
      {items.length > 1 ? (
        <button className="arrow next" type="button" aria-label="Next" onClick={() => step(1)}>
          ›
        </button>
      ) : null}
    </div>
  )
}

function ReviewsPage() {
  const [only, setOnly] = useState(0)
  const rail = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const total = reviews.length
  const average = (reviews.reduce((sum, review) => sum + review.stars, 0) / total).toFixed(1)
  const rows = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((review) => review.stars === stars).length
    return { stars, count, pct: Math.round((count / total) * 100) }
  })
  const shown = only ? reviews.filter((review) => review.stars === only) : reviews

  function readEdges() {
    const el = rail.current
    if (!el) return
    setAtStart(el.scrollLeft <= 2)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2)
  }

  useEffect(() => {
    const el = rail.current
    if (!el) return
    el.scrollLeft = 0
    readEdges()
  }, [only])

  function nudge(direction) {
    const el = rail.current
    const card = el?.querySelector('.review')
    if (!el || !card) return
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' })
  }

  return (
    <main className="reviews-page" id="reviews-main">
      <section className="reviews-hero">
        <div className="wrap reviews-hero-copy">
          <p className="reviews-pill">Reviews</p>
          <h1>Real routines, real people.</h1>
          <p>
            Notes from people who use WOW Skin Science, WOW Life Science, Nature
            Derma and Body Cupid. Experiences vary, this is not a clinical study.
          </p>
          <p className="reviews-score" aria-label={`${average} out of 5 from ${total} reviews`}>
            <span>★★★★</span>★ {average} from {total} reviews
          </p>
        </div>
      </section>
      <section className="reviews-board">
        <div className="wrap">
          <article className="score-card">
            <h2>
              <span aria-hidden="true">★★★★★</span> {total} reviews
            </h2>
            <ul>
              {rows.map((row) => (
                <li key={row.stars}>
                  <span>{row.stars} ★</span>
                  <i>
                    <b style={{ width: `${row.pct}%` }} />
                  </i>
                  <span>{row.count}</span>
                  <span>({row.pct}%)</span>
                </li>
              ))}
            </ul>
          </article>
          <div className="review-filters">
            {[
              [0, 'All'],
              [5, '5 stars'],
              [4, '4 stars'],
            ].map(([value, label]) => (
              <button
                key={label}
                type="button"
                className={only === value ? 'active' : undefined}
                aria-pressed={only === value}
                onClick={() => setOnly(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="review-head">
            <div>
              <h2>Notes in their words.</h2>
              <p>Move through the routines.</p>
            </div>
          </div>
          <div className="review-rail">
            <button
              className="rail-btn"
              type="button"
              aria-label="Previous notes"
              onClick={() => nudge(-1)}
              disabled={atStart}
            >
              ‹
            </button>
            <div className="review-window" ref={rail} onScroll={readEdges}>
              <div className="review-track">
                {shown.map((review) => (
                  <article className="review" key={review.name}>
                    <div className="stars" aria-label={`${review.stars} out of 5 stars`}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={i < review.stars ? 'on' : ''}>
                          ★
                        </span>
                      ))}
                    </div>
                    <p>“{review.text}”</p>
                    <strong>{review.name}</strong>
                    <span>{review.place} · {productById(review.product)?.name}</span>
                  </article>
                ))}
              </div>
            </div>
            <button
              className="rail-btn"
              type="button"
              aria-label="Next notes"
              onClick={() => nudge(1)}
              disabled={atEnd}
            >
              ›
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

function FaqPage({ onContact, onAbout, onShop }) {
  const [open, setOpen] = useState(0)

  return (
    <main className="faq-page" id="faq-main">
      <section className="faq-hero">
        <div className="about-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="2.1" fill="currentColor" />
            <circle cx="12" cy="6" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="12" cy="18" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="6" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="18" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
        <div className="wrap faq-hero-copy">
          <p className="reviews-pill">FAQ</p>
          <h1>
            Your questions.
            <em>Clearly answered.</em>
          </h1>
          <p>
            Plain answers about the four WOW brands, offers, delivery, and how an
            order works.
          </p>
        </div>
      </section>
      <section className="faq-board">
        <div className="wrap faq-layout">
          <div>
            <h2>Frequently asked questions</h2>
            <div className="qa-list">
              {faqs.map((item, index) => {
                const isOpen = open === index
                return (
                  <article className={`qa${isOpen ? ' open' : ''}`} key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? -1 : index)}
                    >
                      <span>
                        {index + 1}. {item.q}
                      </span>
                      <i aria-hidden="true">{isOpen ? '–' : '+'}</i>
                    </button>
                    {isOpen ? <p>{item.a}</p> : null}
                  </article>
                )
              })}
            </div>
          </div>
          <aside className="faq-side">
            <article>
              <h3>Still have a question?</h3>
              <p>Leave a note and the support desk replies within 24–48 hours.</p>
              <button className="btn btn-wine" type="button" onClick={onContact}>
                Contact
              </button>
            </article>
            <article>
              <h3>Why Glamorius?</h3>
              <p>
                Four WOW brands in one cart: hair, skin, body and wellness, with
                natural actives and derm-led formulas.
              </p>
              <button className="btn btn-line faq-ghost" type="button" onClick={onAbout}>
                About us
              </button>
            </article>
            <article>
              <h3>Our promise</h3>
              <ul>
                <li>
                  <strong>100% authentic</strong>
                  Straight from the brand.
                </li>
                <li>
                  <strong>Free shipping</strong>
                  On every order.
                </li>
                <li>
                  <strong>Honest checkout</strong>
                  Nothing is charged until the desk calls.
                </li>
              </ul>
            </article>
          </aside>
        </div>
        <div className="wrap">
          <div className="faq-banner">
            <div>
              <h3>Your routine starts here.</h3>
              <p>Buy 1 Get 1 FREE on eligible products. Free shipping on every order.</p>
            </div>
            <button className="btn btn-gold" type="button" onClick={onShop}>
              Shop bestsellers
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

const contactTopics = [
  'Hair care',
  'Skin care',
  'Body care',
  'Wellness',
  'My order',
  'Something else',
]

function rich(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part))
}

function PolicyBlock({ block }) {
  if (block.h3) return <h3 className="policy-sub">{block.h3}</h3>
  if (block.table) {
    return (
      <div className="policy-table">
        <table>
          <thead>
            <tr>
              {block.table.head.map((cell) => (
                <th key={cell}>{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  if (block.ul || block.ol) {
    const List = block.ol ? 'ol' : 'ul'
    return (
      <List>
        {(block.ul || block.ol).map((item) => (
          <li key={item}>{rich(item)}</li>
        ))}
      </List>
    )
  }
  if (block.term || block.step) {
    const [title, text, list] = block.term || block.step
    return (
      <div className={block.step ? 'policy-step' : 'policy-term'}>
        <h4>{title}</h4>
        {text ? <p>{rich(text)}</p> : null}
        {list ? <PolicyBlock block={{ ul: list }} /> : null}
      </div>
    )
  }
  if (block.note) {
    return (
      <div className="policy-note">
        <Icon name="alert" />
        <div>
          <h3>{block.note[0]}</h3>
          <p>{rich(block.note[1])}</p>
        </div>
      </div>
    )
  }
  return <p>{rich(block.p)}</p>
}

function PolicyPage({ policy, onVisit }) {
  const [heading, text] = policy.contact
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <main className="policy-page" id="policy-main">
      <div className="wrap policy-wrap">
        <header className="policy-hero">
          <span className="policy-icon">
            <Icon name={policy.icon} />
          </span>
          <h1>{policy.title}</h1>
          <p>Last updated: {policy.updated}</p>
          <i aria-hidden="true" />
        </header>

        <article className="policy-card">
          {policy.lead ? (
            <div className="policy-lead">
              {[].concat(policy.lead).map((line) => (
                <p key={line}>{rich(line)}</p>
              ))}
            </div>
          ) : null}
          {policy.contents ? (
            <nav className="policy-toc" aria-label="On this page">
              <h2>On this page</h2>
              <ol>
                {policy.sections.map((section, index) => (
                  <li key={section.title}>
                    <button type="button" onClick={() => jump(`policy-s${index}`)}>
                      {section.title}
                    </button>
                  </li>
                ))}
                {policy.contactInContents ? (
                  <li>
                    <button type="button" onClick={() => jump('policy-contact')}>
                      {heading}
                    </button>
                  </li>
                ) : null}
                {policy.closing?.inContents ? (
                  <li>
                    <button type="button" onClick={() => jump('policy-closing')}>
                      {policy.closing.title}
                    </button>
                  </li>
                ) : null}
              </ol>
            </nav>
          ) : null}
          {policy.sections.map((section, index) => (
            <section
              key={section.title}
              id={`policy-s${index}`}
              className={section.tone === 'note' ? 'policy-callout' : undefined}
            >
              <h2>{section.title}</h2>
              {section.intro ? <p>{section.intro}</p> : null}
              {(section.body || []).map((block, at) => (
                <PolicyBlock block={block} key={at} />
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.text ? <p>{section.text}</p> : null}
              {section.note ? (
                <div className="policy-note">
                  <Icon name="alert" />
                  <div>
                    <h3>{section.note[0]}</h3>
                    <p>{section.note[1]}</p>
                  </div>
                </div>
              ) : null}
            </section>
          ))}

          <div className="policy-contact" id="policy-contact">
            <h3>{heading}</h3>
            {text ? <p>{text}</p> : null}
            {policy.contactLabels ? <small>Company Name</small> : null}
            <b>{company.name}</b>
            {policy.hideAddress ? null : (
              <p className="policy-contact-row">
                <Icon name="pin" />
                <span>
                  {policy.contactLabels ? <small>{policy.addressLabel || 'Registered/Business Address'}</small> : null}
                  {company.address.join(', ')}
                </span>
              </p>
            )}
            {company.phones.map((phone) => (
              <a className="policy-contact-row" href={phone.href} key={phone.href}>
                <Icon name="phone" />
                <span>
                  {policy.contactLabels ? <small>Customer Support Phone</small> : null}
                  +91 {phone.number}
                </span>
              </a>
            ))}
            <a className="policy-contact-row" href={company.emailHref}>
              <Icon name="mail" />
              <span>
                {policy.contactLabels ? <small>Customer Support Email</small> : null}
                {company.email}
              </span>
            </a>
            {policy.contactRef ? (
              <p className="policy-contact-row">
                <Icon name="check" />
                <span>
                  <small>Order Reference</small>
                  {rich(policy.contactRef)}
                </span>
              </p>
            ) : null}
            {policy.contactHelps ? (
              <div className="policy-helps">
                <h4>Customer Support Assistance Includes</h4>
                <ul>
                  {policy.contactHelps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {policy.closing ? (
            <div className="policy-closing" id="policy-closing">
              <span aria-hidden="true">
                <Icon name="heart" />
              </span>
              <h2>{policy.closing.title}</h2>
              {policy.closing.body.map((block, at) => (
                <PolicyBlock block={block} key={at} />
              ))}
            </div>
          ) : null}
        </article>

        <nav className="policy-more" aria-label="Other policies">
          {policies
            .filter((item) => item.id !== policy.id)
            .map((item) => (
              <a key={item.id} href={`/${item.id}`} onClick={(event) => onVisit(item.id, event)}>
                <Icon name={item.icon} />
                {item.label}
              </a>
            ))}
        </nav>
      </div>
    </main>
  )
}

function ContactPage() {
  const [note, setNote] = useState({
    name: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)

  function setField(key, value) {
    setNote((current) => ({ ...current, [key]: value }))
  }

  function submitNote(event) {
    event.preventDefault()
    const next = {}
    if (note.name.trim().length < 2) next.name = 'Add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(note.email.trim())) next.email = 'Add a real email.'
    if (!/^\d{10}$/.test(note.phone.trim())) next.phone = 'Enter a 10-digit mobile number.'
    if (!note.topic) next.topic = 'Choose what this note is about.'
    if (note.message.trim().length < 8) next.message = 'Add a short note for the desk.'
    setErrors(next)
    if (Object.keys(next).length) return
    const done = {
      name: note.name.trim(),
      email: note.email.trim(),
      phone: note.phone.trim(),
      topic: note.topic,
      message: note.message.trim(),
      delivery: FORM_ENDPOINT ? 'sending' : 'whatsapp',
    }
    if (!FORM_ENDPOINT) openWhatsApp(noteMessage(done))
    else {
      postToDesk('contact', done).then((ok) =>
        setSent((current) => (current === null ? null : { ...current, delivery: ok ? 'sent' : 'failed' })),
      )
    }
    setSent(done)
  }

  const ways = [
    {
      icon: 'phone',
      label: 'Call us',
      links: company.phones.map((phone) => ({ title: phone.number, href: phone.href })),
      text: `WhatsApp ${company.whatsappDisplay}`,
    },
    {
      icon: 'mail',
      label: 'Email us',
      links: [{ title: company.email, href: company.emailHref }],
      text: company.name,
    },
    {
      icon: 'pin',
      label: 'Visit us',
      links: [{ title: company.name, href: company.mapHref }],
      external: true,
      text: [...company.address, company.hours],
    },
  ]

  return (
    <main className="contact-page" id="contact-main">
      <section className="contact-hero">
        <div className="wrap contact-hero-copy">
          <h1>
            We’re here to
            <em>help you.</em>
          </h1>
          <p>Have a question about a product or an order? Leave it here.</p>
          <p className="contact-line">
            <Icon name="pin" />
            Replies within 24–48 hours.
          </p>
        </div>
      </section>
      <section className="contact-board">
        <div className="wrap contact-grid">
          <aside className="contact-card touch-card">
            <h2>Get in touch</h2>
            <ul>
              {ways.map((way) => (
                <li key={way.label}>
                  <span className="touch-ico">
                    <Icon name={way.icon} />
                  </span>
                  <div>
                    <strong>{way.label}</strong>
                    {way.links.map((link) => (
                      <b key={link.href}>
                        <a
                          href={link.href}
                          {...(way.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        >
                          {link.title}
                        </a>
                      </b>
                    ))}
                    <p>
                      {Array.isArray(way.text)
                        ? way.text.map((line) => (
                            <span key={line}>
                              {line}
                              <br />
                            </span>
                          ))
                        : way.text}
                    </p>
                  </div>
                  <a
                    className="touch-ghost"
                    href={way.links[0].href}
                    aria-label={way.label}
                    {...(way.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon name={way.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <div className="contact-card message-card">
            <h2>Send us a message</h2>
            {sent ? (
              <div className="note-done">
                <p>
                  {sent.delivery === 'sent'
                    ? `Thank you, ${sent.name}. Your note reached the Glamorius desk. We’ll reply on ${sent.phone} or ${sent.email}.`
                    : sent.delivery === 'sending'
                      ? `Sending your note, ${sent.name}…`
                      : `Thank you, ${sent.name}. Your message is ready in WhatsApp: press send there and it reaches the Glamorius desk. We’ll reply on ${sent.phone} or ${sent.email}.`}
                </p>
                <p>Topic: {sent.topic}.</p>
                {sent.delivery !== 'sent' && sent.delivery !== 'sending' ? (
                  <div className="send-again">
                    <a className="btn btn-gold" href={whatsappLink(noteMessage(sent))} target="_blank" rel="noopener noreferrer">
                      Send on WhatsApp
                    </a>
                    <a className="btn btn-line-dark" href={mailLink(`Website message: ${sent.topic}`, noteMessage(sent))}>
                      Send by email
                    </a>
                  </div>
                ) : null}
                <button
                  className="btn btn-wine"
                  type="button"
                  onClick={() => {
                    setSent(null)
                    setNote({ name: '', email: '', phone: '', topic: '', message: '' })
                  }}
                >
                  Write another
                </button>
              </div>
            ) : (
              <form onSubmit={submitNote} noValidate>
                <div className="note-row">
                  <label>
                    <input
                      type="text"
                      placeholder="Your name"
                      autoComplete="name"
                      aria-label="Your name"
                      value={note.name}
                      onChange={(event) => setField('name', event.target.value)}
                    />
                    {errors.name ? <small>{errors.name}</small> : null}
                  </label>
                  <label>
                    <input
                      type="email"
                      placeholder="Your email"
                      autoComplete="email"
                      aria-label="Your email"
                      value={note.email}
                      onChange={(event) => setField('email', event.target.value)}
                    />
                    {errors.email ? <small>{errors.email}</small> : null}
                  </label>
                </div>
                <label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="Phone number"
                    autoComplete="tel"
                    aria-label="Phone number"
                    value={note.phone}
                    onChange={(event) => setField('phone', event.target.value.replace(/\D/g, '').slice(0, 10))}
                  />
                  {errors.phone ? <small>{errors.phone}</small> : null}
                </label>
                <label>
                  <select
                    aria-label="Product query"
                    value={note.topic}
                    onChange={(event) => setField('topic', event.target.value)}
                  >
                    <option value="">Product query</option>
                    {contactTopics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                  {errors.topic ? <small>{errors.topic}</small> : null}
                </label>
                <label>
                  <textarea
                    placeholder="Your message"
                    aria-label="Your message"
                    rows={5}
                    value={note.message}
                    onChange={(event) => setField('message', event.target.value)}
                  />
                  {errors.message ? <small>{errors.message}</small> : null}
                </label>
                <button className="btn btn-wine" type="submit">
                  Send the note
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [view, setView] = useState(pageFromPath)
  const [productId, setProductId] = useState(productIdFromPath)
  const [active, setActive] = useState(() => activeFor(pageFromPath()))
  const [progress, setProgress] = useState(0)
  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [phase, setPhase] = useState('bag')
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', pincode: '' })
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)
  const [light, setLight] = useState(null)
  const [mail, setMail] = useState('')
  const [joined, setJoined] = useState(false)
  const [mailError, setMailError] = useState('')
  const pending = useRef(null)

  const count = cart.reduce((sum, item) => sum + item.qty, 0)

  useEffect(() => {
    sessionStorage.setItem('glamorius-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      if (view === 'home') {
        const ids = nav.map(([id]) => id).filter((id) => !['about', 'products', 'reviews', 'faq', 'contact', 'checkout'].includes(id))
        let current = 'top'
        for (const id of ids) {
          const el = document.getElementById(id)
          if (el && el.offsetTop - 120 <= y) current = id
        }
        setActive(current)
      }
      const root = document.documentElement
      const max = root.scrollHeight - root.clientHeight
      setProgress(max > 0 ? root.scrollTop / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [view])

  useEffect(() => {
    const onPop = () => {
      const page = pageFromPath()
      setView(page)
      setProductId(productIdFromPath())
      setMenu(false)
      setActive(activeFor(page))
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.title =
      view === 'about'
        ? 'About Us — Glamorius'
        : view === 'products'
          ? 'Products — Glamorius'
          : view === 'reviews'
            ? 'Reviews — Glamorius'
            : view === 'faq'
              ? 'FAQ — Glamorius'
              : view === 'contact'
                ? 'Contact — Glamorius'
                : view === 'checkout'
                  ? 'Checkout — Glamorius'
                  : view === 'product'
                    ? `${productById(productId)?.name || 'Product'} — Glamorius`
                    : policyIds.includes(view)
                      ? `${policies.find((policy) => policy.id === view).label} — Glamorius`
                      : 'Glamorius | Shop WOW Skin Science, WOW Life Science, Nature Derma & Body Cupid'
    if (view !== 'home' || pending.current === null) return
    const hash = pending.current
    pending.current = null
    if (!hash) window.scrollTo({ top: 0, behavior: 'smooth' })
    else document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [view, productId])

  useEffect(() => {
    document.body.classList.toggle('lock', cartOpen || menu || light !== null)
  }, [cartOpen, menu, light])

  useEffect(() => {
    if (light === null) return
    const onKey = (event) => {
      if (event.key === 'Escape') setLight(null)
      if (event.key === 'ArrowRight') setLight((index) => (index + 1) % shots.length)
      if (event.key === 'ArrowLeft') {
        setLight((index) => (index - 1 + shots.length) % shots.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [light])

  function visit(id, event) {
    event?.preventDefault()
    setMenu(false)
    if (isPage(id)) {
      const path = pathFor(id)
      if (window.location.pathname.replace(/\/$/, '') !== path) {
        history.pushState({ view: id }, '', path)
      }
      setView(id)
      setActive(id)
      window.scrollTo(0, 0)
      return
    }
    const hash = id === 'top' ? '' : id
    const fromPage = view !== 'home'
    if (window.location.pathname.replace(/\/$/, '') !== '') {
      history.pushState({ view: 'home' }, '', hash ? `/#${hash}` : '/')
    } else if (hash) {
      history.replaceState({ view: 'home' }, '', `/#${hash}`)
    }
    setView('home')
    setActive(id)
    if (fromPage) {
      pending.current = hash
      return
    }
    if (!hash) window.scrollTo({ top: 0, behavior: 'smooth' })
    else document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
  }

  function openProduct(id, event) {
    event?.preventDefault()
    setMenu(false)
    const path = `/product/${encodeURIComponent(id)}`
    if (window.location.pathname !== path) history.pushState({ view: 'product' }, '', path)
    setProductId(id)
    setView('product')
    setActive('products')
    window.scrollTo(0, 0)
  }

  function putInCart(id, qty) {
    setCart((prev) => {
      const found = prev.find((item) => item.id === id)
      if (!found) return [...prev, { id, qty: Math.min(MAX_QTY, qty) }]
      return prev.map((item) =>
        item.id === id ? { ...item, qty: Math.min(MAX_QTY, item.qty + qty) } : item,
      )
    })
    setPhase('bag')
  }

  function addToCart(id, qty = 1) {
    putInCart(id, qty)
    setCartOpen(true)
    setMenu(false)
  }

  function buyNow(id, qty = 1) {
    putInCart(id, qty)
    visit('checkout')
  }

  function setQty(id, next) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: Math.min(MAX_QTY, next) } : item))
        .filter((item) => item.qty > 0),
    )
  }

  function submitOrder(event) {
    event.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Add the name for this order.'
    if (!/^\d{10}$/.test(form.phone.trim())) next.phone = 'Enter a 10-digit mobile number.'
    if (form.address.trim().length < 8) next.address = 'Add the house, street, and area.'
    if (form.city.trim().length < 2) next.city = 'Add a city for delivery.'
    if (!/^[1-9]\d{5}$/.test((form.pincode || '').trim())) next.pincode = 'Enter a 6-digit pincode.'
    setErrors(next)
    if (Object.keys(next).length) return
    const lines = cartLines(cart)
    const placed = {
      id: `GL-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.floor(10 + Math.random() * 90)}`,
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      pincode: form.pincode.trim(),
      lines,
      qty: lines.reduce((sum, line) => sum + line.qty, 0),
      total: lines.reduce((sum, line) => sum + line.total, 0),
      delivery: FORM_ENDPOINT ? 'sending' : 'whatsapp',
    }
    if (!FORM_ENDPOINT) openWhatsApp(orderMessage(placed))
    else {
      postToDesk('order', {
        order: placed.id,
        name: placed.name,
        phone: placed.phone,
        address: `${placed.address}, ${placed.city} ${placed.pincode}`,
        items: placed.lines.map((line) => `${line.name} × ${line.qty}`).join(', '),
        total: placed.total,
      }).then((ok) => setOrder((current) => (current?.id === placed.id ? { ...current, delivery: ok ? 'sent' : 'failed' } : current)))
    }
    setOrder(placed)
    setForm({ name: '', phone: '', address: '', city: '', pincode: '' })
    setCart([])
    setPhase('done')
    window.scrollTo(0, 0)
  }

  function submitMail(event) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.trim())) {
      setMailError('Add a real email so the newsletter has somewhere to go.')
      setJoined(false)
      return
    }
    setMailError('')
    setJoined(true)
    if (FORM_ENDPOINT) postToDesk('newsletter', { email: mail.trim() })
    else window.location.href = mailLink('Newsletter: please add me', `Please add ${mail.trim()} to the Glamorius newsletter.`)
  }

  return (
    <>
      <a
        className="skip"
        href={
          view === 'about'
            ? '#about-main'
            : view === 'products'
              ? '#products-main'
              : view === 'reviews'
                ? '#reviews-main'
                : view === 'faq'
                  ? '#faq-main'
                  : view === 'contact'
                    ? '#contact-main'
                    : view === 'checkout'
                      ? '#checkout-main'
                      : view === 'product'
                        ? '#product-main'
                        : policyIds.includes(view)
                          ? '#policy-main'
                          : '#story'
        }
      >
        Skip to content
      </a>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      <header className="site-head">
        <div className="announce">Buy 1 Get 1 FREE · Free shipping on every order</div>
        <div className={`nav${scrolled || menu ? ' on' : ''}${menu ? ' solid' : ''}`}>
        <div className="nav-inner">
          <Logo onHome={() => visit('top')} />
          <nav className={`nav-links${menu ? ' open' : ''}`} aria-label="Primary">
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={pathFor(id)}
                className={active === id ? 'active' : undefined}
                onClick={(event) => visit(id, event)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <a
              className="account"
              href="/contact"
              aria-label="Contact"
              onClick={(event) => visit('contact', event)}
            >
              <Icon name="user" />
            </a>
            <button
              className="bag"
              type="button"
              onClick={() => {
                setCartOpen(true)
                setMenu(false)
              }}
              aria-label={`Open bag, ${plural(count, 'item')}`}
            >
              <Icon name="bag" />
              <span className="bag-n" key={count}>
                {count}
              </span>
            </button>
            <button
              className="menu-btn"
              type="button"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              onClick={() => setMenu((open) => !open)}
            >
              <span />
            </button>
          </div>
        </div>
        </div>
      </header>

      {view === 'about' ? (
        <AboutPage onShop={(event) => visit('products', event)} />
      ) : view === 'products' ? (
        <ProductsPage onAdd={addToCart} onOpen={openProduct} />
      ) : view === 'product' ? (
        <ProductPage
          key={productId}
          product={productById(productId)}
          onAdd={addToCart}
          onBuy={buyNow}
          onShop={(event) => visit('products', event)}
          onHome={(event) => visit('top', event)}
          onContact={(event) => visit('contact', event)}
          onReviews={(event) => visit('reviews', event)}
        />
      ) : view === 'reviews' ? (
        <ReviewsPage />
      ) : view === 'faq' ? (
        <FaqPage
          onContact={(event) => visit('contact', event)}
          onAbout={(event) => visit('about', event)}
          onShop={(event) => visit('products', event)}
        />
      ) : view === 'contact' ? (
        <ContactPage />
      ) : policyIds.includes(view) ? (
        <PolicyPage key={view} policy={policies.find((policy) => policy.id === view)} onVisit={visit} />
      ) : view === 'checkout' ? (
        <CheckoutPage
          cart={cart}
          phase={phase}
          form={form}
          setForm={setForm}
          errors={errors}
          order={order}
          onQty={setQty}
          onSubmit={submitOrder}
          onShop={(event) => visit('products', event)}
          onCart={() => setCartOpen(true)}
        />
      ) : (
      <>
      <section className="hero" id="top">
        <div className="bubbles" aria-hidden="true">
          <i className="bubble b0" />
          <i className="bubble b1" />
          <i className="bubble b2" />
          <i className="bubble b3" />
          <i className="bubble b4" />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <i className="dot" /> Live offer · Buy 1 Get 1 FREE
            </p>
            <h1>
              Care that starts
              <em>with what’s inside.</em>
            </h1>
            <p className="lede">
              Hair, skin, body and wellness from four WOW brands, in one cart. Pick
              your focus and build a routine around natural actives and derm-led
              formulas.
            </p>
            <div className="hero-actions">
              <a className="btn btn-light" href="#products">
                Shop bestsellers
              </a>
              <a className="btn btn-line" href="#botanicals">
                Shop by ingredient
              </a>
            </div>
            <ul className="hero-points">
              <li>100% authentic</li>
              <li>Free shipping</li>
              <li>Cash on delivery</li>
              <li>Ships in 24 hours</li>
            </ul>
          </div>
          <div className="hero-stage">
            <div className="hero-frame">
              <img
                src={shots[0].src}
                alt={shots[0].alt}
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, copy) => (
            <div key={copy} style={{ display: 'flex' }}>
              {[
                'WOW Skin Science',
                'WOW Life Science',
                'Nature Derma',
                'Body Cupid',
                'Buy 1 Get 1 FREE',
                '100% authentic',
                'Free shipping',
                'Care that starts with what’s inside',
              ].map((item) => (
                <span key={`${copy}-${item}`}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="reel">
        <div className="reel-track">
          {[...shots, ...shots].map((shot, index) => (
            <button
              key={`${shot.src}-${index}`}
              type="button"
              onClick={() => setLight(index % shots.length)}
            >
              <figure>
                <img src={shot.src} alt="" />
                <figcaption>{shot.title}</figcaption>
              </figure>
            </button>
          ))}
        </div>
      </div>

      <Films />

      <section className="section story" id="story">
        <div className="wrap split">
          <Reveal>
            <div className="frame story-frame">
              <img src={shots[1].src} alt={shots[1].alt} />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="kicker">The Glamorius story</p>
            <h2>
              Four WOW brands, <em>one cart.</em>
            </h2>
            <p className="lede">
              Glamorius brings you WOW Skin Science, WOW Life Science, Nature Derma
              and Body Cupid in one store. Natural skincare, haircare and wellness,
              powered by nature and science for real results.
            </p>
            <ul className="promise-list">
              <li>
                <span className="num">01</span>
                <div>
                  <strong>Pick your concern.</strong>
                  <span>Hair fall, dandruff, acne, dark spots, dull skin or low energy.</span>
                </div>
              </li>
              <li>
                <span className="num">02</span>
                <div>
                  <strong>Choose what’s inside.</strong>
                  <span>Onion, rosemary, vitamin C, niacinamide, hyaluronic acid, omega-3.</span>
                </div>
              </li>
              <li>
                <span className="num">03</span>
                <div>
                  <strong>Mix and save.</strong>
                  <span>Buy 1 Get 1 FREE on eligible products, applied in the cart.</span>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <ScalpCheck />

      <Reasons />

      <section className="section roots" id="roots">
        <div className="wrap roots-layout">
          <Reveal>
            <div className="roots-poster">
              <img src={shots[7].src} alt={shots[7].alt} />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="kicker">Shop by focus</p>
            <h2>
              One store for <em>every</em> routine.
            </h2>
            <p className="lede">
              Start with your focus, then build the routine. Hair care, skincare and
              wellness from four brands sit together, so one order covers the whole
              shelf.
            </p>
            <Feels />
          </Reveal>
        </div>
      </section>

      <Botanicals />

      <section className="section lookbook" id="lookbook">
        <div className="wrap">
          <div className="look-head">
            <div>
              <p className="kicker">The campaign</p>
              <h2>
                Ten frames. <em>Four brands.</em>
              </h2>
            </div>
            <p className="lede">
              Open any frame. Arrow keys move through the looks, Escape closes it.
            </p>
          </div>
          <div className="bento">
            {shots.map((shot, index) => (
              <button
                key={shot.src}
                className="shot"
                type="button"
                onClick={() => setLight(index)}
              >
                <img src={shot.src} alt="" />
                <span>{shot.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Ritual />

      <Shop onAdd={(qty) => addToCart(FEATURED, qty)} onView={(event) => openProduct(FEATURED, event)} />

      <section className="section reviews" id="reviews">
        <div className="wrap">
          <p className="kicker">Reviews</p>
          <h2>
            Real routines, <em>in their words.</em>
          </h2>
          <div className="review-marquee">
            <div className="review-marquee-track">
              {[0, 1].map((copy) => (
                <div className="review-marquee-set" key={copy} aria-hidden={copy === 1 || undefined}>
                  {reviews.map((review) => (
                    <article className="review" key={`${copy}-${review.name}`}>
                      <div className="stars" aria-label={`${review.stars} out of 5 stars`}>
                        {Array.from({ length: 5 }, (_, i) => (
                          <span key={i} className={i < review.stars ? 'on' : ''}>
                            ★
                          </span>
                        ))}
                      </div>
                      <p>“{review.text}”</p>
                      <strong>{review.name}</strong>
                      <span>{review.place} · {productById(review.product)?.name}</span>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="wrap">
          <p className="kicker">Before you order</p>
          <h2>
            Questions, <em>answered plainly.</em>
          </h2>
          <Faq limit={8} />
          <a className="btn btn-wine faq-more" href="/faq" onClick={(event) => visit('faq', event)}>
            See all {faqs.length} questions
          </a>
        </div>
      </section>

      <section className="closing on-wine" id="contact">
        <div className="wrap closing-grid">
          <div>
            <p className="kicker">Stay in the loop</p>
            <h2>
              Offers, <em>first.</em>
            </h2>
            <p className="lede">
              Lightning deals, new launches and routine tips. Leave an email and
              Glamorius will write when something worth knowing lands.
            </p>
            {joined ? (
              <p className="joined">
                {FORM_ENDPOINT
                  ? <>You’re on the list. We’ll write to {mail.trim()}.</>
                  : <>Almost there: send the email that just opened to join. Didn’t open?{' '}
                    <a href={mailLink('Newsletter: please add me', `Please add ${mail.trim()} to the Glamorius newsletter.`)}>Send it here</a>.</>}
              </p>
            ) : (
              <form className="newsletter" onSubmit={submitMail}>
                <input
                  type="email"
                  value={mail}
                  placeholder="Email for offers and launches"
                  aria-label="Email for offers and launches"
                  onChange={(event) => setMail(event.target.value)}
                />
                <button className="btn btn-gold" type="submit">
                  Keep me posted
                </button>
              </form>
            )}
            {mailError ? <p className="form-error">{mailError}</p> : null}
          </div>
          <figure>
            <img src={shots[6].src} alt={shots[6].alt} />
          </figure>
        </div>
      </section>
      </>
      )}

      <section className="help-band">
        <div className="wrap">
          <p>Have any questions? We are here to help</p>
          <h2>Any question you have</h2>
          <div className="call-pills">
            {company.phones.map((phone) => (
              <a className="call-pill" href={phone.href} key={phone.href}>
                <Icon name="phone" />
                Call: {phone.number}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Logo onHome={() => visit('top')} />
            <p>
              Glamorius brings you WOW Skin Science, WOW Life Science, Nature Derma
              and Body Cupid. Care that starts with what’s inside.
            </p>
          </div>
          <div className="footer-links">
            <h3>Quick links</h3>
            {nav.map(([id, label]) => (
              <a key={id} href={pathFor(id)} onClick={(event) => visit(id, event)}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer-products">
            <h3>Bestsellers</h3>
            {products.slice(0, 5).map((product) => (
              <a key={product.id} href={`/product/${product.id}`} onClick={(event) => openProduct(product.id, event)}>
                <i aria-hidden="true" />
                {product.name} · {inr(product.price)}
              </a>
            ))}
            <a href="/products" onClick={(event) => visit('products', event)}>
              <i aria-hidden="true" />
              Shop all products
            </a>
          </div>
          <div>
            <h3>Contact info</h3>
            <div className="footer-card">
              <p>
                <Icon name="pin" />
                <span>
                  <strong>{company.name}</strong>
                  {company.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  <span>{company.licence}</span>
                </span>
              </p>
              {company.phones.map((phone) => (
                <a href={phone.href} key={phone.href}>
                  <Icon name="phone" />
                  <span>{phone.number}</span>
                </a>
              ))}
              <a href={company.emailHref}>
                <Icon name="mail" />
                <span>{company.email}</span>
              </a>
              <p>
                <Icon name="check" />
                <span>{company.hours}</span>
              </p>
            </div>
          </div>
        </div>
        <div className="wrap legal">
          <span>© 2026 {company.name}. GSTIN {company.gstin}.</span>
          <span>UPI · Cards · Net banking · Cash on Delivery. Orders are confirmed by phone before anything is charged.</span>
        </div>
        <nav className="wrap footer-policies" aria-label="Policies">
          {policies.map((policy) => (
            <a key={policy.id} href={pathFor(policy.id)} onClick={(event) => visit(policy.id, event)}>
              {policy.label}
            </a>
          ))}
        </nav>
      </footer>

      {view !== 'product' ? (
        <a className="dock" href="/products" onClick={(event) => visit('products', event)}>
          <span>
            <strong>Buy 1 Get 1 FREE</strong>
            <small>Mix any eligible products</small>
          </span>
          <span className="btn btn-wine">Shop</span>
        </a>
      ) : null}

      {cartOpen ? (
        <Cart
          cart={cart}
          phase={phase}
          order={order}
          onClose={() => setCartOpen(false)}
          onQty={setQty}
          onShop={() => visit('products')}
          onCheckout={() => {
            setCartOpen(false)
            visit('checkout')
          }}
        />
      ) : null}

      {light !== null ? (
        <Lightbox index={light} setIndex={setLight} />
      ) : null}
    </>
  )
}

function Films() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const [inView, setInView] = useState(false)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)
  const [player, setPlayer] = useState(null)
  const film = films[active]

  useEffect(() => {
    const box = sectionRef.current
    if (!box) return
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    watcher.observe(box)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (inView && !paused && !player) video.play().catch(() => {})
    else video.pause()
  }, [inView, paused, player, active])

  const choose = (index) => {
    setActive(index)
    setProgress(0)
    setPaused(false)
  }

  return (
    <section className="section films on-wine" id="films" ref={sectionRef}>
      <div className="films-glow" aria-hidden="true" />
      <div className="wrap films-grid">
        <div className="films-copy">
          <p className="kicker">Watch & shop</p>
          <h2>
            Real routines, <em>real people.</em>
          </h2>
          <p className="lede">
            Reels from WOW Skin Science, WOW Life Science, Nature Derma and Body
            Cupid. Watch the routine, then shop what’s in it.
          </p>
          <ol className="films-list">
            {films.map((item, index) => (
              <li key={item.src}>
                <button
                  type="button"
                  className={index === active ? 'on' : undefined}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => choose(index)}
                >
                  <img src={item.poster} alt="" loading="lazy" />
                  <span className="films-item-text">
                    <strong>{item.title}</strong>
                    <small>{item.caption}</small>
                  </span>
                  <span className="films-len">{item.length}</span>
                  <span className="films-bar" aria-hidden="true">
                    <i style={{ transform: `scaleX(${index === active ? progress : 0})` }} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <a className="btn btn-light" href="#products">
            Shop bestsellers
          </a>
        </div>

        <div className="films-stage">
          <div className={`films-phone${paused ? ' is-paused' : ''}`}>
            <video
              key={film.src}
              ref={videoRef}
              src={film.src}
              poster={film.poster}
              muted={muted}
              playsInline
              preload="metadata"
              aria-label={`${film.title}: ${film.caption}`}
              onTimeUpdate={(event) => {
                const { currentTime, duration } = event.currentTarget
                if (duration) setProgress(currentTime / duration)
              }}
              onEnded={() => choose((active + 1) % films.length)}
              onClick={() => setPaused((value) => !value)}
            />
            <div className="films-overlay" aria-hidden="true">
              <span className="films-count">
                {String(active + 1).padStart(2, '0')} / {String(films.length).padStart(2, '0')}
              </span>
              <strong>{film.title}</strong>
            </div>
            <span className="films-big-play" aria-hidden="true">
              <Icon name="play" />
            </span>
            <div className="films-controls">
              <button
                type="button"
                className="films-ctl"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? 'Play film' : 'Pause film'}
              >
                {paused ? '▶' : '❚❚'}
              </button>
              <button
                type="button"
                className={`films-ctl${muted ? ' sound-cta' : ''}`}
                onClick={() => setMuted((value) => !value)}
                aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              >
                {muted ? '♪ Tap for sound' : 'Mute'}
              </button>
              <button
                type="button"
                className="films-ctl wide"
                onClick={() => setPlayer({ kind: 'video', index: active })}
              >
                ⛶ Full screen
              </button>
            </div>
          </div>
        </div>
      </div>

      {player ? (
        <MediaPlayer
          items={films}
          kind="video"
          index={player.index}
          setMedia={setPlayer}
          onBuy={() => setPlayer(null)}
        />
      ) : null}
    </section>
  )
}

function ScalpCheck() {
  return (
    <section className="section scalp-check" id="scalp-check">
      <div className="wrap">
        <Reveal className="scalp-check-head">
          <p className="kicker">Your hairbrush knows first</p>
          <h2>
            From hair fall <em>to hair full.</em>
          </h2>
          <p className="lede">
            Strands in the brush often start at the same place: the scalp. Give it
            onion and black seed oil, the routine behind 7,000+ ratings.
          </p>
        </Reveal>
        <div className="scalp-check-pair">
          <Reveal>
            <figure className="scalp-card before">
              <img src={shots[9].src} alt={shots[9].alt} loading="lazy" />
              <figcaption>
                <span>Before</span>
                <strong>Is your hairbrush trying to tell you something?</strong>
              </figcaption>
            </figure>
          </Reveal>
          <span className="scalp-check-arrow" aria-hidden="true">→</span>
          <Reveal delay={120}>
            <figure className="scalp-card after">
              <img src={shots[8].src} alt={shots[8].alt} loading="lazy" />
              <figcaption>
                <span>With WOW Onion Oil</span>
                <strong>Stronger roots, less fall, fuller-looking hair.</strong>
              </figcaption>
            </figure>
          </Reveal>
        </div>
        <div className="scalp-check-cta">
          <a className="btn btn-wine" href="#products">
            Start with Onion Oil
          </a>
        </div>
      </div>
    </section>
  )
}

function Reasons() {
  const [current, setCurrent] = useState(reasons[0])
  return (
    <section className="section reasons" id="reasons">
      <div className="wrap">
        <div className="reasons-head">
          <p className="kicker">Why Glamorius</p>
          <h2>
            4 reasons to shop <em>Glamorius.</em>
          </h2>
        </div>
        <div className="reasons-layout">
          <div className="reason-list">
            {reasons.map((reason) => (
              <button
                key={reason.id}
                type="button"
                className={`reason${current.id === reason.id ? ' active' : ''}`}
                onClick={() => setCurrent(reason)}
                onMouseEnter={() => setCurrent(reason)}
                onFocus={() => setCurrent(reason)}
                aria-pressed={current.id === reason.id}
              >
                <Icon name={reason.icon} />
                <strong>{reason.title}</strong>
              </button>
            ))}
          </div>
          <div className="reasons-visual">
            <img key={current.id} src={current.src} alt={current.alt} style={{ objectPosition: current.pos }} />
            <p className="reason-detail" key={`${current.id}-copy`}>
              <b>{current.title}</b>
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Feels() {
  const [current, setCurrent] = useState(0)
  return (
    <div className="feel-row">
      {feels.map((feel, index) => (
        <button
          key={feel.title}
          type="button"
          className={`feel${current === index ? ' active' : ''}`}
          onClick={() => setCurrent(index)}
          aria-pressed={current === index}
        >
          <strong>{feel.title}</strong>
          <p>{feel.copy}</p>
        </button>
      ))}
    </div>
  )
}

function Botanicals() {
  const [current, setCurrent] = useState(botanicals[0])
  return (
    <section className="section botanicals" id="botanicals">
      <div className="wrap botanical-layout">
        <Reveal>
          <div className="botanical-frame">
            <img src={shots[2].src} alt={shots[2].alt} />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <p className="kicker">Shop by what’s inside</p>
          <h2>
            Care that starts <em>with what’s inside.</em>
          </h2>
          <p className="lede">
            Pick an ingredient to see what it is for. Every routine on Glamorius is
            built from actives you can name.
          </p>
          <div className="botanical-picks" role="tablist" aria-label="Key ingredients">
            {botanicals.map((item) => (
              <button
                key={item.name}
                type="button"
                className={`pick${current.name === item.name ? ' active' : ''}`}
                onClick={() => setCurrent(item)}
                aria-pressed={current.name === item.name}
              >
                {item.name}
              </button>
            ))}
          </div>
          <article className="botanical-card" style={{ '--leaf': current.color }} key={current.name}>
            <p className="role">{current.role}</p>
            <h3>{current.name}</h3>
            <p>{current.note}</p>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

function Ritual() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setCurrent((index) => (index + 1) % steps.length)
    }, 3800)
    return () => window.clearInterval(timer)
  }, [current])

  return (
    <section className="section ritual" id="ritual">
      <div className="wrap">
        <p className="kicker">The hair routine</p>
        <h2>
          Four steps. <em>Fuller-looking hair.</em>
        </h2>
        <div className="steps">
          {steps.map((step, index) => (
            <button
              key={step.title}
              type="button"
              className={`step${current === index ? ' active' : ''}`}
              onClick={() => setCurrent(index)}
              aria-pressed={current === index}
            >
              <span className="idx">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </button>
          ))}
        </div>
        <div className="step-bar" aria-hidden="true">
          <span style={{ width: `${((current + 1) / steps.length) * 100}%` }} />
        </div>
      </div>
    </section>
  )
}

function Shop({ onAdd, onView }) {
  const featured = productById(FEATURED)
  const [qty, setQty] = useState(1)
  const [shot, setShot] = useState(0)
  const photo = shopShots[shot]

  return (
    <section className="section shop" id="products">
      <div className="wrap shop-layout">
        <div className="shop-stage">
          <div className="shop-photo">
            <img key={photo.src} src={photo.src} alt={photo.alt} style={{ objectPosition: photo.focus }} />
          </div>
          <div className="thumbs">
            {shopShots.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={shot === index ? 'active' : undefined}
                onClick={() => setShot(index)}
                aria-label={`Show ${item.title}`}
              >
                <img src={item.src} alt="" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="product-kicker">{featured.brand} · #1 Bestseller</p>
          <h2>{featured.name}</h2>
          <p className="product-sub">{featured.line}</p>
          <div className="price-block">
            <span className="now">{inr(PRICE * qty)}</span>
            {MRP > PRICE ? <span className="was">{inr(MRP * qty)}</span> : null}
            <span className="badge">★ {featured.rating.score} · {featured.rating.count.toLocaleString('en-IN')} ratings</span>
          </div>
          <ul className="specs">
            {featured.specs.map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                {value}
              </li>
            ))}
          </ul>
          <div className="buy-row">
            <div className="qty" aria-label="Quantity">
              <button type="button" onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((n) => Math.min(6, n + 1))} aria-label="Increase quantity">
                +
              </button>
            </div>
            <button className="btn btn-wine" type="button" onClick={() => onAdd(qty)}>
              Add to bag
            </button>
          </div>
          <p className="fine">
            Buy 1 Get 1 FREE applies to eligible products. Nothing is charged on
            this page: the order desk calls before it is final.
          </p>
          <a className="pd-link" href={`/product/${FEATURED}`} onClick={onView}>
            View full product details →
          </a>
        </div>
      </div>
    </section>
  )
}

function Faq({ limit = faqs.length }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map((item, index) => {
        const isOpen = open === index
        return (
          <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              {item.q}
              <i aria-hidden="true">+</i>
            </button>
            <div className="faq-a">
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function CheckoutPage({ cart, phase, form, setForm, errors, order, onQty, onSubmit, onShop, onCart }) {
  const reserved = phase === 'done' && order
  const lines = reserved ? order.lines : cartLines(cart)
  const total = lines.reduce((sum, line) => sum + line.total, 0)
  const steps = ['Cart', 'Checkout', 'Payment', 'Confirmation']
  const current = reserved ? 3 : lines.length ? 1 : 0

  return (
    <main className="checkout-page" id="checkout-main">
      <div className="wrap checkout-intro">
        <h1>{reserved ? 'Confirmation' : 'Checkout'}</h1>
        <ol className="order-steps">
          {steps.map((label, index) => (
            <li key={label} className={index === current ? 'on' : index < current ? 'done' : undefined}>
              {index > 0 ? <span className="step-line" /> : null}
              {index === 0 && !reserved ? (
                <button type="button" onClick={onCart}>
                  <span className="n">{index < current ? '✓' : index + 1}</span>
                  {label}
                </button>
              ) : (
                <span>
                  <span className="n">{index < current ? '✓' : index + 1}</span>
                  {label}
                </span>
              )}
            </li>
          ))}
        </ol>
        <p>
          {reserved
            ? order.delivery === 'sent'
              ? 'The order desk has this order. Nothing is charged until we call.'
              : 'One last step: send the order message so it reaches the order desk. Nothing is charged until we call.'
            : 'Almost there. Complete your details. Nothing is charged until the desk calls.'}
        </p>
      </div>

      {!reserved && !lines.length ? (
        <div className="wrap checkout-empty">
          <h2>The bag is empty.</h2>
          <p>Add a product, then come back here.</p>
          <a className="btn btn-wine" href="/products" onClick={onShop}>
            Shop products
          </a>
        </div>
      ) : (
        <div className="wrap checkout-grid">
          <section className="checkout-card">
            <h2>
              <span>1</span>
              {reserved ? 'Order noted' : 'Delivery address'}
            </h2>
            {reserved ? (
              <div className="order-noted">
                <p className="ref">{order.id}</p>
                <p>
                  {order.name}, {orderSummary(order)} ({inr(order.total)}) is noted. We’ll call {order.phone} before
                  anything is charged.
                </p>
                <p>
                  {order.address}
                  <br />
                  {order.city} {order.pincode}
                </p>
                {order.delivery === 'sent' ? (
                  <p className="order-status ok">Your order reached the Glamorius order desk.</p>
                ) : order.delivery === 'sending' ? (
                  <p className="order-status">Sending your order to the order desk…</p>
                ) : (
                  <>
                    <p className="order-status">
                      {order.delivery === 'failed'
                        ? 'We couldn’t send this order automatically. Please send it on WhatsApp or by email.'
                        : 'WhatsApp opened with your order. Press send there so the order desk receives it.'}
                    </p>
                    <div className="send-again">
                      <a className="btn btn-gold" href={whatsappLink(orderMessage(order))} target="_blank" rel="noopener noreferrer">
                        Send on WhatsApp
                      </a>
                      <a className="btn btn-line-dark" href={mailLink(`Order ${order.id}`, orderMessage(order))}>
                        Send by email
                      </a>
                    </div>
                  </>
                )}
                <button className="btn btn-wine" type="button" onClick={onShop}>
                  Continue browsing
                </button>
              </div>
            ) : (
              <form className="checkout" onSubmit={onSubmit} noValidate>
                <Field
                  label="Full name *"
                  value={form.name}
                  error={errors.name}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  onChange={(name) => setForm({ ...form, name })}
                />
                <Field
                  label="10-digit phone *"
                  value={form.phone}
                  error={errors.phone}
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="Enter your 10-digit mobile number"
                  onChange={(phone) => setForm({ ...form, phone: phone.replace(/\D/g, '').slice(0, 10) })}
                />
                <Field
                  label="Address *"
                  value={form.address}
                  error={errors.address}
                  autoComplete="street-address"
                  placeholder="House No., Building, Street, Area"
                  onChange={(address) => setForm({ ...form, address })}
                />
                <div className="pin-row">
                  <Field
                    label="City *"
                    value={form.city}
                    error={errors.city}
                    autoComplete="address-level2"
                    placeholder="City"
                    onChange={(city) => setForm({ ...form, city })}
                  />
                  <Field
                    label="Pincode *"
                    value={form.pincode || ''}
                    error={errors.pincode}
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="6-digit pincode"
                    onChange={(pincode) => setForm({ ...form, pincode: pincode.replace(/\D/g, '').slice(0, 6) })}
                  />
                </div>
                <button className="btn btn-wine place-order" type="submit">
                  {FORM_ENDPOINT ? 'Place the order' : 'Place order on WhatsApp'}
                </button>
                <p className="fine">
                  {FORM_ENDPOINT
                    ? 'Confirmed by phone. This page does not take a payment.'
                    : 'Your order opens in WhatsApp, ready to send. Confirmed by phone. This page does not take a payment.'}
                </p>
              </form>
            )}
          </section>

          <aside className="checkout-card summary-card">
            <h2>Order summary</h2>
            {lines.map((line) => (
              <article className="summary-line" key={line.id}>
                <img src={line.product.image} alt="" />
                <div>
                  <strong>{line.name}</strong>
                  <span>
                    {line.product.size} · Qty: {line.qty}
                  </span>
                  {!reserved ? <QtyStepper value={line.qty} onChange={(next) => onQty(line.id, next)} /> : null}
                </div>
                <b>{inr(line.total)}</b>
              </article>
            ))}
            <dl className="summary-totals">
              <div>
                <dt>Subtotal</dt>
                <dd>{inr(total)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>Free</dd>
              </div>
              <div className="grand">
                <dt>Total</dt>
                <dd>{inr(total)}</dd>
              </div>
            </dl>
            <p className="fine">Buy 1 Get 1 FREE is applied on the confirmation call. Nothing is charged on this page.</p>
          </aside>
        </div>
      )}
    </main>
  )
}

function QtyStepper({ value, onChange }) {
  return (
    <div className="qty">
      <button type="button" onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        −
      </button>
      <span>{value}</span>
      <button type="button" onClick={() => onChange(Math.min(MAX_QTY, value + 1))} aria-label="Increase quantity">
        +
      </button>
    </div>
  )
}

function Cart({ cart, phase, order, onClose, onQty, onShop, onCheckout }) {
  const lines = cartLines(cart)
  const total = lines.reduce((sum, line) => sum + line.total, 0)

  return (
    <>
      <button className="drawer-bg" type="button" aria-label="Close bag" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your bag">
        <header>
          <h3>{phase === 'done' ? 'Order placed' : 'Your cart'}</h3>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className="drawer-body">
          {phase === 'done' && order ? (
            <div className="success">
              <p className="kicker" style={{ justifyContent: 'center' }}>
                Order desk
              </p>
              <p className="ref">{order.id}</p>
              <p>
                {order.name}, {orderSummary(order)} ({inr(order.total)}) is noted for {order.city}. We’ll call{' '}
                {order.phone} before anything is charged.
              </p>
              {order.delivery !== 'sent' && order.delivery !== 'sending' ? (
                <div className="send-again center">
                  <a className="btn btn-gold" href={whatsappLink(orderMessage(order))} target="_blank" rel="noopener noreferrer">
                    Send on WhatsApp
                  </a>
                  <a className="btn btn-line-dark" href={mailLink(`Order ${order.id}`, orderMessage(order))}>
                    Send by email
                  </a>
                </div>
              ) : null}
              <button className="btn btn-wine" type="button" onClick={onClose} style={{ marginTop: 18 }}>
                Continue browsing
              </button>
            </div>
          ) : null}

          {phase !== 'done' && !lines.length ? (
            <div className="empty">
              <h4>The bag is empty.</h4>
              <p>Pick a product to start your routine.</p>
              <a
                className="btn btn-wine"
                href="/products"
                onClick={(event) => {
                  onClose()
                  onShop(event)
                }}
              >
                Shop products
              </a>
            </div>
          ) : null}

          {phase !== 'done'
            ? lines.map((line) => (
                <article className="line" key={line.id}>
                  <img src={line.product.image} alt="" />
                  <div>
                    <h4>{line.name}</h4>
                    <p>
                      {line.product.brand} · {line.product.size}
                    </p>
                    <div className="line-row">
                      <QtyStepper value={line.qty} onChange={(next) => onQty(line.id, next)} />
                      <strong>{inr(line.total)}</strong>
                    </div>
                    <button className="linkish" type="button" onClick={() => onQty(line.id, 0)}>
                      Remove
                    </button>
                  </div>
                </article>
              ))
            : null}
        </div>
        {phase !== 'done' && lines.length ? (
          <footer>
            <div className="totals">
              <div>
                <span>Subtotal</span>
                <span>{inr(total)}</span>
              </div>
              <div>
                <span>Delivery</span>
                <span>Free</span>
              </div>
              <button className="btn btn-wine" type="button" onClick={onCheckout} style={{ width: '100%', marginTop: 8 }}>
                Checkout
              </button>
            </div>
          </footer>
        ) : null}
      </aside>
    </>
  )
}

function Field({ label, value, onChange, error, ...rest }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} {...rest} />
      {error ? <span className="err">{error}</span> : null}
    </label>
  )
}

function Lightbox({ index, setIndex }) {
  const shot = shots[index]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={shot.title}>
      <button className="lightbox-bg" type="button" aria-label="Close campaign frame" onClick={() => setIndex(null)} />
      <button className="icon-btn lightbox-close" type="button" onClick={() => setIndex(null)} aria-label="Close">
        ×
      </button>
      <button
        className="arrow prev"
        type="button"
        aria-label="Previous frame"
        onClick={() => setIndex((index - 1 + shots.length) % shots.length)}
      >
        ‹
      </button>
      <figure>
        <img src={shot.src} alt={shot.alt} />
        <figcaption>
          <strong>{shot.title}</strong>
          <span>{shot.caption}</span>
        </figcaption>
      </figure>
      <button
        className="arrow next"
        type="button"
        aria-label="Next frame"
        onClick={() => setIndex((index + 1) % shots.length)}
      >
        ›
      </button>
    </div>
  )
}
