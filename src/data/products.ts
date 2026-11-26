export interface Product {
  id: string
  name: string
  description: string
  category: 'sunglasses' | 'optical' | 'men' | 'women' | 'unisex'
  price: number
  material: string
  color: string
  lensType: string
  availability: boolean
  image: string
}

export const products: Product[] = [
  {
    id: 'noir-one',
    name: 'NOIR ONE',
    description: 'Minimalist titanium frame with anti-reflective coating.',
    category: 'sunglasses',
    price: 320,
    material: 'Titanium',
    color: '#0D0D0D',
    lensType: 'Polarized UV400',
    availability: true,
    image: '/images/noir-one.jpg'
  },
  {
    id: 'noir-classic',
    name: 'NOIR CLASSIC',
    description: 'Classic aviator style with polarized lenses and leather accents.',
    category: 'sunglasses',
    price: 280,
    material: 'Stainless Steel',
    color: '#2A2A2A',
    lensType: 'Polarized UV400',
    availability: true,
    image: '/images/noir-classic.jpg'
  },
  {
    id: 'noir-edge',
    name: 'NOIR EDGE',
    description: 'Angular acetate frame for the modern trendsetter.',
    category: 'sunglasses',
    price: 350,
    material: 'Acetate',
    color: '#1A1A1A',
    lensType: 'Photochromic UV400',
    availability: true,
    image: '/images/noir-edge.jpg'
  },
  {
    id: 'noir-studio',
    name: 'NOIR STUDIO',
    description: 'Professional optical frame with premium glass lenses.',
    category: 'optical',
    price: 420,
    material: 'Beta Titanium',
    color: '#5B5B5B',
    lensType: 'Single Vision',
    availability: true,
    image: '/images/noir-studio.jpg'
  },
  {
    id: 'noir-vision',
    name: 'NOIR VISION',
    description: 'High-contrast lens technology for enhanced visual clarity.',
    category: 'sunglasses',
    price: 380,
    material: 'Carbon Fiber',
    color: '#4A4A4A',
    lensType: 'Polarized UV400',
    availability: true,
    image: '/images/noir-vision.jpg'
  },
  {
    id: 'noir-frame',
    name: 'NOIR FRAME',
    description: 'Sleek rectangular frame for everyday sophistication.',
    category: 'optical',
    price: 310,
    material: 'Monel',
    color: '#3D3D3D',
    lensType: 'Blue Light Filter',
    availability: true,
    image: '/images/noir-frame.jpg'
  },
  {
    id: 'noir-shadow',
    name: 'NOIR SHADOW',
    description: 'Dark oversized frame with gradient lenses.',
    category: 'sunglasses',
    price: 360,
    material: 'Acetate',
    color: '#252525',
    lensType: 'Gradient UV400',
    availability: true,
    image: '/images/noir-shadow.jpg'
  },
  {
    id: 'noir-icon',
    name: 'NOIR ICON',
    description: 'Signature bold frame with mixed materials.',
    category: 'sunglasses',
    price: 450,
    material: 'Mixed Metal',
    color: '#0A0A0A',
    lensType: 'Polarized UV400',
    availability: false,
    image: '/images/noir-icon.jpg'
  },
  {
    id: 'noir-line',
    name: 'NOIR LINE',
    description: 'Minimalist wireframe with titanium temples.',
    category: 'unisex',
    price: 260,
    material: 'Wire',
    color: '#6B6B6B',
    lensType: 'UV400',
    availability: true,
    image: '/images/noir-line.jpg'
  },
  {
    id: 'noir-object',
    name: 'NOIR OBJECT',
    description: 'Architectural design with structured lenses.',
    category: 'sunglasses',
    price: 410,
    material: 'Acetate',
    color: '#7A7A7A',
    lensType: 'Polarized UV400',
    availability: true,
    image: '/images/noir-object.jpg'
  },
  {
    id: 'noir-silver',
    name: 'NOIR SILVER',
    description: 'Cool-toned silver frame with mirrored lenses.',
    category: 'sunglasses',
    price: 390,
    material: 'Aluminum',
    color: '#C0C0C0',
    lensType: 'Mirrored UV400',
    availability: true,
    image: '/images/noir-silver.jpg'
  },
  {
    id: 'noir-signature',
    name: 'NOIR SIGNATURE',
    description: 'Limited edition flagship model with premium materials.',
    category: 'sunglasses',
    price: 520,
    material: 'Hand-Finished Acetate',
    color: '#151515',
    lensType: 'Polarized UV400',
    availability: true,
    image: '/images/noir-signature.jpg'
  }
]