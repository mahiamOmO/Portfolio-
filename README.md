# 🌟 Portfolio Website - Mahia Akter Momo

A modern, responsive portfolio website built with React and Vite, featuring glassmorphism design, smooth animations, and a complete showcase of skills, projects, and achievements.

## ✨ Features

- **Modern Design**: Glassmorphism UI with gradient effects and smooth animations
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **Interactive Components**: Dynamic skill filters, project showcases, and contact form
- **Performance Optimized**: Built with Vite for lightning-fast development and builds
- **SEO Friendly**: Proper meta tags and semantic HTML structure

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Pure CSS with CSS Variables
- **Icons**: React Icons
- **Animations**: Framer Motion

## 📁 Project Structure

```
portfolio-website-design/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Competitions.jsx
│   │   ├── Blogs.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── data/
│   │   └── content.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd "c:\Users\HP\Downloads\New folder\portfolio-website-design"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit:
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Update Your Information

Edit the content in `src/data/content.js`:

- **Personal Info**: Name, title, bio, contact details, social links
- **Skills**: Add or modify skills in fullstack, AI automation, and tools categories
- **Projects**: Add your projects with images, descriptions, and links
- **Competitions**: Showcase your achievements and awards
- **Certifications**: Add your professional certifications
- **Blogs**: Share your blog posts and articles

### Update Colors

Modify CSS variables in `src/index.css`:

```css
:root {
  --primary: #4fc3f7;
  --secondary: #7c4dff;
  --accent: #00e676;
  --dark-bg: #0a0e1a;
  --card-bg: rgba(15, 23, 42, 0.8);
  --text-primary: #eaf2ff;
  --text-secondary: #a9bbff;
}
```

### Add Profile Image

1. Place your profile image in the `public` folder
2. Update the image path in `src/components/Hero.jsx`:
   ```jsx
   <img src="/your-image.png" alt={personalInfo.name} />
   ```

## 📱 Sections

- **Hero**: Eye-catching introduction with animated particles
- **About**: Brief introduction and experience timeline
- **Skills**: Interactive skill categories (Fullstack, AI Automation, Tools)
- **Projects**: Featured projects with live demos and GitHub links
- **Competitions**: Achievements and competition wins
- **Certifications**: Professional certifications and credentials
- **Blogs**: Latest blog posts and articles
- **Contact**: Contact form and social media links
- **Footer**: Quick links and credits

## 🎯 Features Highlights

### Interactive Skills Section
- Toggle between Fullstack, AI Automation, and Tools categories
- Animated progress bars showing proficiency levels
- Smooth fade-in animations

### Project Showcase
- Filter between all projects and featured projects
- Hover effects with GitHub and live demo links
- Responsive grid layout

### Contact Form
- Fully functional form with validation
- Social media integration
- Responsive design

### Smooth Animations
- Scroll animations
- Hover effects
- Particle background on Hero section
- Smooth page transitions

## 🌐 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload the 'dist' folder to Netlify
```

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👤 Author

**Mahia Akter Momo**
- GitHub: [@mahiamOmO](https://github.com/mahiamOmO)
- LinkedIn: [mahiamomo12](https://www.linkedin.com/in/mahiamomo12/)
- Email: mahiamomo12@gmail.com

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons from various open-source libraries
- Color schemes inspired by glassmorphism design principles

---

**Developed with ❤️ by Mahia Momo**
