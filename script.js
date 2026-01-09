// Quick Navigation Button Toggle
const quickNavBtn = document.getElementById("quickNavBtn")
const quickNavModal = document.getElementById("quickNavModal")

quickNavBtn.addEventListener("click", () => {
  quickNavModal.classList.toggle("show")
})

// Close modal when clicking outside
document.addEventListener("click", (e) => {
  if (!quickNavBtn.contains(e.target) && !quickNavModal.contains(e.target)) {
    quickNavModal.classList.remove("show")
  }
})

// Smooth scrolling for all navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const targetId = this.getAttribute("href")
    const targetElement = document.querySelector(targetId)

    if (targetElement) {
      // Close quick nav modal if open
      quickNavModal.classList.remove("show")

      // Scroll to target with offset for fixed nav
      const offsetTop = targetElement.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Search functionality
const searchInput = document.querySelector(".search-input")
const searchBtn = document.querySelector(".search-btn")

searchBtn.addEventListener("click", performSearch)
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    performSearch()
  }
})

function performSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim()
  if (searchTerm) {
    // Simple search - highlight sections that match
    const sections = ["vestidos", "remeras", "pantalones", "polleras", "gallery"]
    let found = false

    for (const section of sections) {
      if (section.includes(searchTerm) || searchTerm.includes(section)) {
        window.scrollTo({
          top: document.getElementById(section).offsetTop - 80,
          behavior: "smooth",
        })
        found = true
        break
      }
    }

    if (!found) {
      alert("No se encontraron productos que coincidan con tu búsqueda.")
    }
  }
}

// Add to cart functionality
const addToCartButtons = document.querySelectorAll(".add-to-cart")

addToCartButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const productCard = this.closest(".product-card")
    const productName = productCard.querySelector(".product-name").textContent

    // Show modern toast notification
    const toast = document.createElement("div")
    toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #98E37E, #6ECEDA);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: fadeInOut 3s ease-in-out;
        `
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${productName} agregado al carrito!`
    document.body.appendChild(toast)

    // Remove toast after animation
    setTimeout(() => {
      toast.remove()
    }, 3000)
  })
})

// Animation keyframes for toast
const style = document.createElement("style")
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
        10% { opacity: 1; transform: translateX(-50%) translateY(0); }
        90% { opacity: 1; transform: translateX(-50%) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
    }
`
document.head.appendChild(style)

// Mobile dropdown handling for "Ropa" menu
const ropaMenu = document.querySelector(".nav-items li:nth-child(2) .nav-link")
const ropaDropdown = document.querySelector(".nav-items li:nth-child(2) .dropdown")

if (window.innerWidth <= 768) {
  ropaMenu.addEventListener("click", (e) => {
    e.preventDefault()
    if (ropaDropdown.style.display === "block") {
      ropaDropdown.style.display = "none"
    } else {
      ropaDropdown.style.display = "block"
    }
  })
}

const imageModal = document.getElementById("imageModal")
const modalImage = document.getElementById("modalImage")
const modalCaption = document.getElementById("modalCaption")
const closeModal = document.querySelector(".image-modal-close")

// Agregar evento click a todas las imagenes de productos
document.querySelectorAll(".product-image, .gallery-image").forEach((img) => {
  img.addEventListener("click", function () {
    imageModal.style.display = "block"
    modalImage.src = this.src
    modalCaption.textContent = this.alt
  })
})

// Cerrar modal al hacer click en la X
closeModal.addEventListener("click", () => {
  imageModal.style.display = "none"
})

// Cerrar modal al hacer click fuera de la imagen
imageModal.addEventListener("click", (e) => {
  if (e.target === imageModal) {
    imageModal.style.display = "none"
  }
})

// Cerrar modal con la tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && imageModal.style.display === "block") {
    imageModal.style.display = "none"
  }
})

// Add scroll reveal animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fade-in-up")
      }
    })
  },
  { threshold: 0.1 },
)

document.querySelectorAll(".section").forEach((section) => {
  observer.observe(section)
})
