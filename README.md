# 404: Page Drifted Away

A beautifully crafted, animated 404 error page featuring a minimalist room scene with a pedestal fan, wooden table, and floating papers. This project brings a creative and visually engaging approach to the standard error page experience.

![Page Drifted Away](image.png)

## Live Demo

🌐 https://page-drifted-away.netlify.app

## Features

- **Animated Pedestal Fan**: 3D SVG fan with rotating blades, oscillating head movement, and power cable pulse animation
- **Wind/Breeze Effects**: Dynamic animated wind lines that flow across the scene
- **Flipping Papers**: CSS-animated papers that flip to reveal "404" text
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern Typography**: Uses Google Fonts (Inter and Plus Jakarta Sans) for premium typography
- **GSAP Animations**: Smooth, performant animations powered by GSAP (GreenSock Animation Platform)
- **Pure CSS & SVG**: No external image dependencies - all graphics are SVG-based

## Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom animations, gradients, and responsive design
- **JavaScript (ES6+)**: DOM manipulation and GSAP integration
- **GSAP 3.12.2**: Professional-grade animation library
- **SVG**: Scalable vector graphics for all illustrations

## File Structure

```
404-Page-Drifted-Away/
├── index.html      # Main HTML structure
├── style.css       # All styling and animations
├── app.js          # GSAP animation logic
└── README.md       # Project documentation
```

## Installation & Usage

### Local Development

1. Clone or download this repository
2. Open `index.html` in a web browser
3. No build process or dependencies required - it works out of the box!

### Deployment

This 404 page is ready to deploy on any static hosting service:

- **Netlify**: Simply upload the files or connect your Git repository
- **Vercel**: Deploy as a static site
- **GitHub Pages**: Use as a custom 404 page
- **Any Web Server**: Place the files in your web root

To use as a custom 404 page on your site:
1. Rename `index.html` to `404.html` (if required by your host)
2. Upload to your web server's root directory
3. Configure your server to use this page for 404 errors

## Customization

### Colors

Modify the CSS variables in `style.css`:

```css
:root {
    --bg-primary: #f3f3f0;  /* Background color */
    --text-primary: #121214; /* Text color */
}
```

### Fan Animation Speed

Adjust the rotation speed in `app.js`:

```javascript
const bladeSpin = gsap.to(fanBlades, {
    rotation: 360,
    svgOrigin: "162 260",
    duration: 0.4,  // Change this value (lower = faster)
    repeat: -1,
    ease: "none"
});
```

### Typography

Change fonts by modifying the Google Fonts link in `index.html` or the font-family in `style.css`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lightweight: No heavy frameworks or libraries
- Optimized SVG graphics for fast loading
- Hardware-accelerated CSS animations
- Efficient GSAP animations with minimal reflows

## Credits

- **GSAP**: Animation library by GreenSock
- **Google Fonts**: Inter and Plus Jakarta Sans
- **SVG Graphics**: Custom-designed for this project

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests to improve this 404 page.

---

Made with ❤️ by LMR 
