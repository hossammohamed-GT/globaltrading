# Manufacturer Sources — Homepage Content Review

> **Subsequent implementation:** the owner commissioned the homepage revision after this review. Current selected products, local asset provenance, source conflicts and verification are documented in [Product-Led Homepage](../architecture/product-led-homepage.md). The no-asset-import wording below describes the review stage, not the later implemented prototype.

## Owner-provided sources

The owner supplied both URLs to ground the product-led homepage correction:

- LUFLY: <http://lufly.tr/> — fetched destination <https://lufly.tr/en/>.
- DEANTE: <https://deante.net/>.

This resolves the missing-source-URL issue recorded in the preceding correction brief. The names, category labels and product examples below come from retrieved page content, not inferred from similarly named search results, a database import or conceptual 3D objects.

## Method and limits

Retrieved the two homepages, LUFLY's product index and filtered washbasin results, and two LUFLY product pages. This is a content/taxonomy review, not a claim of visually auditing live site motion, a 3D engine, mobile performance or manufacturer certification. Direct DEANTE category and product-page requests failed; its homepage does expose product names, image references and links. Consequently DEANTE examples below have homepage-level evidence only, not independently inspected technical detail pages.

Unrelated similarly named GitHub/search results are not substituted for these owner-designated sources. No third-party implementation code, database or website assets were imported into the application. Public visibility alone does not establish asset-republication rights. Manufacturer-image selection, local optimization and publication permission remain distinct from confirming a source URL.

## Confirmed category structure

### LUFLY

Sources: <https://lufly.tr/en/products> and <https://lufly.tr/en/products?category=bathroom.sanitary-ware.wash-basins>.

- Bathroom: Sanitary Ware, Mixers, Accessories and Angle Valves.
- Sanitary Ware: Toilets, Wash Basins, Bidets, Urinals, Squatting Pans, Cisterns, Ceramic Accessories, Shower Trays and Bathtubs.
- Mixers: Basin Mixers, Shower Mixers, Bath Mixers, Concealed Mixers, Thermostatic Mixers and Special Mixers.
- Kitchen: sinks and kitchen mixers, including pull-out and single-handle groupings.
- Kids: sanitaryware and mixers, including children's toilets and washbasins.
- Accessibility: accessible sanitaryware, grab bars/supports and accessible accessories.
- Additional retrieved groups include mirrors and drains.

The website's item/category counts are source-site counts, not Global Trading inventory or a reviewed Global Trading catalogue total. Do not put those figures into stock badges or imply all listed items are locally supplied.

### DEANTE

Source: <https://deante.net/>.

The homepage presents Washbasin Taps, Shower Mixers (displayed there as “Showers Mixers”), Bath Mixers, Bidet Taps, and Bathroom Tap & Mixer Sets. Its main banners identify ARNIKA and ALPINIA washbasin taps. Do not assume LUFLY's complete taxonomy applies to DEANTE, or infer that these five categories exhaust DEANTE's range.

## Verified product-reference candidates

| Brand | Exact observed identity | Source | Evidence boundary |
|---|---|---|---|
| LUFLY | Above Counter Wash Basin — `1610-0202` | <https://lufly.tr/en/products/1610-0202> | Detail page retrieved; identifies white finish and dimensions 555 × 395 × 180 mm |
| LUFLY | Ceramic Washbasin — `1610-0051` | <https://lufly.tr/en/products/1610-0051> | Detail page retrieved; identifies white finish and dimensions 505 × 365 × 125 mm |
| LUFLY | Basin Mixer – Single Handle — `1654-1001RG` | Linked in related products on both retrieved LUFLY product pages | Related-product identity only; standalone detail page not reviewed |
| DEANTE | AGAWA Washbasin Tap, Tall | <https://deante.net/washbasin-taps/22-agawa-washbasin-tap-tall.html> | Name/link exposed on homepage; detail fetch failed. URL number 22 is not a verified manufacturer SKU |
| DEANTE | AGAWA Washbasin Tap | <https://deante.net/washbasin-taps/23-agawa-washbasin-tap.html> | Name/link exposed on homepage; detail fetch failed. URL number 23 is not a verified manufacturer SKU |
| DEANTE | ALPINIA Washbasin Tap | <https://deante.net/washbasin-taps/26-alpinia-washbasin-tap.html> | Name/link exposed on homepage; standalone details not reviewed |

These are reference candidates for a curated homepage selection, not product import approval, source integration, a live offer or confirmation of current local availability. Products outside the inspected sample require their own source evidence before publication.

## Content not to carry across

- LUFLY's homepage contains warranty durations, water-saving percentages, testing/load, antibacterial and international-dispatch claims. These are source marketing statements, not verified Global Trading guarantees. Warranty durations also vary between visible homepage sections. Do not replicate them as Global Trading policy.
- A related LUFLY stainless washbasin listing contains differing steel-grade wording between its description and structured material field. Do not silently select one or extrapolate it across other products.
- DEANTE's homepage includes PLN prices, sale/cart controls and placeholder “Lorem ipsum” copy. Do not copy the template, advertise those prices as Global Trading prices, invent USD conversions or imply an operational checkout.
- Source image URLs are not evidence of accurate 3D geometry. Existing procedural concepts must never be relabelled as AGAWA, ARNIKA, ALPINIA or a LUFLY model.
- Neither site's published product status establishes stock, delivery timing, local supply commitments, exclusivity or payment readiness for Global Trading.

## Consequences for the homepage correction

Use the Global Trading company profile for the company-level offering and audience, and the owner-designated brand sources for brand/category/product identities. Build a small intelligible cross-brand discovery layer rather than reproduce either manufacturer's full taxonomy. A category may map to different native names for each brand; maintain the source labels and source link alongside any normalized navigation label.

The intended homepage sequence remains: clear company offering and discovery actions; distinctive LUFLY/DEANTE introductions; browsable categories; a curated source-grounded product selection; wider Global Trading solution areas; a project-oriented closing. Preserve spatial continuity while giving product information more space and priority than the rejected abstract demonstration.

The source review is complete to the evidence limits above. The product-led visual rebuild, asset approvals, runtime integration and visual acceptance are not completed by this document.
