// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("mainNavbar")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const offsetTop = target.offsetTop - 80 // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Contact form handling
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault()

  // Get form data
  const formData = new FormData(this)
  const name = formData.get("name")
  const email = formData.get("email")
  const message = formData.get("message")

  // Simple validation
  if (!name || !email || !message) {
    alert("Por favor, preencha todos os campos.")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert("Por favor, insira um e-mail válido.")
    return
  }

  // Simulate form submission
  const submitBtn = this.querySelector('button[type="submit"]')
  const originalText = submitBtn.innerHTML

  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...'
  submitBtn.disabled = true

  // Simulate API call
  setTimeout(() => {
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
    this.reset()
    submitBtn.innerHTML = originalText
    submitBtn.disabled = false
  }, 2000)
})

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const elementsToAnimate = document.querySelectorAll(".pricing-card, .testimonial-card, .contact-form")
  elementsToAnimate.forEach((el) => {
    observer.observe(el)
  })
})

// Pricing card hover effects
document.querySelectorAll(".pricing-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", function () {
    if (!this.classList.contains("featured")) {
      this.style.transform = "translateY(0) scale(1)"
    } else {
      this.style.transform = "translateY(0) scale(1.05)"
    }
  })
})

// Auto-advance testimonials carousel
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#testimonialsCarousel")
  if (carousel) {
    const bootstrap = window.bootstrap // Declare the bootstrap variable
    const bsCarousel = new bootstrap.Carousel(carousel, {
      interval: 5000,
      wrap: true,
    })
  }
})

// Add click tracking for CTA buttons
document.querySelectorAll('a[href="#pricing"], a[href="#contact"]').forEach((button) => {
  button.addEventListener("click", function () {
    console.log("CTA clicked:", this.textContent.trim())
    // Here you could add analytics tracking
  })
})

// Mobile menu close on link click
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbarCollapse = document.querySelector(".navbar-collapse")
    if (navbarCollapse.classList.contains("show")) {
      const bootstrap = window.bootstrap // Declare the bootstrap variable
      const bsCollapse = new bootstrap.Collapse(navbarCollapse)
      bsCollapse.hide()
    }
  })
})

// Checkout system
let selectedProductData = {}
const bootstrap = window.bootstrap // Declare the bootstrap variable

function openCheckout(productName, price, specs) {
  selectedProductData = {
    name: productName,
    price: price,
    specs: specs,
  }

  // Update modal content
  document.getElementById("selectedProduct").textContent = productName
  document.getElementById("selectedSpecs").textContent = specs
  document.getElementById("selectedPrice").textContent = `R$ ${price.toLocaleString("pt-BR")}`

  // Show modal
  const modal = new bootstrap.Modal(document.getElementById("checkoutModal"))
  modal.show()
}

function finalizePurchase() {
  const form = document.getElementById("checkoutForm")
  const name = document.getElementById("customerName").value
  const phone = document.getElementById("customerPhone").value
  const email = document.getElementById("customerEmail").value
  const city = document.getElementById("customerCity").value

  // Validate form
  if (!name || !phone || !email || !city) {
    alert("Por favor, preencha todos os campos.")
    return
  }

  // Format WhatsApp message
  const message = `🖥️ *PEDIDO TECHPOWER*

*Produto:* ${selectedProductData.name}
*Preço:* R$ ${selectedProductData.price.toLocaleString("pt-BR")}
*Configuração:* ${selectedProductData.specs}

*Dados do Cliente:*
📝 Nome: ${name}
📱 WhatsApp: ${phone}
📧 E-mail: ${email}
🏙️ Cidade: ${city}

Gostaria de finalizar esta compra!`

  // WhatsApp number (replace with your actual number)
  const whatsappNumber = "5511999999999" // Format: country code + area code + number
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  // Open WhatsApp
  window.open(whatsappUrl, "_blank")

  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById("checkoutModal"))
  modal.hide()

  // Reset form
  form.reset()
}

// Phone mask for Brazilian format
document.getElementById("customerPhone")?.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "")
  value = value.replace(/^(\d{2})(\d)/g, "($1) $2")
  value = value.replace(/(\d)(\d{4})$/, "$1-$2")
  e.target.value = value
})
