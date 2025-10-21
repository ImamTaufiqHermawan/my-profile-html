# 💼 Portfolio Website - Imam Taufiq Hermawan

![Portfolio Preview](https://img.shields.io/badge/Portfolio-Live-success?style=for-the-badge&logo=vercel)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A modern, responsive, and feature-rich portfolio website showcasing my professional journey as a Full-Stack Developer, Squad Lead, and Tech Trainer.

## ✨ Features

### 🎨 Design & UI

- **Modern Glassmorphism Design** - Beautiful glass card effects with backdrop blur
- **Dark/Light Mode Toggle** - Seamless theme switching with localStorage persistence
- **Fully Responsive** - Perfect display on all devices (mobile, tablet, desktop)
- **Smooth Animations** - Fade-in effects, hover transitions, and scroll animations
- **Custom Cursor** - Interactive cursor with follower effect (desktop only)
- **Particle.js Background** - Interactive animated particle system

### 🚀 Performance & SEO

- **SEO Optimized** - Complete meta tags, Open Graph, and Twitter Cards
- **Lightning Fast** - Optimized CSS and JavaScript
- **Lazy Loading** - Images load on demand for better performance
- **Semantic HTML** - Proper HTML5 structure for accessibility
- **Print Friendly** - Optimized styles for printing

### 🎯 Sections

1. **Hero Section** - Dynamic typing effect with statistics counter
2. **About Section** - Professional summary with key highlights
3. **Experience Timeline** - Visual timeline of work history
4. **Skills Section** - Animated skill bars with progress indicators
5. **Projects Portfolio** - Featured work with descriptions
6. **Contact Form** - Interactive contact form with validation

### 💫 Interactivity

- **Smooth Scrolling** - Seamless navigation between sections
- **Scroll Animations** - Elements animate on scroll using Intersection Observer
- **Typing Effect** - Dynamic role rotation in hero section
- **Counter Animation** - Statistics animate when visible
- **Active Navigation** - Highlights current section in navbar
- **Mobile Menu** - Responsive hamburger menu for mobile devices
- **Scroll to Top** - Quick navigation back to top

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. **Fork or Clone this repository**

   ```bash
   git clone https://github.com/yourusername/My-Profile.git
   cd My-Profile
   ```

2. **Push to GitHub**

   ```bash
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/My-Profile.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on **Settings** → **Pages**
   - Under "Source", select **main** branch
   - Click **Save**
   - Your site will be live at: `https://yourusername.github.io/My-Profile/`

### Option 2: Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/My-Profile.git
   cd My-Profile
   ```

2. **Open with Live Server**

   - Install [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"

3. **Or use Python HTTP Server**

   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   - Open `http://localhost:8000` in your browser

### Option 3: Other Hosting Platforms

#### Netlify

1. Go to [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder
3. Your site is live!

#### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

#### GitHub + Cloudflare Pages

1. Push your code to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Connect your GitHub repository
4. Deploy!

## 📝 Customization Guide

### 1. Personal Information

Update `index.html` with your information:

```html
<!-- Line 9: Update title -->
<title>Your Name - Your Title</title>

<!-- Line 10: Update description -->
<meta name="description" content="Your description here" />

<!-- Line 76-77: Update name -->
<span class="name">Your Name</span>

<!-- Contact information, LinkedIn URL, GitHub URL, etc. -->
```

### 2. Theme Colors

Edit `css/style.css` to change colors:

```css
:root {
  --primary-color: #6366f1; /* Change primary color */
  --secondary-color: #ec4899; /* Change secondary color */
  --accent-color: #14b8a6; /* Change accent color */
}
```

### 3. Typing Effect Roles

Edit `js/main.js` to update roles:

```javascript
const roles = [
  "Your Role 1",
  "Your Role 2",
  "Your Role 3",
  // Add more roles
];
```

### 4. Experience & Projects

Update the experience and projects sections in `index.html` with your own work history and portfolio items.

### 5. Skills

Modify the skills section in `index.html` and adjust the progress percentages:

```html
<div class="skill-progress" data-progress="95"></div>
```

### 6. Contact Form

To make the contact form functional:

1. **EmailJS** (Easiest)

   ```javascript
   // In js/main.js, uncomment and configure EmailJS
   emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", data);
   ```

2. **Formspree**

   ```html
   <!-- Update form action -->
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST"></form>
   ```

3. **Custom Backend**
   ```javascript
   // In js/main.js, update the fetch URL
   fetch("https://your-backend-api.com/contact", {
     method: "POST",
     body: JSON.stringify(data),
   });
   ```

### 7. Social Media Links

Update social links in `index.html`:

```html
<!-- Footer section -->
<a href="https://linkedin.com/in/your-profile">LinkedIn</a>
<a href="https://github.com/your-username">GitHub</a>
<a href="mailto:your.email@example.com">Email</a>
```

## 📁 Project Structure

```
My-Profile/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # All styles and animations
├── js/
│   └── main.js        # All JavaScript functionality
├── assets/            # Images and other assets
│   └── (add your images here)
├── README.md          # Documentation (this file)
└── .gitignore         # Git ignore file
```

## 🎨 Design Features Explained

### Glassmorphism Effect

The frosted glass effect is achieved using:

```css
background: rgba(255, 255, 255, 0.7);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
```

### Dark Mode

Theme persistence using localStorage:

```javascript
localStorage.setItem("theme", "dark");
html.setAttribute("data-theme", "dark");
```

### Smooth Animations

Using CSS transitions and JavaScript:

```css
transition: all 0.3s ease;
```

## 🔧 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px - 1024px
- **Large Desktop**: > 1024px

## ⚡ Performance Tips

1. **Optimize Images**

   - Use WebP format when possible
   - Compress images before uploading
   - Use appropriate image sizes

2. **Minify Files** (For Production)

   ```bash
   # Use online tools or:
   npm install -g html-minifier clean-css-cli uglify-js

   html-minifier --collapse-whitespace index.html -o index.min.html
   cleancss -o style.min.css css/style.css
   uglifyjs js/main.js -o main.min.js
   ```

3. **Enable Caching**
   - Add `.htaccess` for Apache servers
   - Configure cache headers

## 🐛 Troubleshooting

### Particles not showing?

- Check browser console for errors
- Ensure particles.js CDN is loaded
- Check internet connection

### Dark mode not persisting?

- Clear browser localStorage
- Check browser console for errors

### Mobile menu not working?

- Verify JavaScript is enabled
- Check for console errors

### Form not submitting?

- Configure a backend service (EmailJS, Formspree, etc.)
- Check browser console for errors

## 📚 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox & Grid
- **JavaScript ES6+** - Interactive functionality
- **Particles.js** - Particle animation library
- **Font Awesome** - Icon library
- **Google Fonts** - Poppins & Fira Code fonts

## 🎓 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)
- [Web.dev](https://web.dev/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Imam Taufiq Hermawan**

- LinkedIn: [@imam-taufiq-hermawan](https://linkedin.com/in/imam-taufiq-hermawan-b23402103)
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: imam.taufiq.hermawan@example.com

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

## 📝 Changelog

### Version 1.0.0 (2025-10-21)

- ✨ Initial release
- 🎨 Modern glassmorphism design
- 🌓 Dark/Light mode toggle
- 💫 Particle.js background
- 📱 Fully responsive
- ✨ Smooth animations
- 🎯 SEO optimized
- 📊 Interactive skill bars
- 📝 Contact form
- 🚀 Performance optimized

## 🔮 Future Enhancements

- [ ] Blog section
- [ ] Testimonials slider
- [ ] Project filtering
- [ ] Multi-language support
- [ ] PWA functionality
- [ ] Analytics integration
- [ ] Newsletter subscription
- [ ] Live chat widget

---

**Built with ❤️ by Imam Taufiq Hermawan**

_Last Updated: October 2025_
