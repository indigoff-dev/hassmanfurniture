// Catálogo: categorías, productos y acabados. Editar aquí.
// Las imágenes vienen del WordPress actual de Hassman.
export const UPLOADS = 'https://hassmanfurniture.com/wp-content/uploads/'

export const GROUPS = ['seating', 'tables', 'outdoor']

export const CATEGORIES = [
  { id: 'oficina', group: 'seating', en: 'Office Chairs', es: 'Sillas de oficina', sub: { es: 'Operativa · Ejecutiva · Juntas', en: 'Task · Executive · Meeting' }, img: '2023/09/Captura-de-Pantalla-2023-07-05-a-las-13.36-8-1024x683.jpg' },
  { id: 'lounge', group: 'seating', en: 'Lounge Chairs', es: 'Sillones lounge', sub: { es: 'Lobby · Suite · Sala', en: 'Lobby · Suite · Living' }, img: '2023/09/20230630092345_42099-2-1024x683.jpg' },
  { id: 'sillas', group: 'seating', en: 'Chairs', es: 'Sillas', sub: { es: 'Comedor · Visita · Cafetería', en: 'Dining · Guest · Café' }, img: '2023/09/Captura-de-Pantalla-2022-11-10-a-las-11.49-1-1024x683.jpg' },
  { id: 'bancos', group: 'seating', en: 'Stools', es: 'Bancos altos', sub: { es: 'Barra · Isla · Cafetería', en: 'Bar · Island · Café' }, img: '2025/02/Stools_HassmanFurniture.png' },
  { id: 'sofas', group: 'seating', en: 'Sofas', es: 'Sofás', sub: { es: 'Lobby · Recepción · Residencial', en: 'Lobby · Reception · Residential' }, img: '2023/09/20220325062906_15836-1024x683.jpg' },
  { id: 'escritorios', group: 'tables', en: 'Desk', es: 'Escritorios', sub: { es: 'Operativo · Ejecutivo · Bench', en: 'Task · Executive · Bench' }, img: '2025/02/Captura-de-Pantalla-2025-02-25-a-las-16.12.48.png' },
  { id: 'juntas', group: 'tables', en: 'Meeting Room', es: 'Sala de juntas', sub: { es: 'Juntas · Consejo · Colaboración', en: 'Meeting · Board · Collaboration' }, img: '2023/09/Captura-de-Pantalla-2022-11-14-a-las-17.56-1024x684.jpg' },
  { id: 'mesas', group: 'tables', en: 'Side & Coffee Tables', es: 'Mesas auxiliares y de centro', sub: { es: 'Centro · Auxiliar · Lounge', en: 'Coffee · Side · Lounge' }, img: '2023/09/20220412113110_35675-1024x684.jpg' },
  { id: 'poufs', group: 'seating', en: 'Poufs & Benches', es: 'Poufs y bancas', sub: { es: 'Lobby · Espera · Lounge', en: 'Lobby · Waiting · Lounge' }, img: '/img/productos/xiu-poufs-2.webp' },
  { id: 'exterior', group: 'outdoor', en: 'Outdoor', es: 'Exterior', sub: { es: 'Terraza · Jardín · Patio', en: 'Terrace · Garden · Patio' }, img: '/img/productos/nalu-2.webp' },
].map((c) => ({ ...c, img: c.img.startsWith('/') ? c.img : UPLOADS + c.img }))

// Respaldo estático y semilla de la base (scripts/db-setup.js). Los productos vivos
// salen de /api/products y se editan en /admin.
// [id, nombre, imagen principal, imagen secundaria]
export const PRODUCTS = [
  ['tad', 'Tad', '2023/12/TAD-1.jpg', '2023/12/TAD.jpg'],
  ['naab', 'Naab', '2023/12/NAAB-1.jpg', '2023/12/NAAB.jpg'],
  ['mik', 'Mik', '2023/12/MIK-1.jpg', '2023/12/MIK.jpg'],
  ['hal', 'Hal', '2023/12/HAL-1.jpg', '2023/12/HAL.jpg'],
  ['enzo', 'Enzo', '2023/12/ENZO-2.jpg', '2023/12/ENZO.jpg'],
  ['deo', 'Deo', '2023/12/DEO-1.jpg', '2023/12/DEO.jpg'],
  ['caly', 'Caly', '2024/11/Caly_2.0.png', '2026/02/caly.jpg'],
  ['anca', 'Anca', '2023/12/ANCA-1.jpg', '2023/12/ANCA.jpg'],
].map(([id, name, a, b]) => ({ id, name, cat: 'oficina', imgs: [UPLOADS + a, UPLOADS + b] }))

export const FRAMES = [
  { id: 'black', en: 'Black', es: 'Negro', color: '#1c1b1a' },
  { id: 'graphite', en: 'Graphite', es: 'Grafito', color: '#5b5854' },
  { id: 'alu', en: 'Polished aluminium', es: 'Aluminio pulido', color: '#c3c1bd' },
  { id: 'white', en: 'White', es: 'Blanco', color: '#f7f6f3' },
]

export const UPHOLSTERIES = [
  { id: 'leather', en: 'Leather', es: 'Piel' },
  { id: 'fabric', en: 'Fabric', es: 'Tela' },
  { id: 'mesh', en: 'Mesh', es: 'Malla' },
]

// Fotos de ambientes, optimizadas en public/img/home.
const HOME = '/img/home/'
export const HOME_IMAGES = {
  hero: HOME + 'hero.webp',
  heroFallback: UPLOADS + '2023/09/20220325062906_15836-1024x683.jpg',
  feature: HOME + 'feature.webp',
  featureInset: HOME + 'feature-inset.webp',
  matter: HOME + 'matter.webp',
  visit: HOME + 'visit.webp',
  // Mismo orden que los sectores: corporativo, hotelería, residencial, arquitectos.
  sectors: ['sector-corporativo', 'sector-hoteleria', 'sector-residencial', 'sector-arquitectos'].map((n) => HOME + n + '.webp'),
}

export const FEATURED_PRODUCT = 'tad'

export const CONTACT = {
  email: 'info@hassmanfurniture.com',
  phone: '+52 56 4410 5278',
  tel: '+525644105278',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/hassman.furniture' },
    { label: 'Facebook', href: 'https://www.facebook.com/Hassman.furniture' },
  ],
}

export const findCategory = (id) => CATEGORIES.find((c) => c.id === id)
// Acabados que aplican a un producto (lista vacía en la base = todos).
// Vacío = todas las opciones; ['none'] = el producto no se configura así (mesas, piezas de madera…).
export const NONE = 'none'
export const framesOf = (p) => (p.frames?.includes(NONE) ? [] : p.frames?.length ? FRAMES.filter((f) => p.frames.includes(f.id)) : FRAMES)
export const uphsOf = (p) => (p.uphs?.includes(NONE) ? [] : p.uphs?.length ? UPHOLSTERIES.filter((u) => p.uphs.includes(u.id)) : UPHOLSTERIES)
export const pad = (n) => String(n).padStart(2, '0')
