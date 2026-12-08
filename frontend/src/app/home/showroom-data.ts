export type Brand = 'LUFLY' | 'DEANTE';
export type BrandFilter = Brand | 'All';
export type CategoryId = 'all' | 'basins' | 'taps' | 'showers' | 'bath' | 'toilets' | 'kitchen' | 'accessories';

export interface ShowroomCategory {
  id: CategoryId;
  name: string;
  note: string;
  mark: string;
  sources: Partial<Record<Brand, string>>;
}
export interface ProductReference {
  id: string;
  brand: Brand;
  name: string;
  code?: string;
  category: CategoryId;
  image: string;
  source: string;
  summary: string;
  dimensions?: string;
  evidence: 'Product page' | 'Brand homepage' | 'Related product listing';
}

export const SHOWROOM_CATEGORIES: readonly ShowroomCategory[] = [
  { id: 'basins', name: 'Washbasins', note: 'The centre of a daily ritual.', mark: 'basin', sources: { LUFLY: 'https://lufly.tr/en/products?category=bathroom.sanitary-ware.wash-basins' } },
  { id: 'taps', name: 'Taps & mixers', note: 'A small detail. A defining gesture.', mark: 'tap', sources: { LUFLY: 'https://lufly.tr/en/products?category=bathroom.mixers.basin-mixers', DEANTE: 'https://deante.net/4-washbasin-taps' } },
  { id: 'showers', name: 'Showering', note: 'Make room for a slower moment.', mark: 'shower', sources: { LUFLY: 'https://lufly.tr/en/products?category=bathroom.mixers.shower-mixers', DEANTE: 'https://deante.net/' } },
  { id: 'bath', name: 'Bath mixers', note: 'Considered from every angle.', mark: 'bath', sources: { LUFLY: 'https://lufly.tr/en/products?category=bathroom.mixers.bath-mixers', DEANTE: 'https://deante.net/' } },
  { id: 'toilets', name: 'Sanitaryware', note: 'Form and everyday function.', mark: 'toilet', sources: { LUFLY: 'https://lufly.tr/en/products?category=bathroom.sanitary-ware.toilets' } },
  { id: 'kitchen', name: 'Kitchen', note: 'Designed around the way you live.', mark: 'kitchen', sources: { LUFLY: 'https://lufly.tr/en/products?category=kitchen' } },
  { id: 'accessories', name: 'Accessories', note: 'The finishing touches matter.', mark: 'accessory', sources: { LUFLY: 'https://lufly.tr/en/products?category=bathroom.accessories' } },
];

// A small source-linked editorial selection, never a live catalogue or stock feed.
export const PRODUCT_REFERENCES: readonly ProductReference[] = [
  { id: 'lufly-1610-0202', brand: 'LUFLY', name: 'Above Counter Wash Basin', code: '1610-0202', category: 'basins', image: '/images/showroom/products/1610-0202.webp', source: 'https://lufly.tr/en/products/1610-0202', summary: 'A white countertop basin with a rectangular form. A starting point for your bathroom specification.', dimensions: '555 × 395 × 180 mm', evidence: 'Product page' },
  { id: 'deante-agawa-tall', brand: 'DEANTE', name: 'AGAWA Washbasin Tap, Tall', category: 'taps', image: '/images/showroom/products/agawa-tall.webp', source: 'https://deante.net/washbasin-taps/22-agawa-washbasin-tap-tall.html', summary: 'The tall washbasin tap listed in the AGAWA range on the supplied DEANTE website. Confirm the exact specification with the manufacturer.', evidence: 'Brand homepage' },
  { id: 'lufly-1620-112', brand: 'LUFLY', name: 'Wall Hung Water Closet', code: '1620-112', category: 'toilets', image: '/images/showroom/products/1620-112.webp', source: 'https://lufly.tr/en/products/1620-112', summary: 'A white wall-hung water closet identified in the LUFLY catalogue. The supplied reference pack and current website differ on dimensions; confirm the current technical drawing before specifying.', evidence: 'Product page' },
  { id: 'deante-agawa', brand: 'DEANTE', name: 'AGAWA Washbasin Tap', category: 'taps', image: '/images/showroom/products/agawa.webp', source: 'https://deante.net/washbasin-taps/23-agawa-washbasin-tap.html', summary: 'A washbasin tap from the AGAWA range, listed on the supplied DEANTE homepage. The image shown here is a close-up detail from its product listing, not a complete technical view.', evidence: 'Brand homepage' },
];

export function selectReferences(brand: BrandFilter, category: CategoryId): readonly ProductReference[] {
  return PRODUCT_REFERENCES.filter(product => (brand === 'All' || product.brand === brand) && (category === 'all' || product.category === category));
}
