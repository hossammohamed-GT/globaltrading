export type ConceptCategory = 'Mixers' | 'Showers' | 'Spaces';
export interface ProductConcept {
  readonly id: string;
  readonly name: string;
  readonly category: ConceptCategory;
  readonly image: string;
  readonly alt: string;
  readonly description: string;
}

// Editorial fixtures, not SKU records or manufacturer specifications.
export const PRODUCT_CONCEPTS: readonly ProductConcept[] = [
  { id: 'concept-01', name: 'The considered mixer', category: 'Mixers', image: 'material-detail',
    alt: 'Unbranded concept brushed-metal basin mixer on limestone',
    description: 'A study in clean lines, tactile metal and quiet presence. Use this visual direction as a starting point for discussing your project.' },
  { id: 'concept-02', name: 'A quieter daily ritual', category: 'Showers', image: 'shower-scene',
    alt: 'Unbranded concept dark shower fittings in a limestone niche',
    description: 'A concept pairing dark fittings with warm architectural surfaces. The image communicates a mood, not a verified shower system or specification.' },
  { id: 'concept-03', name: 'The complete perspective', category: 'Spaces', image: 'architectural-scene',
    alt: 'Concept sunlit architectural washroom with a monolithic limestone vanity',
    description: 'A complete-space mood study connecting light, material and fittings. This is not a completed Global Trading project or a product bundle.' },
];
