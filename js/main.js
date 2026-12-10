/**
 * Portfolio Website - JavaScript
 * Author: Imam Taufiq Hermawan
 * Description: Interactive features and animations
 */

// ===================================
// Initialize on DOM Load
// ===================================
document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initNavigation();
  initThemeToggle();
  initTypingEffect();
  initScrollAnimations();
  initCounters();
  initSkillBars();
  initContactForm();
  initCustomCursor();
  initScrollToTop();
  updateFooterYear();
});

// ===================================
// Particles.js Configuration
// ===================================
function initParticles() {
  if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
      particles: {
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 800,
          },
        },
        color: {
          value: "#6366f1",
        },
        shape: {
          type: "circle",
          stroke: {
            width: 0,
            color: "#000000",
          },
        },
        opacity: {
          value: 0.5,
          random: false,
          anim: {
            enable: false,
            speed: 1,
            opacity_min: 0.1,
            sync: false,
          },
        },
        size: {
          value: 3,
          random: true,
          anim: {
            enable: false,
            speed: 40,
            size_min: 0.1,
            sync: false,
          },
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#6366f1",
          opacity: 0.4,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: {
            enable: false,
            rotateX: 600,
            rotateY: 1200,
          },
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "grab",
          },
          onclick: {
            enable: true,
            mode: "push",
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: 140,
            line_linked: {
              opacity: 1,
            },
          },
          push: {
            particles_nb: 4,
          },
        },
      },
      retina_detect: true,
    });
  }
}

// ===================================
// Navigation
// ===================================
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });

  // Mobile menu toggle
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileMenuToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }

  // Active link on scroll
  const sections = document.querySelectorAll(".section, .hero");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  // Smooth scroll on nav click
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }

      // Close mobile menu
      if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        mobileMenuToggle.classList.remove("active");
      }
    });
  });
}

// ===================================
// Theme Toggle
// ===================================
function initThemeToggle() {
  const themeToggle = document.getElementById("theme-toggle");
  const html = document.documentElement;

  // Check for saved theme preference or default to 'light'
  const currentTheme = localStorage.getItem("theme") || "light";
  html.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener("click", () => {
    const theme = html.getAttribute("data-theme");
    const newTheme = theme === "light" ? "dark" : "light";

    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);

    // Update particles color
    updateParticlesColor(newTheme);
  });

  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector("i");
    if (theme === "dark") {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    }
  }

  function updateParticlesColor(theme) {
    if (typeof pJSDom !== "undefined" && pJSDom[0]) {
      const color = theme === "dark" ? "#818cf8" : "#6366f1";
      pJSDom[0].pJS.particles.color.value = color;
      pJSDom[0].pJS.particles.line_linked.color = color;
      pJSDom[0].pJS.fn.particlesRefresh();
    }
  }
}

// ===================================
// Typing Effect
// ===================================
function initTypingEffect() {
  const typingText = document.querySelector(".typing-text");
  if (!typingText) return;

  const roles = [
    "Fullstack Developer",
    "Leading a team of 8",
    "Technical Trainer",
    "Subject Matter Expert",
    "Secure SDLC Trainer",
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing after a short delay
  setTimeout(type, 1000);
}

// ===================================
// Scroll Animations with Intersection Observer
// ===================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  // Observe all elements with fade-in class
  const fadeElements = document.querySelectorAll(
    ".about-card, .timeline-item, .skill-category, .project-card, .contact-card"
  );
  fadeElements.forEach((el) => {
    el.classList.add("fade-in");
    observer.observe(el);
  });
}

// ===================================
// Counter Animation
// ===================================
function initCounters() {
  const counters = document.querySelectorAll(".stat-number");
  let started = false;

  const observerOptions = {
    threshold: 0.5,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach((counter) => {
          animateCounter(counter);
        });
      }
    });
  }, observerOptions);

  const statsSection = document.querySelector(".hero-stats");
  if (statsSection) {
    observer.observe(statsSection);
  }

  function animateCounter(counter) {
    const target = parseInt(counter.getAttribute("data-target"));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    updateCounter();
  }
}

// ===================================
// Skill Bars Animation
// ===================================
function initSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");
  let animated = false;

  const observerOptions = {
    threshold: 0.5,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        skillBars.forEach((bar) => {
          const progress = bar.getAttribute("data-progress");
          setTimeout(() => {
            bar.style.width = progress + "%";
          }, 100);
        });
      }
    });
  }, observerOptions);

  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    observer.observe(skillsSection);
  }
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
      };

      const subject = encodeURIComponent(String(data.subject || "Hello"));
      const body = encodeURIComponent(
        `From: ${data.name} <${data.email}>\n\n${data.message}`
      );
      window.location.href = `mailto:imamtaufiq133@gmail.com?subject=${subject}&body=${body}`;
      showNotification(
        "Your email app should open. If it does not, write to imamtaufiq133@gmail.com.",
        "success"
      );
      form.reset();

      // Example: Send to a backend API
      // fetch('/api/contact', {
      //     method: 'POST',
      //     headers: {
      //         'Content-Type': 'application/json',
      //     },
      //     body: JSON.stringify(data),
      // })
      // .then(response => response.json())
      // .then(data => {
      //     showNotification('Message sent successfully!', 'success');
      //     form.reset();
      // })
      // .catch(error => {
      //     showNotification('Failed to send message. Please try again.', 'error');
      // });
    });
  }
}

// ===================================
// Notification System
// ===================================
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <i class="fas ${
          type === "success" ? "fa-check-circle" : "fa-exclamation-circle"
        }"></i>
        <span>${message}</span>
    `;

  // Add styles
  Object.assign(notification.style, {
    position: "fixed",
    top: "100px",
    right: "24px",
    padding: "16px 24px",
    background: type === "success" ? "#10b981" : "#ef4444",
    color: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "16px",
    fontWeight: "500",
    zIndex: "10000",
    animation: "slideInRight 0.3s ease",
    maxWidth: "400px",
  });

  document.body.appendChild(notification);

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
}

// Add animation keyframes
const style = document.createElement("style");
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Custom Cursor
// ===================================
function initCustomCursor() {
  const cursor = document.querySelector(".cursor");
  const follower = document.querySelector(".cursor-follower");

  if (!cursor || !follower) return;

  // Only enable on desktop
  if (window.innerWidth <= 768) {
    cursor.style.display = "none";
    follower.style.display = "none";
    return;
  }

  let mouseX = 0,
    mouseY = 0;
  let cursorX = 0,
    cursorY = 0;
  let followerX = 0,
    followerY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor movement
  function animateCursor() {
    const distX = mouseX - cursorX;
    const distY = mouseY - cursorY;

    cursorX += distX * 0.3;
    cursorY += distY * 0.3;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    // Follower with delay
    const distXFollower = mouseX - followerX;
    const distYFollower = mouseY - followerY;

    followerX += distXFollower * 0.1;
    followerY += distYFollower * 0.1;

    follower.style.left = followerX + "px";
    follower.style.top = followerY + "px";

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Expand on clickable elements
  const clickableElements = document.querySelectorAll(
    "a, button, input, textarea, .project-card"
  );

  clickableElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      follower.style.transform = "translate(-50%, -50%) scale(1.5)";
      follower.style.opacity = "0.3";
    });

    el.addEventListener("mouseleave", () => {
      follower.style.transform = "translate(-50%, -50%) scale(1)";
      follower.style.opacity = "0.5";
    });
  });
}

// ===================================
// Scroll to Top Button
// ===================================
function initScrollToTop() {
  const scrollBtn = document.getElementById("scroll-to-top");

  if (!scrollBtn) return;

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.add("visible");
    } else {
      scrollBtn.classList.remove("visible");
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ===================================
// Update Footer Year
// ===================================
function updateFooterYear() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ===================================
// Performance Optimization
// ===================================
// Lazy load images
document.addEventListener("DOMContentLoaded", () => {
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          observer.unobserve(img);
        }
      });
    });

    const lazyImages = document.querySelectorAll("img.lazy");
    lazyImages.forEach((img) => imageObserver.observe(img));
  }
});

// ===================================
// Analytics (Optional)
// ===================================
function trackEvent(category, action, label) {
  // Google Analytics or other analytics
  if (typeof gtag !== "undefined") {
    gtag("event", action, {
      event_category: category,
      event_label: label,
    });
  }
  console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track button clicks
document.addEventListener("DOMContentLoaded", () => {
  const trackableButtons = document.querySelectorAll(
    ".btn, .project-link, .social-link"
  );

  trackableButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const text =
        button.textContent.trim() || button.getAttribute("aria-label");
      trackEvent("Button", "Click", text);
    });
  });
});

// ===================================
// Error Handling
// ===================================
window.addEventListener("error", (e) => {
  console.error("JavaScript Error:", e.message);
});

// ===================================
// Service Worker (for PWA - Optional)
// ===================================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // navigator.serviceWorker.register('/sw.js')
    //     .then(registration => {
    //         console.log('Service Worker registered:', registration);
    //     })
    //     .catch(error => {
    //         console.log('Service Worker registration failed:', error);
    //     });
  });
}

// ===================================
// Console Easter Egg
// ===================================
console.log(
  "%c👋 Hello, Fellow Developer!",
  "color: #6366f1; font-size: 24px; font-weight: bold;"
);
console.log(
  "%cInterested in the code? Check out the repository!",
  "color: #14b8a6; font-size: 16px;"
);
console.log(
  "%cBuilt with ❤️ by Imam Taufiq Hermawan",
  "color: #ec4899; font-size: 14px;"
);
console.log(
  "%c🚀 Let's connect on LinkedIn: https://www.linkedin.com/in/imam-taufiq-hermawan-b23402103/",
  "color: #0077b5; font-size: 14px;"
);
