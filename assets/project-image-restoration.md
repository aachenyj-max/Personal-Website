# Project image restoration

Original page artwork: `project-reference.png`, 1448 × 848 pixels.
Original character region: approximately 330 × 260 pixels.
Original laptop crop: 734 × 510 pixels, rectangle (590, 108, 734, 510).

The page previously allowed the original bitmap to grow beyond its native dimensions. At high device pixel ratios the effective image resolution is also below the display's device-pixel resolution. Neither PNG compression nor CSS aspect-ratio distortion is the current cause.

The built-in image generation tool produced `project-laptop-hd.png` at 1506 × 1045 pixels. It is a generated restoration, not the original design export; tiny details may differ. The crop is positioned at the original normalized coordinates. A clip-path notch preserves the original boy's raised hand. The page now caps the artwork at 1448 CSS pixels wide and scales down proportionally.

The generated character candidate was rejected because it changed facial details and stroke style. The original character remains. Its source detail is still limited; an original high resolution illustration would be needed for exact fidelity at larger sizes.

## Final adopted prompt

Conservative super-resolution restoration of supplied 734x510 image crop, same 367:255 aspect ratio, highest available resolution ideally 2202x1530. Exact image reproduction: preserve exact normalized positions, margins, thin realistic black laptop bezel, silver metallic base reflections, drop shadow, photorealistic materials. Preserve the tiny partial hand at bottom left and partial bird at right, do not remove them. Keep screen white and all typography, tasks, sun drawing, circles and five bottom icons identical. Verbatim text: Good morning. / Alex / Focus / Meditate / Drink Water / Read / Plan the day. Restore edge clarity and fine realistic metallic details, do not stylize or redesign. No new details or extra elements. Exact framing is essential because this is a drop-in high resolution replacement for the source crop. White background.

## Verification

Source and output dimensions were read from the actual PNG files. Both image-generation outputs were inspected visually. The page markup and image references were checked. Browser rendering was not verified in this turn: the current page uses a file URL, which the browser automation policy disallows.
