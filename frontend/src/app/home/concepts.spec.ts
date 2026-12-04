import { PRODUCT_CONCEPTS } from './concepts';

describe('Editorial concept fixtures', () => {
  it('has unique, explicitly non-catalog identities', () => {
    expect(new Set(PRODUCT_CONCEPTS.map(item => item.id)).size).toBe(PRODUCT_CONCEPTS.length);
    expect(PRODUCT_CONCEPTS.every(item => item.id.startsWith('concept-'))).toBe(true);
  });

  it('does not invent manufacturer links, stock, prices or technical specifications', () => {
    for (const concept of PRODUCT_CONCEPTS) {
      expect(concept).not.toHaveProperty('brand');
      expect(concept).not.toHaveProperty('price');
      expect(concept).not.toHaveProperty('stock');
      expect(concept).not.toHaveProperty('sku');
      expect(concept.description.length).toBeGreaterThan(40);
    }
  });
});
