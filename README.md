# ✦ UI/UX Designer Portfolio

A modern, responsive and interactive personal portfolio website designed
to showcase **UI/UX design skills, selected projects, experience, and
creative work** through a clean premium interface.

The website combines a minimal editorial aesthetic with subtle motion,
teal/cyan accents, interactive sections, and polished
micro-interactions.

------------------------------------------------------------------------

## ✨ Highlights

-   🎨 Modern UI/UX-focused portfolio design
-   🌙 Custom dark mode with a teal/cyan visual system
-   🖱️ Interactive hero and profile-image effects
-   🖼️ Mouse-follow image reveal effect in the About section
-   ✦ Animated background particles and decorative elements
-   📌 Skills / expertise cards
-   🔄 Animated soft-skills marquee
-   🚀 Interactive project switcher
-   📱 Fully responsive layout
-   ⚡ Smooth scrolling and subtle reveal animations
-   🎯 Clear CTA buttons such as **View Work** and **Let's Connect**
-   🧩 Font Awesome icons
-   ♿ Semantic HTML structure and accessible image alt text
-   💻 Built without a frontend framework

------------------------------------------------------------------------

## 🛠️ Tech Stack

  Technology         Purpose
  ------------------ ---------------------------------------------------
  **HTML5**          Page structure and semantic markup
  **CSS3**           Layout, responsive design, animations and theming
  **JavaScript**     Interactions, animations and UI behavior
  **Font Awesome**   Interface and skill icons
  **Google Fonts**   Typography

------------------------------------------------------------------------

## 📁 Project Structure

``` text
portfolio/
│
├── index.html
├── styles.css
├── script.js
│
└── assets/
    ├── about_profile.png
    ├── about_profile_hover.png
    ├── project images
    ├── decorative assets
    └── other media
```

> Asset filenames can be adjusted according to the final project folder.

------------------------------------------------------------------------

## 🎨 Design System

The visual language is based around a clean light interface with a deep
teal/cyan accent system.

### Core visual direction

-   Clean white / off-white surfaces
-   Deep navy / dark teal typography
-   Teal and cyan accents
-   Soft borders
-   Large rounded corners
-   Subtle shadows
-   Editorial-style typography
-   Minimal decorative particles
-   Smooth motion instead of excessive animation

### Dark Mode

The portfolio includes a custom dark theme designed around:

-   Deep charcoal-teal backgrounds
-   Dark teal cards and surfaces
-   Bright cyan/teal accents
-   High-contrast white typography
-   Reduced visual glare
-   Soft teal glow effects

The dark theme intentionally avoids plain white cards so the entire
interface feels cohesive.

------------------------------------------------------------------------

## 🧭 Main Sections

### 1. Hero

The hero section introduces the designer with:

-   Personal introduction
-   Primary CTA
-   Secondary CTA
-   Animated decorative background
-   Interactive visual elements
-   Scroll-to-explore indicator

------------------------------------------------------------------------

### 2. Soft Skills Marquee

An animated horizontal skills strip highlights qualities such as:

-   Communication
-   Teamwork
-   Problem Solving
-   Time Management
-   Attention to Detail
-   Adaptability

The marquee uses subtle separators and teal accents to maintain visual
continuity with the rest of the website.

------------------------------------------------------------------------

### 3. About

The About section presents the designer's profile and background.

It includes an interactive profile image.

#### Interactive Image Reveal

The profile image uses two visual layers:

``` text
Original Profile Image
        ↓
Interactive Reveal Layer
        ↓
Mouse Position Controls Reveal
```

When the cursor moves across the image, only the area around the cursor
reveals the alternate futuristic version of the image.

This creates a **localized image transformation** rather than a standard
full-image hover effect.

------------------------------------------------------------------------

### 4. Skills / Expertise

The skills section presents design capabilities using compact cards.

Current examples include:

-   Figma
-   Wireframing
-   High-Fidelity UI Design
-   Interactive Prototyping
-   User Flows
-   Web App Design
-   Mobile App Design
-   Responsive Design

Each card includes an icon, title, description and subtle accent
treatment.

------------------------------------------------------------------------

### 5. Projects

The project section uses an interactive project switcher to showcase
selected work.

Example projects include:

-   Care Clinic
-   Hey Foodie
-   TasteHaven
-   Ali Baba
-   Food App
-   Hospital Management System

The project navigation is designed as a compact horizontal selector with
an active teal state.

------------------------------------------------------------------------

### 6. Contact / Let's Connect

The portfolio includes clear calls to action for connecting with the
designer.

The CTA design uses animated fills, subtle hover interactions and strong
contrast in both light and dark themes.

------------------------------------------------------------------------

## 🎞️ Interaction & Animation

The website uses motion carefully to make the interface feel alive
without becoming distracting.

### Included interactions

-   Hover transitions
-   Button fill animations
-   Project switching
-   Marquee animation
-   Scroll-based effects
-   Background particles
-   Mouse-follow interactions
-   Profile image reveal
-   Subtle glow effects
-   Responsive animation adjustments

Animations are designed to support the content rather than overpower it.

------------------------------------------------------------------------

## 📱 Responsive Design

The layout is designed for:

-   🖥️ Desktop
-   💻 Laptop
-   📱 Mobile
-   📲 Tablet

On smaller screens, complex pointer-based interactions are reduced or
disabled where appropriate to keep the experience smooth and usable on
touch devices.

------------------------------------------------------------------------

## 🚀 Getting Started

No build system or framework is required.

### 1. Clone the repository

``` bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

### 2. Open the project

``` bash
cd YOUR-REPOSITORY
```

### 3. Run locally

The simplest option is to open:

``` text
index.html
```

For the best development experience, use **VS Code + Live Server**.

### Using Live Server

1.  Open the project in VS Code.
2.  Install the **Live Server** extension.
3.  Right-click `index.html`.
4.  Select **Open with Live Server**.

------------------------------------------------------------------------

## 🖼️ Adding / Replacing Images

Keep the main profile image and its alternate reveal image in the assets
folder:

``` text
assets/about_profile.png
assets/about_profile_hover.png
```

The original image is displayed normally.

The alternate image is revealed dynamically based on the mouse position.

If you replace either image, keep the same filenames or update the
corresponding paths in `index.html`.

------------------------------------------------------------------------

## 🌙 Dark Mode

The dark mode uses CSS overrides rather than requiring a separate page.

The implementation keeps the same design language while changing:

-   Background surfaces
-   Card backgrounds
-   Text contrast
-   Borders
-   CTA colors
-   Project navigation
-   Skills marquee
-   Glow effects

This allows the user to switch themes without duplicating the entire UI.

------------------------------------------------------------------------

## 🧩 Customization

### Change profile image

Update:

``` html
<img src="assets/about_profile.png">
```

### Change hover/reveal image

Update:

``` html
<img src="assets/about_profile_hover.png">
```

### Change accent color

Search the CSS for the primary teal/cyan variables or color values and
replace them consistently.

Recommended accent direction:

``` text
Teal / Cyan
```

### Change project titles

Project names can be edited directly inside the project switcher markup
in `index.html`.

### Change skills

Skill cards can be edited by changing:

``` html
<h3 class="card-skill-title">...</h3>
<p class="card-skill-desc">...</p>
```

and the corresponding Font Awesome icon.

------------------------------------------------------------------------

## ⚡ Performance Notes

The website is intentionally framework-free to keep the frontend
lightweight.

Performance considerations include:

-   Minimal JavaScript dependencies
-   CSS-based animations
-   No frontend framework overhead
-   Responsive interaction handling
-   Pointer effects disabled on small/touch screens
-   Image-based effects layered without replacing the original image

For production deployment, optimize large images to WebP/AVIF where
possible.

------------------------------------------------------------------------

## ♿ Accessibility

The project follows basic accessibility practices including:

-   Semantic HTML
-   Descriptive image `alt` attributes
-   Visible interactive states
-   Keyboard-friendly links/buttons
-   Responsive text sizing
-   Reduced complexity on touch devices

Decorative reveal layers are marked as non-content where appropriate so
they do not create duplicate screen-reader content.

------------------------------------------------------------------------

## 🔮 Future Improvements

Potential future additions:

-   [ ] Project detail pages
-   [ ] Case-study pages
-   [ ] CMS integration
-   [ ] Contact form backend
-   [ ] More project categories
-   [ ] Advanced project filtering
-   [ ] Improved reduced-motion support
-   [ ] Image optimization pipeline
-   [ ] SEO metadata and Open Graph previews
-   [ ] Analytics integration

------------------------------------------------------------------------

## 👩‍💻 About

**Nosheen Yousaf**\
UI/UX Designer

This portfolio is built to present design thinking, interface design
skills, interactive prototypes and selected digital experiences in a
visually polished format.

------------------------------------------------------------------------

## 📄 License

This project is a personal portfolio website.

Unless otherwise stated, the design, content, branding and original
assets are intended for the portfolio owner and should not be reused
commercially without permission.

------------------------------------------------------------------------

## ⭐ Support

If you like the design or find the project useful, consider giving the
repository a ⭐ on GitHub.
