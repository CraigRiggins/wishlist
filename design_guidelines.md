# Design Guidelines: Wishlist Tracking Web App

## Design Approach
**System-Based Approach** inspired by **Linear** and **Notion** - Clean, modern productivity apps that prioritize clarity and efficiency. These products excel at organizing complex information while maintaining visual simplicity.

**Key Design Principles:**
- Information clarity over decoration
- Generous whitespace for breathing room
- Strong visual hierarchy
- Instant feedback on interactions

## Typography System

**Font Family:** 
- Primary: Inter or Work Sans via Google Fonts
- Monospace: JetBrains Mono for prices/URLs

**Hierarchy:**
- Page titles: text-3xl font-bold (30px)
- Section headers: text-xl font-semibold (20px)
- Item names: text-lg font-medium (18px)
- Body text: text-base (16px)
- Labels/metadata: text-sm text-gray-600 (14px)
- Prices: text-lg font-semibold

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12** for consistent rhythm
- Component padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Card gaps: gap-4 or gap-6
- Page margins: max-w-7xl mx-auto px-6

**Grid System:**
- Desktop: 3-column grid for wishlist items (grid-cols-3)
- Tablet: 2-column grid (md:grid-cols-2)
- Mobile: Single column (grid-cols-1)
- Gap between cards: gap-6

## Component Library

### Navigation/Header
- Fixed top navigation with app name, add item button, and user menu
- Clean horizontal layout with subtle border-bottom
- Height: h-16, padding: px-6
- Actions aligned right (search, filter, add button)

### Wishlist Item Cards
**Structure:**
- Clean white cards with subtle border and hover elevation
- Rounded corners: rounded-lg
- Padding: p-6
- Card elements stacked vertically with space-y-4

**Card Contents (top to bottom):**
- Item image (if URL provided) - aspect-ratio-square, rounded-md
- Item name (text-lg font-medium)
- Description (text-sm text-gray-600, line-clamp-2)
- Price (text-lg font-semibold)
- Category tag (small pill badge, rounded-full px-3 py-1)
- Priority indicator (icon + text, if priority item)
- Action buttons row (Edit, Delete, Mark Purchased) - text-sm, horizontal layout

### Forms (Add/Edit Item)
**Modal or Side Panel:**
- Overlay background: backdrop-blur-sm
- Form container: max-w-lg, rounded-xl, p-8
- Input groups with consistent spacing: space-y-6

**Form Fields:**
- Text inputs: rounded-md border, px-4 py-3, focus ring
- Labels: text-sm font-medium, mb-2
- Textarea for description: min-h-32
- All fields full-width (w-full)
- Action buttons: flex justify-end gap-3 (Cancel + Save)

### Filters & Organization
- Horizontal filter bar below header
- Category pills: rounded-full badges, clickable
- Sort dropdown: minimal select styling
- Search input: with icon, rounded-md, px-4 py-2

### Empty States
- Centered content with icon, heading, description
- "Add your first item" call-to-action
- Generous vertical padding: py-24

### Status Indicators
- Purchased items: semi-transparent overlay with checkmark badge
- Priority items: Star icon or "High Priority" badge in accent treatment
- Categories: Small rounded pills with subtle backgrounds

## Icons
Use **Heroicons** via CDN (outline style for most, solid for active states)
- Plus icon for add actions
- Pencil for edit
- Trash for delete
- Check for purchased
- Star for priority
- Filter/search icons for organization

## Interaction Patterns

**Card Hover States:**
- Subtle elevation increase (shadow-md to shadow-lg)
- Smooth transition: transition-shadow duration-200

**Button States:**
- Primary buttons: solid background with built-in hover/active
- Secondary/text buttons: transparent with hover background
- Disabled states: reduced opacity

**Form Validation:**
- Inline error messages below inputs: text-sm text-red-600
- Success states: subtle green accent on input border

## Images
**Item Images:** Include product/item images in cards when users provide URLs
- Square aspect ratio: aspect-square
- Object fit: cover
- Rounded: rounded-md
- Positioned at top of each card
- Fallback: gradient background with item initial or default icon

**No hero image needed** - This is a web app focused on functionality, not a landing page

## Layout Structure

**Main App View:**
1. Fixed header navigation (h-16)
2. Filter/category bar (h-12)
3. Main content area (grid of wishlist cards)
4. Floating "Add Item" button (bottom-right, fixed position) as alternative to header button

**Responsive Behavior:**
- Mobile: Stack everything, larger touch targets
- Tablet: 2-column grid, condensed filters
- Desktop: 3-column grid, full feature set visible

This design prioritizes quick scanning of wishlist items, easy adding/editing, and clear organization - matching the utility-focused nature of wishlist management.