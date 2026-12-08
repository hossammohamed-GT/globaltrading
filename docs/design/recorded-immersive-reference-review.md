# Owner-Recorded Immersive References — Visual Feasibility Review

> **Latest owner direction:** the owner subsequently selected `2026-12-08 11-46-40.mp4` specifically, rejected the procedural scene and fractured-logo opening, and selected a supplied architectural-glass image as the identity. See [Architectural Glass Design System](architectural-glass-system.md). Earlier conclusions below are assessment history, not proof of the reference engine or a requirement to retain Three.js.

> **Subsequent owner decision:** after this assessment the owner explicitly commissioned the proposed connected 3D direction for the **homepage only**. The review-only authorization statements below describe the assessment stage; current implementation authority and evidence are recorded in [Connected 3D Homepage](../architecture/immersive-homepage-prototype.md). No wider public-site implementation is authorized.


## Evidence and method

The owner supplied the Drive folder **Global Trading – 3D & Immersive Website Design References** for review. Nine video files were listed, all 1280 × 720. Seven distinct recordings were downloaded for analysis. Two duplicate pairs were verified through matching Drive MD5 checksums, not merely filenames: the two `11-52-27` files, and `12-00-56` / `12-00-56 (1)`.

Visual inspection used decoded sequential frames across each recording at approximately two-second intervals, with closer half-second sampling of selected transitions. This is recorded visual evidence, not live interaction testing, audio review, frame-by-frame playback, source-code inspection or device-performance benchmarking. Time ranges below are approximate positions inside the clips, not website choreography durations. Recording filenames are retained verbatim and are not assertions of the current review date.

Raw recordings and extracted frame sheets are review-only cache material. Do not deploy them as site assets or commit them to Git. Reference access conveys no license to copy proprietary geometry, textures, shaders or code.

## Observations and transferable principles

| Recording | Visible reference | Recorded visual evidence | Proposed transfer, not copied artwork |
|---|---|---|---|
| `2026-12-08 11-46-40.mp4` — 32.23 s | Unseen | Pink architectural setting with arches, stairs, water/reflections and a sphere; typography layered over the setting. Around 13–15 s the composition distorts/reframes into a light project-gallery setting retaining architectural cues. Later, a pink contact setting and a dark wireframe-globe presentation appear. | A recognizable architectural language can persist across hero, discovery and contact. Not all information must become 3D geometry to maintain the world's continuity. Exact distortion/reflection implementation is not established by the recording. |
| `2026-12-08 11-52-27.mp4` — 22.93 s | Active Theory, identified by visible content | Dark spatial presentation, iridescent emblem/vertical sculptural motif, particle-like details and project panels positioned at different apparent depths/orientations. Across approximately 2–6 s the title/emblem composition gives way to the spatial project display; subsequent project panels change relative position while the central visual language persists. | Persistent spatial identity and choreography of content within the world, rather than disconnected scrolling image sections. The recording alone cannot prove whether apparent motion comes from camera, objects, media or a combination. |
| `2026-12-08 11-56-50.mp4` — 9.67 s | Dogstudio | Large dog sculpture changes framing/orientation relative to text and surrounding fragments/leaves through the short clip; the same hero subject recurs behind different information. | A single authored hero object can anchor several content states. Complexity is concentrated in one high-quality asset, lighting and framing rather than many unrelated effects. |
| `2026-12-08 12-00-56.mp4` — 23.90 s | Igloo | Grey landscape and block-built igloo; detached/reassembling blocks, changing viewpoint, isolated material-like objects, luminous circular forms and a particle-like sculpture on a display platform. Approximately 7–13 s shows the igloo/landscape composition transitioning through floating material forms toward a luminous ring. | Strongest transformation/assembly reference in the supplied set. Object continuity, spatial transitions and material contrast can connect chapters. Particle simulation, physics and shader techniques remain implementation hypotheses, not verified internals. |
| `2026-12-08 12-08-12.mp4` — 14.50 s | Apple AirPods Pro | Product close-up, concentric visual tunnel and a human figure; subsequent closer-look and feature text. Some lower visuals appear incompletely rendered/placeholder-like in the recording. | Product-scale choreography and a readable explanatory layer. Do not describe the recording as proof that the entire site uses real-time 3D; video, rendered frame sequences and WebGL cannot reliably be distinguished from these frames alone. |
| `2026-12-08 12-09-26.mp4` — 33.97 s | Lando Norris | Portrait with helmet components separating/reforming, typography/editorial scenes, two-way on/off-track choice and a helmet-gallery layout. Several gallery slots remain visually empty in the captured portion. | Authored component assembly and a transition from flagship identity to understandable discovery. The recorded excerpt does not capture the previously discussed opening logo/loader sequence, so it cannot validate that sequence's actual timing. |
| `2026-12-08 12-14-54.mp4` — 27.87 s | Waaark / wrk | Pastel opening, small isometric illustrated world, split work/vision/studio composition, oversized W, layered website previews and a turquoise contact scene. | Spatially coherent layout transitions and disciplined color/type rhythm. It is not evidence that every visible scene is a live 3D environment; some treatment may be illustration or compositing. |

## Feasibility conclusion

An original Global Trading public experience using a persistent real-time 3D world, authored camera/object transitions, material-focused product discovery and semantic HTML content is technically feasible within Angular and browser-only static production hosting. This conclusion is about implementation capability and a proposed architecture, not a promise of identical reference-site fidelity, cost, delivery time or performance on all devices.

A suitable proposed stack is Angular for application/state/navigation, Three.js/WebGL for the persistent scene, a coordinated animation timeline for camera/objects/UI, and optimized GLB/glTF assets with compressed geometry/textures where appropriate. These are candidate choices, not conclusions about the reference sites' technology and not installed or implemented by this review.

The best-fit proposed synthesis is:

1. **Unseen:** architectural atmosphere and connected settings appropriate to Global Trading's material/fixture context.
2. **Active Theory:** persistent-world content discovery and navigation continuity.
3. **Igloo:** selective assembly/material transformation as memorable chapter transitions.
4. **Apple / Lando:** authored close-up/product assembly plus a clear route to useful product information.

Do not combine all visual styles literally or import reference colors over the controlled 01-light/06-dark pairing. Do not fall back to the rejected image-card homepage as the claimed fulfillment of this direction.

## Production realities and acceptance proof

- Code alone does not supply product-accurate models, UVs, materials, reflections, lighting art direction or polished camera choreography. An original procedural concept world can prove continuity; manufacturer-accurate LUFLY/DEANTE representations need authorized models or an agreed modeling/asset-production path.
- A video recording cannot establish load payload, source assets, graphics engine, frame time, input-to-motion mapping, accessible alternatives or mobile behavior. Those require implementation experiments and representative device/network testing.
- Real-time water, transmission/refraction, reflections, shadows, depth of field and dense particles compete for GPU budget. Select effects intentionally, bound pixel ratio and resource use, load progressively, handle context loss, and provide lower-cost/reduced-motion/no-WebGL paths without misrepresenting quality equivalence.
- A 3D public journey still needs selectable text, keyboard navigation, accessible controls, direct links and readable product/technical information. Catalog actions must not depend on a difficult camera gesture.
- Current authorization is reference review and feasibility assessment. Do not silently rebuild the application in response to this analysis.
- If implementation is commissioned next, demonstrate one genuinely connected spatial slice first: entry into an authored architectural world, approach to a concept fixture, material/detail presentation and a return/brand transition without a scene reset. Review art quality, continuity, truthful identity and measured device behavior before expanding the world across the public site.

The prior frontend prototype remains unaccepted as the desired creative result. Existing brand colors, English/LTR, static-production/no-Node requirement, asset rights and backend/SRS boundaries remain in force.
