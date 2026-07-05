# Pharmacy Colleges in Tirupati - Seat Availability Portal

A modern, responsive, and professional frontend web application built to help students discover pharmacy colleges, check seat availability, compare fees, and understand the admission process in Tirupati.

## Project Structure
```
/
├── index.html        # Main HTML layout
├── css/
│   └── style.css     # Styling with modern CSS properties, Flexbox, Grid
├── js/
│   └── script.js     # Interactivity, data rendering, search filtering, and animations
└── README.md         # Project documentation
```

## Technologies Used
- **HTML5**: Semantic elements, accessibility (ARIA attributes).
- **CSS3**: Variables, Flexbox, Grid, Glassmorphism, animations, responsive design.
- **Vanilla JavaScript**: DOM manipulation, event handling, intersection observers, data filtering.
- **No External Frameworks**: Zero dependencies on React, Angular, Vue, Bootstrap, or Tailwind.

## Features
1. **Dynamic Content Rendering**: College cards and comparison tables are populated dynamically via JavaScript.
2. **Search & Filter**: Find colleges by name, course, and seat availability status.
3. **Dark Mode Toggle**: Built-in dark/light theme switcher storing user preference in `localStorage`.
4. **Responsive Design**: Works perfectly across desktop, laptop, tablet, and mobile devices with a custom hamburger menu.
5. **Animations & Interactivity**:
   - Scroll progress bar.
   - Fade-in on scroll using `IntersectionObserver`.
   - Animated statistics counters.
   - Smooth scrolling for anchor links.
   - Button ripple effects and card hover lifting.
   - Loading spinner.
6. **FAQ Accordion**: Interactive expand/collapse sections.
7. **Form Validation**: Contact form with HTML5 validation and simulated JS submission state.
8. **Accessibility**: High contrast, proper headings, semantic HTML.

## Setup & Usage
1. Download or clone this repository.
2. Ensure the directory structure matches the layout above.
3. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).
4. No build process, node modules, or local server is required. Everything runs directly in the browser!

## Customization
- **Colors**: Edit CSS variables (`:root`) in `css/style.css` to change the primary theme colors.
- **Data**: Update the `colleges` array in `js/script.js` to add, remove, or modify college information.

*Built for educational and demonstration purposes.*
