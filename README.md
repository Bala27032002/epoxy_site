# Buildonix Chemicals - Professional Website

**Your Strength Partner** - High-Performance Epoxy Flooring, Waterproofing & Construction Chemical Solutions

## 🎨 Features

- ✅ **Modern Dark Luxury Design** - Premium industrial aesthetic with gold accents
- ✅ **Fully Responsive** - Perfect on mobile, tablet, and desktop
- ✅ **9 Service Cards** - Complete service showcase with real images
- ✅ **Animated Hero Section** - Floating particles and smooth animations
- ✅ **Marquee Strip** - Infinite scrolling service highlights
- ✅ **Contact Form** - Integrated enquiry system
- ✅ **WhatsApp Integration** - Quick enquiry button
- ✅ **Gallery Section** - Lightbox image viewer
- ✅ **Smooth Scrolling** - Professional navigation experience
- ✅ **Component-Based Architecture** - Clean, maintainable code

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Add Your Logo**
   - Place your logo file in the `/public` folder
   - The logo should be named: `1779600675876_Untitled_design_20260522_061146_0000.png`
   - Or update the `LOGO_URL` constant in the component files

3. **Run Development Server**
```bash
npm run dev
```
   - Open your browser to `http://localhost:5173`

4. **Build for Production**
```bash
npm run build
```
   - Production files will be in the `/dist` folder

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation with mobile menu
│   ├── Hero.jsx            # Hero section with animated particles
│   ├── MarqueeStrip.jsx    # Scrolling service strip
│   ├── Services.jsx        # Services grid container
│   ├── ServiceCard.jsx     # Individual service card
│   ├── WhyChooseUs.jsx     # Benefits section
│   ├── About.jsx           # Company information
│   ├── Gallery.jsx         # Image gallery with lightbox
│   ├── Contact.jsx         # Contact form and info
│   └── Footer.jsx          # Footer with links
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🎨 Design System

### Colors
- **Primary Background**: `#0A0A0A` (Deep Black)
- **Card Background**: `#111111`
- **Gold Accent**: `#F5A623` (Brand Color)
- **Blue Accent**: `#1A72C4` (Secondary)
- **White Text**: `#FFFFFF`
- **Muted Text**: `#888888`

### Typography
- **Headings**: Rajdhani (Bold, Uppercase)
- **Body**: Inter (Clean, Modern)

## 📧 Contact Information

- **Email**: Buildonixchemicals@gmail.com
- **Coverage**: Pan India
- **Response Time**: Within 24 hours

## 🛠️ Customization

### Update Services
Edit `src/components/Services.jsx` to modify service cards, prices, or descriptions.

### Update Contact Email
Search for `Buildonixchemicals@gmail.com` and replace with your email.

### Update Colors
Modify the color constants at the top of each component file:
```javascript
const GOLD = "#F5A623";
const BLUE = "#1A72C4";
const DARK = "#0A0A0A";
```

### Update Gallery Images
Edit the `images` array in `src/components/Gallery.jsx`.

## 🌐 Deployment

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag the `/dist` folder to Netlify
3. Your site is live!

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/buildonix",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 📱 Mobile Responsive

The website is fully responsive with breakpoints at:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ✨ Key Features Implemented

1. **Sticky Navbar** - Stays at top with scroll effects
2. **Animated Hero** - Floating particles with CSS keyframes
3. **Service Cards** - Hover effects with gold glow
4. **Marquee Animation** - Infinite scrolling text
5. **Contact Form** - With success message
6. **WhatsApp Button** - Direct messaging integration
7. **Gallery Lightbox** - Click to view full images
8. **Smooth Scroll** - Navigation to sections
9. **Mobile Menu** - Hamburger menu for mobile devices
10. **SEO Optimized** - Meta tags and semantic HTML

## 🎯 Performance

- Lazy loading images
- Optimized animations
- Minimal dependencies
- Fast load times
- Smooth 60fps animations

## 📞 Support

For any questions or customization requests, contact:
**Buildonixchemicals@gmail.com**

---

**© 2025 Buildonix Chemicals. All Rights Reserved.**
*Your Strength Partner*
