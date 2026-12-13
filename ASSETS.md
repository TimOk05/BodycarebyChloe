# Images, type and motion

The Instagram screenshots supplied by Tim were used as brand references. The two circles and bows in the website mark are a CSS interpretation of the mark shown there. The favicon uses the same geometry. Instagram posts, studio photos and client treatment results are excluded from the demo.

- `docs/assets/portrait.webp` and `portrait-small.webp` are responsive versions of a model portrait made for the concept, labelled “Illustrative photography” on the page.
- `docs/assets/wax.webp` is an editorial still life made for the concept. It appears as a framed detail on the first screen and as a larger crop beside first-visit questions.
- Images were generated with built-in ImageGen and resized and encoded as WebP with FFmpeg. The original PNGs are retained in the generated-image directory for this chat.
- Instrument Serif and Manrope are self-hosted under SIL OFL 1.1. The font files and the unmodified licences are in `docs/assets/fonts/`. Sources are [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) and [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope).

The reveal adapts the interactive compositing example on [MDN](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation). The canvas composites an independently drawn curved path with `destination-out` over a monochrome copy. The original image remains below the layer. The photographed skin is never deformed. No MDN sample code or assets are included. The example was viewed in Chromium, and the implementation uses the native Canvas API.

## Image prompts

**Portrait**

> Use case: photorealistic-natural. Generate one bold luxury independent UK beauty editorial portrait for a body care specialist website. Portrait 4:5 or 2:3. A stylish adult woman with deep chestnut skin, dark hair pulled up very neatly, both shoulders covered by a warm ivory ribbed tank top with broad straps. Fashion beauty portrait, calm and self-assured. Head upright, her eyes gently closed, chin lifted very slightly, three-quarter face looking towards the upper left. Frame from top of hair to chest, face around x=58%, shoulders in lower half. Bare apart from tiny gold ear studs. Natural visible skin and brows, raw film texture, soft but directional late afternoon sunlight, cream clay plaster studio wall behind with broad curved shadow on far right, warm coffee and cream palette. Strong realistic professional photography and restrained tonal grading. Leave room around top of head so the crop can adapt to a wide-ish portrait. No text, no logos, no borders. Model, not practitioner. One photograph only.

**Wax still life**

> Use case: photorealistic-natural. One portrait editorial still life for a British independent body care specialist's website. An amber ribbon of thick smooth translucent honey-coloured depilatory wax flowing off a short flat wooden waxing spatula towards a small low stoneware dish of wax, one folded ivory cotton towel, raking late-afternoon sunlight and soft shadows on warm plum-brown clay surface. Rich restrained warm palette, analog film grain, modern cosmetics art direction with captivating small surface details, photographed with an 85mm lens, close but readable. Elegant asymmetrical high angle framing, portrait orientation 4:5. Honest materials. No labels, graphics, logo or text. No body parts. Object study, not a treatment in progress.
