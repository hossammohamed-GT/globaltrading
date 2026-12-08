import { PRODUCT_REFERENCES, SHOWROOM_CATEGORIES, selectReferences } from './showroom-data';

describe('Curated showroom references', () => {
  it('keeps stable unique identities, local media and manufacturer sources', () => {
    expect(new Set(PRODUCT_REFERENCES.map(product => product.id)).size).toBe(PRODUCT_REFERENCES.length);
    for (const product of PRODUCT_REFERENCES) {
      expect(product.image.startsWith('/images/showroom/products/')).toBe(true);
      expect(new URL(product.source).hostname).toBe(product.brand === 'LUFLY' ? 'lufly.tr' : 'deante.net');
      expect(SHOWROOM_CATEGORIES.some(category => category.id === product.category)).toBe(true);
    }
  });

  it('intersects brand and category without manufacturing empty results', () => {
    expect(selectReferences('All', 'all')).toHaveLength(4);
    expect(selectReferences('LUFLY', 'all')).toHaveLength(2);
    expect(selectReferences('DEANTE', 'taps')).toHaveLength(2);
    expect(selectReferences('DEANTE', 'basins')).toHaveLength(0);
    expect(selectReferences('All', 'kitchen')).toHaveLength(0);
    expect(selectReferences('All', 'toilets')[0].code).toBe('1620-112');
  });

  it('does not confuse website IDs with manufacturer codes or commercial facts', () => {
    expect(PRODUCT_REFERENCES.filter(product => product.brand === 'DEANTE').every(product => !product.code)).toBe(true);
    for (const product of PRODUCT_REFERENCES) {
      expect(product).not.toHaveProperty('price');
      expect(product).not.toHaveProperty('stock');
      expect(product).not.toHaveProperty('deliveryDays');
    }
  });
});
