# Astro Portfolio Migration Guide

This guide will help you transfer your current portfolio design to an Astro project while maintaining the same visual design and functionality.

---

## 📋 Current Portfolio Overview

### **Design Characteristics**
- **Color Scheme**: Dark purple/pink gradient theme
  - Primary gradient: `#1a1a1a → #2d1b2e → #1a1a1a`
  - Header gradient: `#000000 → #463c48 → #f88fff`
  - Accent colors: Purple/pink (`#ab6bff`, `#ff8fee`, `#ff6be4`)
- **Typography**: Segoe UI, Arial, sans-serif
- **Layout**: Single-page portfolio with sections
- **Features**: Modal popups, responsive design, interactive elements

### **Current Structure**
```
PORTFOLIO/
├── index.html (single HTML file)
├── css/
│   └── style.css (all styles)
├── images/
│   ├── profile.jpg
│   ├── network-diagram.jpg
│   ├── bizcon-interface.jpg
│   ├── robolution-interface.jpg
│   ├── enrollment-interface.jpg
│   ├── nutriweb-interface.jpg
│   ├── gwapoairlines.jpg
│   ├── arduino-project.jpg
│   └── bookingwebsite.jpg
├── resume.pdf
└── FINAL_PBL_INFRASTRUCTURE.pkt
```

---

## 🎯 Astro Project Structure (Recommended)

```
astro-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── AboutMe.astro
│   │   ├── Resume.astro
│   │   ├── Skills.astro
│   │   ├── NetworkInfrastructure.astro
│   │   ├── Projects.astro
│   │   ├── ProjectCard.astro
│   │   ├── ProjectModal.astro
│   │   └── Contact.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── data/
│       └── projects.ts (or projects.json)
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── network-diagram.jpg
│   │   └── [all other images]
│   ├── resume.pdf
│   └── FINAL_PBL_INFRASTRUCTURE.pkt
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 🚀 Step-by-Step Migration Instructions

### **Step 1: Initialize Astro Project**
Tell AI: "Create a new Astro project with the following configuration"

### **Step 2: Copy All Assets**
**Images**: Move all images from `images/` to `public/images/`
**Documents**: Move `resume.pdf` and `.pkt` file to `public/`

### **Step 3: Convert CSS**
Copy the entire `style.css` content to `src/styles/global.css` with minimal modifications:
- Keep all the gradient backgrounds
- Keep all color schemes
- Maintain responsive design breakpoints
- Keep modal styles

### **Step 4: Create Layout Component**
File: `src/layouts/Layout.astro`

**Key Requirements:**
- Import global.css
- Include viewport meta tag
- Set page title dynamically
- Add smooth scroll behavior
- Include modal JavaScript at the bottom

### **Step 5: Create Component Structure**

#### **Header Component** (`src/components/Header.astro`)
Content:
- Profile image: `<img src="/images/profile.jpg" />`
- Name: Jessan Mojica
- Title: 4th Year Student | Bachelor of Science in Information Technology | Major in Information and Network Security
- Keep the gradient background from CSS

#### **AboutMe Component** (`src/components/AboutMe.astro`)
Content:
- Bio paragraph about IT expertise
- Career goals statement
- Wrap in `<section>` with proper styling

#### **Resume Component** (`src/components/Resume.astro`)
Content:
- Download button linking to `/resume.pdf`
- Use class `resume-download-btn`

#### **Skills Component** (`src/components/Skills.astro`)
Content:
- Technical skills list in `.skills-list` div
- Skills array:
  - "Server Administration"
  - "Windows Server Configuration"
  - "Network Simulation"
  - "VMWare Workstation"
  - "Digital Forensics"
  - "Fortigate Firewall Configuration"
  - "HTML & CSS"
- Soft skills with `.soft-skill` class:
  - "Leadership"
  - "Handling Pressure"
  - "Time Management"
  - "Problem Solving"
  - "Communication"
  - "Decision Making"

#### **NetworkInfrastructure Component** (`src/components/NetworkInfrastructure.astro`)
Content:
- Network diagram image (clickable)
- Download button for `.pkt` file
- Modal for enlarged view with detailed description
- List of infrastructure highlights

#### **Projects Component** (`src/components/Projects.astro`)
Create data structure for projects in `src/data/projects.ts`:

```typescript
export interface Project {
  id: string;
  title: string;
  image: string;
  objective: string;
  tools: string;
  impact: string;
  features: string[];
}

export const projects: Project[] = [
  {
    id: "bizcon",
    title: "BIZCON: Business Management Platform",
    image: "/images/bizcon-interface.jpg",
    objective: "BIZCON is a business management platform designed to streamline operations, enhance collaboration, and provide analytics for small to medium enterprises.",
    tools: "HTML, CSS, JavaScript, business analytics, authentication systems",
    impact: "Improved workflow, secure document management, actionable analytics, and enhanced team productivity.",
    features: [
      "User authentication and role management",
      "Dashboard with business analytics",
      "Project and task tracking",
      "Team collaboration tools",
      "Document management"
    ]
  },
  // ... repeat for all 7 projects
];
```

#### **ProjectCard Component** (`src/components/ProjectCard.astro`)
Props:
- `project` (Project type)
- Grid layout with image, title
- Click handler to open modal

#### **ProjectModal Component** (`src/components/ProjectModal.astro`)
Props:
- `project` (Project type)
- Modal overlay with close button
- Display full project details
- Keep modal styling from CSS

#### **Contact Component** (`src/components/Contact.astro`)
Content:
- LinkedIn: https://www.linkedin.com/in/jessan-mojica-2377a1373/
- GitHub: https://github.com/Sandara123
- Email: jessanmojics@gmail.com
- Personal Website link (placeholder)

### **Step 6: Main Page**
File: `src/pages/index.astro`

Structure:
```astro
---
import Layout from '../layouts/Layout.astro';
import Header from '../components/Header.astro';
import AboutMe from '../components/AboutMe.astro';
import Resume from '../components/Resume.astro';
import Skills from '../components/Skills.astro';
import NetworkInfrastructure from '../components/NetworkInfrastructure.astro';
import Projects from '../components/Projects.astro';
import Contact from '../components/Contact.astro';
---

<Layout title="Jessan Mojica Portfolio">
  <Header />
  <AboutMe />
  <Resume />
  <Skills />
  <NetworkInfrastructure />
  <Projects />
  <Contact />
</Layout>
```

---

## 🎨 Critical CSS Classes to Maintain

```css
/* Keep these exact styles */
- body gradient: linear-gradient(135deg, #1a1a1a 0%, #2d1b2e 50%, #1a1a1a 100%)
- header gradient: linear-gradient(135deg, #000000 0%, #463c48 50%, #f88fff 100%)
- .profile-img: border-radius: 50%, border: 4px solid #f08fff
- .skill / .soft-skill: linear-gradient(135deg, #ff6be4, #ff8ffd)
- .resume-download-btn: same gradient as skills
- section backgrounds: linear-gradient(145deg, #2a2a2a, #1e1e1e)
- h2 color: #ab6bff, border-bottom: 2px solid #ff8fee
- .project-card: background #2a2a2a with hover effects
- .modal: same overlay and content styling
```

---

## 💻 JavaScript Functionality to Implement

### **Modal System**
```javascript
// Add to Layout.astro <script> tag
function openModal(modalId: string) {
  document.getElementById(modalId).style.display = "block";
}

function closeModal(modalId: string) {
  document.getElementById(modalId).style.display = "none";
}

window.onclick = function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = "none";
  }
}
```

Make functions globally available or use Astro's client directives.

---

## 📱 Responsive Breakpoints to Preserve

```css
@media (max-width: 1000px) {
  /* Tablet adjustments */
}

@media (max-width: 600px) {
  /* Mobile adjustments */
}
```

---

## 🔧 Astro-Specific Considerations

### **Image Optimization**
Use Astro's Image component for better performance:
```astro
---
import { Image } from 'astro:assets';
import profileImg from '../assets/profile.jpg';
---
<Image src={profileImg} alt="Jessan Mojica" class="profile-img" />
```

### **Client-Side Interactivity**
For modal functionality, use `client:load` directive:
```astro
<script client:load>
  // Modal functions here
</script>
```

### **SEO Meta Tags**
Add to Layout.astro:
```astro
<meta name="description" content="Jessan Mojica - IT Student Portfolio showcasing network security, web development, and server administration projects">
<meta name="keywords" content="IT, Network Security, Web Development, Portfolio">
```

---

## 📦 Required Dependencies

```json
{
  "dependencies": {
    "astro": "^4.0.0"
  },
  "devDependencies": {
    "@astrojs/check": "^0.3.0",
    "typescript": "^5.0.0"
  }
}
```

---

## ✅ Migration Checklist

### **Assets**
- [ ] Copy all 9 images to `public/images/`
- [ ] Copy `resume.pdf` to `public/`
- [ ] Copy `.pkt` file to `public/`

### **Styling**
- [ ] Transfer all CSS to `global.css`
- [ ] Verify gradient backgrounds
- [ ] Test responsive breakpoints
- [ ] Check modal styling

### **Components**
- [ ] Create Layout.astro
- [ ] Create Header.astro with profile
- [ ] Create AboutMe.astro
- [ ] Create Resume.astro with download link
- [ ] Create Skills.astro with all skills
- [ ] Create NetworkInfrastructure.astro with modal
- [ ] Create Projects.astro with grid
- [ ] Create ProjectCard.astro
- [ ] Create ProjectModal.astro for each project
- [ ] Create Contact.astro with links

### **Data**
- [ ] Create projects.ts with all 7 projects
- [ ] Verify all project details match

### **Functionality**
- [ ] Implement modal open/close
- [ ] Test image click handlers
- [ ] Verify download buttons work
- [ ] Test responsive design
- [ ] Check all external links

### **Content Accuracy**
- [ ] All 7 projects included
- [ ] All skills listed
- [ ] Correct contact information
- [ ] Network infrastructure details
- [ ] Resume link functional

---

## 🎯 Final Instructions for AI

When you receive this guide in your Astro project, use it to:

1. **Set up the project structure** exactly as shown
2. **Copy the CSS** from `style.css` to `global.css` without modifications
3. **Create each component** with the exact content specified
4. **Use the projects data structure** to populate ProjectCard and ProjectModal
5. **Maintain the visual design** - all gradients, colors, and styles must match
6. **Implement modal functionality** using the JavaScript provided
7. **Test responsiveness** at all breakpoints
8. **Verify all links and downloads** work correctly

### **Key Principle:**
**PRESERVE THE DESIGN** - This is a visual transfer, not a redesign. Keep all colors, gradients, spacing, and styling identical to the original.

---

## 📝 Project Details Reference

### **All 7 Projects:**
1. BIZCON: Business Management Platform
2. ROBOLUTION: Collaborative Robotics Platform  
3. Online Enrollment System
4. NutriWeb: Health & Fitness Website
5. GWAPOAIRLINES: Flight Reservation System
6. Arduino Based Project: Smart Dustbin
7. BookingWebsite: Dining Reservation System

### **Color Palette:**
- Background: `#1a1a1a`, `#2d1b2e`
- Headers: `#000000`, `#463c48`, `#f88fff`
- Accents: `#ab6bff`, `#ff8fee`, `#ff6be4`, `#ff8ffd`
- Text: `#f5f5f5` (light gray)
- Borders: `#ff8fab33` (transparent pink)

### **Key Features:**
- Modal popups for projects and network diagram
- Downloadable resume (PDF)
- Downloadable network file (.pkt)
- Responsive grid layout for projects
- Smooth hover effects on cards and buttons
- Professional gradient theme throughout

---

## 🚨 Important Notes

1. **Don't change the design** - Only convert HTML/CSS to Astro components
2. **Keep all content exactly the same** - Use this guide for accurate text
3. **Maintain image references** - Use `/images/filename.jpg` in Astro
4. **Test modals thoroughly** - They're a key feature
5. **Preserve responsiveness** - Mobile layout is important
6. **Keep download functionality** - Resume and .pkt file must be downloadable

---

## 💡 Additional Enhancements (Optional)

Once basic migration is complete, consider:
- Add smooth scroll animation between sections
- Implement lazy loading for images
- Add page transitions with View Transitions API
- Create dark/light mode toggle
- Add animation on scroll (AOS library)
- Implement contact form with email integration

---

**Created by:** Jessan Mojica  
**Date:** November 26, 2025  
**Purpose:** Guide for AI to transfer portfolio design to Astro project  
**Version:** 1.0
