---
name: Secure Drive Professional Identity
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
  on-surface-variant: '#44474f'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#747780'
  outline-variant: '#c4c6d0'
  surface-tint: '#465e8b'
  primary: '#000a1f'
  on-primary: '#ffffff'
  primary-container: '#00204a'
  on-primary-container: '#7189b8'
  inverse-primary: '#aec7fa'
  secondary: '#0054cd'
  on-secondary: '#ffffff'
  secondary-container: '#316ee9'
  on-secondary-container: '#fefcff'
  tertiary: '#000d13'
  on-tertiary: '#ffffff'
  tertiary-container: '#002532'
  on-tertiary-container: '#4991b0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#aec7fa'
  on-primary-fixed: '#001b3f'
  on-primary-fixed-variant: '#2e4772'
  secondary-fixed: '#dae2ff'
  secondary-fixed-dim: '#b2c5ff'
  on-secondary-fixed: '#001847'
  on-secondary-fixed-variant: '#0040a1'
  tertiary-fixed: '#bee9ff'
  tertiary-fixed-dim: '#8ad0f1'
  on-tertiary-fixed: '#001f2a'
  on-tertiary-fixed-variant: '#004d65'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  status-safe: '#10B981'
  status-alert: '#EF4444'
  status-warning: '#F59E0B'
  road-navy: '#001B3D'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The visual identity of the design system is anchored in **Corporate Modernism**, prioritizing reliability, safety, and technological precision. Designed for a fleet surveillance and telematics leader, the UI evokes a sense of "watchful security" through a structured, high-trust aesthetic.

The style leverages a **Minimalist** foundation with **High-Contrast** functional elements. It avoids unnecessary decoration, focusing instead on data clarity and operational efficiency. The emotional response is one of calm authority—reassuring fleet operators that their assets are being monitored by a sophisticated, "intelligent" system. Key visual drivers include generous whitespace, a strict geometric grid, and a purposeful use of the navy and blue palette to signal professionalism and stability.

## Colors

The color strategy is derived directly from the brand’s logo to reinforce recognition and trust. 

- **Primary (Navy):** Used for navigation, headers, and primary actions to establish an authoritative foundation.
- **Secondary (Bright Blue):** Used for interactive elements, highlights, and "active" states, representing the technological energy of AI and telematics.
- **Tertiary (Light Blue):** Utilized for subtle backgrounds, secondary icons, and data visualization accents.
- **Neutral:** A range of clean grays and off-whites that ensure the interface remains airy and content-focused.

Functional status colors (Red, Amber, Green) are critical for surveillance alerts and should be used with high saturation to ensure immediate visibility against the corporate navy backdrop.

## Typography

**Inter** has been selected for its exceptional legibility and neutral, technical character. It scales perfectly from dense data dashboards to marketing headlines.

- **Headlines:** Use Semi-Bold weights to project strength. For larger displays, a slight negative letter-spacing enhances the "premium" corporate feel.
- **Body Text:** Standard weights are used for readability. Line heights are kept generous (1.5x) to prevent fatigue during long periods of data monitoring.
- **Labels:** Small, uppercase labels with increased letter-spacing are used for categories (e.g., "TRUCK," "TAXI," "BUS") to create a clear information hierarchy.

## Layout & Spacing

The design system utilizes a **Fixed Grid** model for marketing pages and a **Fluid Content** model for dashboard/solution views.

- **Grid:** A 12-column system is used on desktop to organize complex product information. 
- **Rhythm:** An 8px linear scale governs all padding and margins. This mathematical consistency mirrors the precision of the brand's ADAS (Advanced Driver Assistance Systems).
- **Adaptation:**
    - **Desktop:** Wide margins (48px) and centered containers create a focused, professional reading experience.
    - **Tablet:** Gutters compress to 16px; content stacks from 3 columns to 2.
    - **Mobile:** Single-column layout with 16px horizontal margins. Headlines downscale to maintain hierarchy without overwhelming the viewport.

## Elevation & Depth

To maintain a clean and modern appearance, this design system uses **Tonal Layering** supplemented by **Low-Contrast Outlines**.

- **Surfaces:** Depth is created by varying the lightness of the background. Primary content sits on pure white, while secondary panels or sidebars use a subtle neutral tint (#F8F9FA).
- **Elevation:** Shadows are used sparingly. When necessary, they are "Ambient Shadows"—highly diffused, low-opacity (10-15%) navy-tinted blurs that make cards appear to float slightly above the surface rather than casting a heavy, traditional shadow.
- **Focus:** Interactive elements like active input fields use a 2px secondary blue outline rather than a shadow to indicate focus, reinforcing the technical and precise nature of the software.

## Shapes

The shape language is **Soft (0.25rem)**. This subtle rounding removes the "aggression" of sharp corners—making the brand feel more approachable—while remaining sufficiently structured to feel corporate and professional.

- **Standard Elements:** Buttons, inputs, and small cards use the 4px base radius.
- **Containers:** Large solution cards or content sections use **rounded-lg (8px)** to create a distinct visual container.
- **Icons:** Should follow a "Line-Art" style with consistent 2px stroke weights and slightly rounded terminals to match the UI's geometry.

## Components

- **Buttons:** Primary buttons are solid Navy (#00204A) with white text. Secondary buttons use a Navy outline with a transparent background. Hover states should utilize the Secondary Blue (#0056D2) to show "active" energy.
- **Cards:** Used to present "Solutions" (Truck, Taxi, Bus). Cards should have a 1px border (#E5E7EB) and no shadow in their default state, gaining a soft navy shadow on hover.
- **Input Fields:** High-clarity inputs with persistent labels. Use the primary navy for labels and a light gray border. Error states must use the "status-alert" red for both border and helper text.
- **Chips/Badges:** Small, rounded badges used to indicate status (e.g., "AI Powered," "Live"). Use tertiary blue backgrounds with navy text for high legibility without the visual weight of a button.
- **Lists:** Data-heavy lists should use alternating row stripes (Zebra striping) in very faint gray to aid horizontal eye tracking across telematics data points.