# ClearShot AI Design Guidelines

## Design Approach

**Reference-Based Approach** drawing from leading image processing and SaaS tools:
- **Remove.bg**: Clean upload UI, clear before/after presentation, trust-building simplicity
- **Linear**: Professional typography hierarchy, restrained use of color, crisp component design
- **Stripe**: Minimalist layouts, strategic use of whitespace, subtle depth through shadows

**Design Principles:**
1. Trust through clarity - no unnecessary decoration
2. Process-focused hierarchy - guide users through upload → process → download flow
3. Visual satisfaction - celebrate the transformation with before/after reveals
4. Professional accessibility - tool for both casual users and professionals

## Typography

**Font Family**: Inter (Google Fonts) - modern, highly legible, professional
- Headings: Inter 600 (Semibold)
- Body: Inter 400 (Regular)
- UI Elements: Inter 500 (Medium)

**Scale:**
- Hero/H1: text-5xl md:text-6xl (48-60px), font-semibold
- H2 (Tool cards): text-3xl md:text-4xl, font-semibold
- H3 (Section headers): text-2xl, font-semibold
- Body: text-base (16px), line-height relaxed
- Small/Captions: text-sm (14px)
- Buttons: text-base, font-medium

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing (UI elements): p-2, p-4, gap-2, gap-4
- Component padding: p-6, p-8
- Section spacing: py-12, py-16, py-20
- Container margins: mx-4, mx-6, mx-8

**Grid System:**
- Container: max-w-7xl mx-auto px-4 md:px-6
- Tool cards grid: grid-cols-1 md:grid-cols-3 gap-6 md:gap-8
- Upload area: Single column, max-w-3xl mx-auto

## Core Components

### 1. Homepage Hero
- Height: min-h-[60vh] with centered content
- Logo: SVG text "ClearShot AI" with gradient accent (using #6C8CF5)
- Headline: Large, centered, two-line max
- Subheading: text-xl text-gray-600, centered below headline
- CTA: Primary button "Get Started" → scrolls to tool cards
- Background: Clean white with subtle gradient overlay (white to very light blue tint)

### 2. Tool Cards (3-column grid on desktop)
- Card structure: White background, rounded-2xl, shadow-lg hover:shadow-xl transition
- Padding: p-8
- Icon area: 64x64 rounded-xl background with #6C8CF5 tint, centered icon
- Title: text-2xl font-semibold, mt-6
- Description: text-gray-600, mt-4, 2-3 lines
- CTA Button: "Try Now" → full-width mt-6
- Tools:
  - Remove Background (eraser icon concept)
  - Remove Object (magic wand icon concept)
  - Enhance Photo (sparkles/stars icon concept)

### 3. Upload Interface
- Dropzone: Large rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50
- Dimensions: min-h-[400px] on desktop, min-h-[300px] on mobile
- Centered content: Upload icon (cloud upload), "Drag & drop or click to upload", file specs below
- Active state: border-blue-500 bg-blue-50 when dragging
- File picker button: Secondary style, mt-4
- Accepted formats badge: Small pill showing "JPG, PNG, WEBP • Max 25MB"

### 4. Before/After Slider
- Container: Full-width within max-w-4xl, aspect-ratio-video or square
- Slider handle: Vertical white bar with circular handle (shadow-lg), draggable
- Labels: "Before" and "After" text overlays in top corners with semi-transparent backgrounds
- Images: Rounded-xl, high-quality rendering

### 5. Buttons
**Primary Button** (CTAs, Download):
- Background: #6C8CF5
- Text: white, font-medium
- Padding: px-8 py-3
- Rounded: rounded-lg
- Hover: brightness-110, shadow-md
- States: Active darkens slightly

**Secondary Button** (Browse files, Cancel):
- Background: white
- Border: 2px border-gray-300
- Text: gray-700, font-medium
- Same sizing as primary
- Hover: border-gray-400, bg-gray-50

**HD Download Button** (Paywall trigger):
- Background: gradient from #6C8CF5 to purple tint
- Icon: Crown or star icon prefix
- Text: "Download HD" with badge "Credits Required"

### 6. Progress Indicator
- Linear progress bar: Full-width, h-2, rounded-full
- Background: gray-200
- Fill: #6C8CF5, animated shimmer effect
- Percentage: text-sm font-medium, centered above bar
- Spinner: Circular, 40px, #6C8CF5 color when processing

### 7. Results/Download Section
- White background card, rounded-2xl, shadow-lg, p-8
- Before/After slider at top
- Download buttons row: Flex gap-4, mt-8
  - "Download (Web Quality)" - Primary button, full-width on mobile
  - "Download HD" - Gradient button with lock icon, triggers paywall modal
- Share options: Small icon buttons row (optional social sharing)

### 8. Paywall Modal
- Overlay: backdrop-blur-sm bg-black/50
- Modal: max-w-md, rounded-2xl, white, p-8, centered
- Icon: Large crown or premium badge icon
- Headline: "Unlock HD Downloads"
- Body: Bullet points of premium features
- Credits display: Large number with label
- CTA: "Get Credits" button (primary style)
- Close: X button in top-right

### 9. Ad Slots (Placeholders)
- Containers: Rounded-xl border-2 border-dashed border-gray-300 bg-gray-50
- Label: "Advertisement" text-sm text-gray-500 centered
- Dimensions: 
  - Sidebar: 300x250 (desktop only)
  - Banner: 728x90 or responsive
- Placement: Between results and footer, or sidebar on tool pages

### 10. Navigation Header
- Height: h-16, sticky top-0, backdrop-blur-lg bg-white/90, border-b border-gray-200
- Logo: Left-aligned, text-xl font-semibold with gradient accent
- Nav links: Right-aligned, gap-8, text-sm font-medium (Tools, Pricing, About)
- Mobile: Hamburger menu → full-screen overlay

### 11. Footer
- Background: bg-gray-50
- Padding: py-12 px-4
- Grid: 3 columns on desktop (About, Tools, Legal), stack on mobile
- Copyright: Centered, text-sm text-gray-500
- Social icons: Row of icon buttons

## Animations

**Minimal, purposeful only:**
- Progress bar: Smooth width transitions, subtle shimmer
- Button hovers: Quick scale(1.02) or brightness shift
- Card hovers: Shadow elevation change
- Upload dropzone: Border color and background fade on drag
- Before/After slider: Smooth dragging, no snap animations
- Modal entrance: Quick fade-in with slight scale

**No Unnecessary Animations:**
- Avoid scroll-triggered effects
- No parallax
- No complex page transitions

## Images

**Hero Section**: No large hero image - focus on clean typography and tool cards immediately

**Tool Cards**: Each card includes a representative icon (use Heroicons):
- Remove Background: Photo icon with eraser overlay concept
- Remove Object: Sparkles or wand icon
- Enhance Photo: Adjustments or sun icon

**Sample Images**: Provide 3-4 sample before/after image pairs:
- Portrait with background
- Product photo
- Landscape photo
- Pet photo
Description: Professional photography examples showing clear transformations, placed in a carousel below tool cards with caption "See what's possible"

**Result Display**: User-uploaded images displayed in before/after slider - high quality rendering essential

## Responsive Behavior

**Mobile (< 768px):**
- Single column layouts throughout
- Tool cards stack vertically with full-width
- Upload area: min-h-[300px], larger touch targets
- Buttons: Full-width stacking
- Navigation: Hamburger menu
- Before/After slider: Touch-optimized handle

**Desktop (≥ 768px):**
- Tool cards: 3-column grid
- Upload area: Larger, more spacious
- Side-by-side layouts for results
- Hover states active

This design creates a professional, trustworthy image processing tool with clear user flows, strategic use of the #6C8CF5 accent, and a focus on the transformation experience.