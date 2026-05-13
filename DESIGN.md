---
name: Yasu River Stewardship System
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#404943'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#707973'
  outline-variant: '#bfc9c1'
  surface-tint: '#2c694e'
  primary: '#0f5238'
  on-primary: '#ffffff'
  primary-container: '#2d6a4f'
  on-primary-container: '#a8e7c5'
  inverse-primary: '#95d4b3'
  secondary: '#006878'
  on-secondary: '#ffffff'
  secondary-container: '#69e5ff'
  on-secondary-container: '#006575'
  tertiary: '#0d5237'
  on-tertiary: '#ffffff'
  tertiary-container: '#2c6a4e'
  on-tertiary-container: '#a7e7c4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b1f0ce'
  primary-fixed-dim: '#95d4b3'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#0e5138'
  secondary-fixed: '#a7edff'
  secondary-fixed-dim: '#58d6f1'
  on-secondary-fixed: '#001f25'
  on-secondary-fixed-variant: '#004e5b'
  tertiary-fixed: '#b0f1cc'
  tertiary-fixed-dim: '#94d4b1'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#0c5136'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Noto Sans JP
    fontSize: 42px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Sans JP
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.4'
  headline-md:
    fontFamily: Noto Sans JP
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.5'
  body-lg:
    fontFamily: Noto Sans JP
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.8'
  body-md:
    fontFamily: Noto Sans JP
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.7'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Noto Sans JP
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1120px
  gutter: 24px
---

## Brand & Style

This design system is crafted to represent the "滋賀 野洲川の水源を考える会" (Committee for Thinking about the Headwaters of the Yasu River). The brand personality is rooted in **environmental stewardship, community trust, and ecological clarity**. It seeks to evoke an emotional response of peace, urgency without alarmism, and a deep connection to the local landscape.

The chosen style is **Modern Corporate with an Organic Lean**. It prioritizes extreme legibility for a diverse age demographic while utilizing soft textures, subtle gradients, and generous whitespace to mimic the "transparency" of clean water. The interface avoids harsh technicality, opting instead for a friendly, approachable aesthetic that feels like a natural extension of the Shiga prefecture's landscape.

## Colors

The color palette is inspired by the transition from deep forest headwaters to the shimmering surface of the Yasu River.

- **Forest Green (#2d6a4f):** The primary anchor, representing the dense vegetation and the source of life. Used for primary actions, headings, and key brand elements.
- **River Blue (#48cae4):** Representing transparency and the flowing river. This is used for secondary accents, links, and illustrative highlights to provide a "breathable" feel.
- **Lush Mint (#95d5b2):** A tertiary green used for softer backgrounds, success states, or decorative iconography.
- **Pure White & Slate Gray:** The neutral base ensures high contrast for readability, maintaining a sense of "cleanliness" and organizational integrity.

The system uses a **Light Mode** default to maximize the feeling of openness and sunshine, reflecting the outdoor nature of the organization's activities.

## Typography

Typography is the core of this design system, optimized for Japanese readability. 

- **Primary Typeface:** **Noto Sans JP** is used for all main content. Its balanced weight distribution ensures that complex kanji remain legible even at smaller sizes or on mobile screens.
- **Accent Typeface:** **Plus Jakarta Sans** is used for alphanumeric labels, dates, and English subtitles. Its modern, geometric curves add a "friendly tech" vibe that keeps the organization looking contemporary.

**Hierarchy Rules:**
- Use **Bold (700)** for all Japanese headings to provide clear structural signposts.
- Maintain a generous **line-height (1.7 - 1.8)** for body text to reduce cognitive load during long-form reading about environmental issues.
- Headlines above 32px should scale down to 28px on mobile devices to prevent awkward line breaks in Japanese characters.

## Layout & Spacing

The layout philosophy follows a **Fixed-Width Centered Grid** for desktop to create a focused, editorial feel, transitioning to a **Fluid Grid** for mobile.

- **Grid:** A 12-column system is used for desktop (1120px max-width). Elements typically span 4, 6, or 12 columns.
- **Rhythm:** An 8px base unit (0.5rem) governs all spacing. Vertical rhythm is strictly enforced with `48px` (lg) or `80px` (xl) sections to ensure the "clean and airy" brand promise is met through whitespace.
- **Mobile Adaption:** Margins shrink to 20px on mobile, and multi-column card layouts reflow into a single-column vertical stack.

## Elevation & Depth

To maintain a sense of "transparency," this design system avoids heavy shadows. Depth is achieved through **Tonal Layers** and **Low-Contrast Outlines**.

- **Surface Tiers:** Backgrounds alternate between White (#FFFFFF) and Off-White/Pale Mint (#F1F8F5) to separate content sections without using borders.
- **Subtle Shadows:** For interactive cards, use a "Water Shadow"—an extremely soft, diffused shadow with a hint of River Blue tint (e.g., `box-shadow: 0 10px 30px rgba(45, 106, 79, 0.05)`).
- **Glassmorphism:** Navigation bars or overlay modals use a backdrop blur (12px) with 80% opacity white, mimicking the appearance of clear water over stone.

## Shapes

The shape language is organic and approachable. As requested, a **Round 8px** (0.5rem) standard is applied to all primary UI elements.

- **Primary Roundedness:** 8px for buttons, input fields, and standard cards.
- **Large Components:** Sections or large containers may use `rounded-xl` (24px) to feel more like smooth river stones.
- **Icons:** Icons should feature rounded caps and joins to match the soft aesthetic of the typography.

## Components

### Buttons
- **Primary:** Forest Green background with White text. 8px rounded corners. Includes a subtle hover state that shifts to a slightly lighter green.
- **Secondary:** White background with Forest Green border (1.5px) and River Blue text.
- **Text Link:** River Blue with a thin underline on hover, paired with a small chevron `>` for directional actions.

### Cards
- Used for "Activities" or "Blog Posts." 
- Features a White background, 8px border-radius, and a 1px soft border in #E0EAE5.
- Images inside cards should be clipped to the top 8px radius.

### Input Fields & Forms
- High-contrast labels in Noto Sans JP Bold.
- 8px rounded borders with a 1px stroke. Focus state uses a River Blue glow.

### Chips & Tags
- Used for categories (e.g., "Event," "Report").
- Pill-shaped (fully rounded) with a pale Forest Green background (#D8E2DC) and dark Forest Green text.

### Progress/Timeline
- For the "Activity History," use a vertical line in River Blue with Forest Green nodes to symbolize a flowing path or river.