# Signal vs. Noise Task Manager - Design Guidelines

## Design Approach
**System-Based Approach**: Using a minimalist design system focused on clarity and productivity, inspired by Linear and Notion's clean aesthetics. This utility-focused application prioritizes efficiency and cognitive clarity.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 15% 25% (deep slate for headers and primary text)
- Background: 0 0% 98% (near-white for main background)
- Signal Column: 142 70% 96% (subtle green tint for high-priority tasks)
- Noise Column: 210 40% 96% (subtle blue-gray tint for lower-priority tasks)
- Borders: 220 13% 91% (light gray for subtle divisions)

**Dark Mode:**
- Primary: 220 15% 85% (light slate for text)
- Background: 220 15% 8% (deep dark background)
- Signal Column: 142 30% 12% (dark green tint)
- Noise Column: 210 25% 12% (dark blue-gray tint)
- Borders: 220 13% 20% (dark borders)

### Typography
- **Primary Font**: Inter (Google Fonts) - clean, readable sans-serif
- **Headings**: Font weights 600-700, sizes from text-lg to text-2xl
- **Body Text**: Font weight 400-500, text-sm to text-base
- **Task Text**: text-base with clear line-height for readability

### Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 6, and 8
- Padding: p-4 and p-6 for containers
- Margins: m-2, m-4 for element spacing
- Gaps: gap-4 and gap-6 for grid and flex layouts

### Component Library

**Header Section:**
- Clean typography with app title and daily inspirational quote
- Quote attribution in smaller, muted text
- Minimal spacing with generous padding

**Two-Column Layout:**
- Equal-width columns with subtle background differentiation
- Clear column headers: "Signal (Must Do Today)" and "Noise (Can Wait)"
- Rounded corners on column containers with subtle borders

**Task Input Form:**
- Single input field with dropdown selector for Signal/Noise categorization
- Primary button for adding tasks
- Clean, borderless input styling with focus states

**Task Items:**
- Checkbox-style completion with smooth transitions
- Clear typography with appropriate line-height
- Completed tasks: reduced opacity with strikethrough
- Delete functionality with subtle hover states
- Each task in a card-like container with minimal shadows

**Interactive Elements:**
- Subtle hover states on clickable elements
- Smooth transitions (200-300ms) for state changes
- Focus indicators for accessibility
- No distracting animations - prioritize instant feedback

### Visual Hierarchy
- Clear distinction between Signal (higher visual weight) and Noise columns
- Completed tasks visually de-emphasized but still readable
- Input form prominently positioned at top
- Quote section as gentle visual break without overwhelming

### Responsive Design
- Mobile-first approach with stacked columns on smaller screens
- Touch-friendly target sizes (minimum 44px)
- Consistent spacing and readability across devices
- Simplified navigation on mobile

This design emphasizes clarity, reduces cognitive load, and creates a calm, focused environment for daily task management while maintaining the core Signal vs. Noise philosophy.