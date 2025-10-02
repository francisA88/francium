// Theme Toggle Functionality
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem("theme") || "light"
    this.themeToggle = document.getElementById("themeToggle")
    this.init()
  }

  init() {
    this.setTheme(this.theme)
    this.themeToggle.addEventListener("click", () => this.toggleTheme())
  }

  setTheme(theme) {
    this.theme = theme
    document.documentElement.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)

    const themeIcon = this.themeToggle.querySelector(".theme-icon")
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙"
  }

  toggleTheme() {
    const newTheme = this.theme === "light" ? "dark" : "light"
    this.setTheme(newTheme)
  }
}

// Project Filter Functionality (for projects page)
class ProjectFilter {
  constructor() {
    this.filterButtons = document.querySelectorAll(".filter-btn")
    this.projectCards = document.querySelectorAll(".project-card-full")
    this.init()
  }

  init() {
    if (this.filterButtons.length === 0) return

    this.filterButtons.forEach((button) => {
      button.addEventListener("click", (e) => this.handleFilter(e))
    })
  }

  handleFilter(e) {
    const filterValue = e.target.getAttribute("data-filter")

    // Update active button
    this.filterButtons.forEach((btn) => btn.classList.remove("active"))
    e.target.classList.add("active")

    // Filter projects
    this.projectCards.forEach((card) => {
      const category = card.getAttribute("data-category")

      if (filterValue === "all" || category === filterValue) {
        card.style.display = "block"
        card.classList.remove("hidden")
      } else {
        card.style.display = "none"
        card.classList.add("hidden")
      }
    })
  }
}

// Smooth Scrolling for Navigation Links
class SmoothScroll {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault()
        const target = document.querySelector(anchor.getAttribute("href"))
        if (target) {
          const offsetTop = target.offsetTop - 80 // Account for fixed nav
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          })
        }
      })
    })
  }
}

// Intersection Observer for Animations
class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
    this.init()
  }

  init() {
    if ("IntersectionObserver" in window) {
      this.observer = new IntersectionObserver(this.handleIntersection.bind(this), this.observerOptions)

      // Observe elements
      document.querySelectorAll(".project-card, .project-card-full, .about-content, .hero-content").forEach((el) => {
        this.observer.observe(el)
      })
    }
  }

  handleIntersection(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }
}

// Navigation Background on Scroll
class NavigationScroll {
  constructor() {
    this.nav = document.querySelector(".nav")
    this.init()
  }

  init() {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        this.nav.style.backgroundColor = "var(--secondary-bg)"
        this.nav.style.boxShadow = "var(--shadow-medium)"
      } else {
        this.nav.style.backgroundColor = "var(--secondary-bg)"
        this.nav.style.boxShadow = "none"
      }
    })
  }
}

// Initialize all functionality when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new ThemeManager()
  new ProjectFilter()
  new SmoothScroll()
  new ScrollAnimations()
  new NavigationScroll()

  // Add initial animation styles
  document.querySelectorAll(".project-card, .project-card-full, .about-content, .hero-content").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  })
})

// Handle form submissions and other interactions
document.addEventListener("click", (e) => {
  // Handle any additional click events
  if (e.target.classList.contains("cta-button")) {
    // Add any analytics or tracking here
    console.log("CTA button clicked")
  }
})

// Performance optimization: Lazy load images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src || img.src
        img.classList.remove("lazy")
        observer.unobserve(img)
      }
    })
  })

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img)
  })
}
