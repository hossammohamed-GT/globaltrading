# Homepage Experience — Frontend-First Design Brief

| Field | Value |
|---|---|
| Status | Complete static homepage narrative now authorized; current implementation and remaining production gates linked in section 8 |
| Authority | Latest project-owner instruction |
| Current visual source | Direction 08: exact 01 light / 06 dark, with the explicitly requested source-01 architectural illustration |
| Scope | Homepage frontend prototype with static product/sample data; backend connection later |

## 1. Current Owner Instruction
Create the initial homepage as a frontend-only design stage, including static products, to finish and review the design before backend integration. High fidelity to the experiential quality and connected presentation of the supplied reference websites is a primary priority. This explicitly permits the homepage frontend prototype despite the earlier general application-code gate; it is not approval of the entire SRS, other production modules, backend work, database changes, or full-site implementation.

No application code is introduced by this brief. The exact homepage narrative, lead reference sequence, assets and first interactive proof remain to be agreed.

## 2. Reference Evidence and Fidelity Boundary
Active Theory remains the previously identified leading experience reference, with Unseen and the supplied immersive/product websites as supporting references. The existing research register explicitly records incomplete live visual/interaction review, including failed retrievals. Do not claim current camera paths, transitions, shaders, timings or device performance were observed when they were not.

Before judging reference fidelity, identify an exact page/sequence and capture an owner-supplied recording or an accessible, actually observed sequence, including viewport/input context. Convert it into a storyboard and motion notes. Seek original Global Trading expression at comparable quality; do not promise pixel-identical reproduction, copy proprietary assets/code, or equate a matching palette with a matching experience.

## 3. Proposed Production Path — For Discussion
1. Reference sequence breakdown: persistent motif, navigation, scene changes, scroll/camera relationship, text choreography, interruption and mobile/reduced-motion behavior.
2. Homepage storyboard: proposed hero, connected brand/product discovery, featured products/material story, sectors/projects and inquiry route. These sections are proposals, not an approved fixed layout.
3. Asset plan: supplied logo, permitted exact source-01 drawing, licensed/authorized product cutouts, finish imagery, project photography, font decisions and any optional 3D/video requirements.
4. Build a small interactive proof of the opening and one connected transition, with a desktop and touch/mobile treatment. Review the quality before extending the entire homepage.
5. Extend the approved visual language to remaining homepage sections and static interaction states; review both modes and realistic product content.
6. Only after separate backend authorization, replace the static data adapter with the approved API integration without redesigning presentation or changing product identity semantics.

## 4. Frontend and Data Boundaries
- Use the existing Angular frontend rather than introducing a second production stack. Rendering/indexing details require a deliberate decision; existing SSR scaffold does not authorize a production Node server. Frontend builds run outside production and must produce deployable static assets under the existing hosting constraint.
- Keep typed static product fixtures behind a small replaceable data boundary. Do not simulate successful payment, send inquiries, call a live backend or expose credentials. No stock badges, delivery guarantees, fabricated product performance or invented project claims.
- Preserve English/LTR, both current source palettes and the background-grid prohibition. The requested foreground architectural drawing is allowed; it is not permission for patterned background squares.
- A real-time 3D option may be evaluated with an appropriate browser rendering library; scroll/motion tooling is not yet selected. CSS/SVG motion or pre-rendered media may be better for individual sections. Do not install a full effects stack before deciding what the experience actually needs.

## 5. Assets, Capability and Review Needs
Code can implement custom frontend structure, scene transitions, interactive controls, scroll-linked sequences, responsive behavior, progressive loading, theme mapping, and accessible fallbacks. Integrating supplied optimized 3D models, animations or video is feasible; producing studio-grade custom models, product-accurate UV/material work, cinematic renders, sound design and original licensed photography is a separate asset-production task, not guaranteed by frontend code or a generated placeholder.

AI-generated images may support exploratory art direction but are not manufacturer-accurate product evidence or an exact substitute for rigged, production-ready 3D assets. Assets must be authorized and technically accurate where they represent actual catalog products. Physical-device comfort, all-browser fidelity and universal smoothness cannot be guaranteed from a headless preview; representative device/network tests are necessary.

## 6. Pending Creative Inputs
- Exact lead-reference page/sequence or short recording, rather than another general reference-site list.
- Initial hero direction: animate the supplied source-01 illustration, develop a product-focused scene, or combine brand introduction with a featured product transition.
- Available authorized product/project imagery and any existing 3D models/video; whether missing production assets will initially be clearly identified placeholders or supplied before final-quality review.

The full homepage composition, motion engine, 3D requirement, asset commissions, performance targets and final implementation acceptance are not approved by this planning record.

## 7. Subsequent Cinematic Entry Brief
The owner specifically selects Lando Norris as the cinematic logo-entry reference, with a preference for an even more cinematic result if feasible. [Proposed entry and connected homepage storyboard](homepage-cinematic-storyboard.md) separates this confirmed ambition from proposed scene/timing/scroll choices. Active Theory remains the continuity reference. The owner permits component reuse; source licenses/permissions and attribution must still be respected. No application code or animation-engine selection is introduced by recording this proposal.

## 8. Latest Owner Approval — Complete Homepage Prototype

Following review of the cinematic entry, the owner approved the proposed homepage narrative and requested the complete homepage implementation. The authorized prototype now includes the architectural hero, connected first-scroll detail, material/product-world discovery, LUFLY/DEANTE discovery, static selection and project closing. This supersedes earlier pending-narrative and entry-only restrictions for this bounded frontend stage, not the full SRS or backend gate.

See [current homepage implementation and verification](../architecture/homepage-prototype.md) and [asset representation boundaries](../design/homepage-asset-register.md). Final marketing content, manufacturer imagery, live product data, production contact submission, SEO and broader modules remain separate review/integration decisions.
