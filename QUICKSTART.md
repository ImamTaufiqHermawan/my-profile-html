# ⚡ Quick Start Guide

Get your portfolio live in 5 minutes!

## 🎯 For Absolute Beginners

### Step 1: Download Git

- Windows: [Git for Windows](https://git-scm.com/download/win)
- Mac: `brew install git` or [Download](https://git-scm.com/download/mac)
- Linux: `sudo apt-get install git`

### Step 2: Open Terminal/Command Prompt

- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type "Terminal", press Enter
- **Linux**: Press `Ctrl + Alt + T`

### Step 3: Navigate to Your Project

```bash
cd "D:\New folder\experiment\My-Profile"
```

### Step 4: Initialize Git

```bash
git init
git add .
git commit -m "My amazing portfolio"
```

### Step 5: Create GitHub Account

1. Go to [GitHub.com](https://github.com)
2. Click "Sign up"
3. Follow the steps

### Step 6: Create New Repository

1. Click "+" icon → "New repository"
2. Name: `My-Profile`
3. Make it **Public**
4. Click "Create repository"

### Step 7: Push Your Code

Replace `YOUR-USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR-USERNAME/My-Profile.git
git branch -M main
git push -u origin main
```

### Step 8: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings"
3. Click "Pages" (left sidebar)
4. Under "Source": Select "main" branch
5. Click "Save"

### Step 9: Get Your Link! 🎉

Your site will be live at:

```
https://YOUR-USERNAME.github.io/My-Profile/
```

Wait 1-2 minutes, then visit the link!

---

## 🎨 Customize Your Portfolio

### Update Your Name

Open `index.html` and find:

```html
<span class="name">Imam Taufiq Hermawan</span>
```

Change to:

```html
<span class="name">Your Name</span>
```

### Update Your Info

Search for these in `index.html` and replace:

- LinkedIn URL
- GitHub URL
- Email address
- Job titles
- Company names
- Experience descriptions

### Change Colors

Open `css/style.css` and find:

```css
:root {
  --primary-color: #6366f1; /* Your color here */
}
```

### Add Your Photo (Optional)

1. Add photo to `assets` folder
2. In `index.html`, add:

```html
<img src="assets/your-photo.jpg" alt="Your Name" />
```

---

## 🚀 Update Your Site

Made changes? Push them:

```bash
git add .
git commit -m "Updated portfolio"
git push origin main
```

GitHub Pages will update automatically in 1-2 minutes!

---

## 💡 Pro Tips

### Test Locally First

1. Install [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Right-click `index.html`
3. Click "Open with Live Server"

### Check for Errors

Press `F12` in your browser to open Developer Tools and check the Console.

### Mobile Testing

- Chrome: `F12` → Click device icon
- Or: Resize your browser window

### Speed Test

Check your site speed at [PageSpeed Insights](https://pagespeed.web.dev/)

---

## ❓ Common Issues

### "Permission denied" when pushing?

**Solution:** Create Personal Access Token

1. GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token → Check "repo"
4. Use this token as password

### CSS not loading?

**Solution:** Check file paths in `index.html`:

```html
<link rel="stylesheet" href="css/style.css" />
<!-- NOT: <link rel="stylesheet" href="/css/style.css"> -->
```

### Dark mode not working?

**Solution:** Clear browser cache (`Ctrl + F5`)

### 404 Error?

**Solutions:**

1. Wait 5 minutes
2. Check GitHub Pages is enabled
3. Ensure `index.html` is in root folder
4. Repository must be Public

---

## 📚 Learn More

- [HTML Basics](https://www.w3schools.com/html/)
- [CSS Basics](https://www.w3schools.com/css/)
- [JavaScript Basics](https://www.w3schools.com/js/)
- [Git Tutorial](https://www.atlassian.com/git/tutorials)
- [GitHub Pages Docs](https://docs.github.com/en/pages)

---

## 🆘 Need Help?

1. Read `DEPLOYMENT.md` for detailed instructions
2. Check `README.md` for full documentation
3. Google your error message
4. Ask on [Stack Overflow](https://stackoverflow.com/)
5. Check [GitHub Community](https://github.community/)

---

## 🎉 Checklist

Before sharing your portfolio:

- [ ] Updated name and personal info
- [ ] Changed LinkedIn/GitHub/Email links
- [ ] Updated experience section
- [ ] Updated skills section
- [ ] Updated projects section
- [ ] Tested on mobile
- [ ] Tested dark/light mode
- [ ] No console errors (F12)
- [ ] All links work
- [ ] Fast loading speed

---

## 📱 Share Your Portfolio

Once live, share it on:

- ✅ LinkedIn (Profile → Featured section)
- ✅ Resume/CV
- ✅ Email signature
- ✅ Twitter/X bio
- ✅ Business cards
- ✅ GitHub README

---

**You did it! Your portfolio is live! 🎊**

Now go impress recruiters and land that dream job! 💪

---

Made with ❤️ for aspiring developers
