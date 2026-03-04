// FAQ Toggle Functionality
function toggleFaq(element) {
  const faqItem = element.parentElement;
  const answer = faqItem.querySelector(".faq-answer");
  const toggle = element.querySelector(".faq-toggle");

  // Close all other FAQs
  document.querySelectorAll(".faq-item").forEach((item) => {
    if (item !== faqItem) {
      item.querySelector(".faq-question").classList.remove("expanded");
      item.querySelector(".faq-answer").classList.remove("expanded");
      item.querySelector(".faq-toggle").classList.remove("expanded");
    }
  });

  // Toggle current FAQ
  element.classList.toggle("expanded");
  answer.classList.toggle("expanded");
  toggle.classList.toggle("expanded");
}

// Applications Slider
function slideApplications(direction) {
  const slider = document.getElementById("applicationsSlider");
  const scrollAmount = 436; // card width + gap

  if (direction === "next") {
    slider.scrollLeft += scrollAmount;
  } else {
    slider.scrollLeft -= scrollAmount;
  }
}

// Process Step Selection
const processSteps = [
  {
    title: "High-Grade Raw Material Selection",
    text: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
    features: ["PE100 grade material", "Optimal molecular weight distribution"],
  },
  {
    title: "Precision Extrusion Process",
    text: "Advanced extrusion technology ensures consistent wall thickness and optimal material distribution throughout the pipe structure.",
    features: ["Temperature controlled extrusion", "Consistent wall thickness"],
  },
  {
    title: "Controlled Cooling System",
    text: "Gradual cooling process maintains structural integrity and prevents internal stress formation in the pipe walls.",
    features: ["Gradual temperature reduction", "Stress-free cooling"],
  },
  {
    title: "Vacuum Sizing Technology",
    text: "Precision sizing ensures exact outer diameter specifications while maintaining perfect roundness and dimensional accuracy.",
    features: ["Exact diameter control", "Perfect roundness"],
  },
  {
    title: "Comprehensive Quality Control",
    text: "Multi-point quality checks ensure every pipe meets international standards and customer specifications.",
    features: ["Dimensional verification", "Pressure testing"],
  },
  {
    title: "Permanent Marking System",
    text: "Laser marking provides permanent identification including size, pressure rating, and manufacturing details.",
    features: ["Laser marking technology", "Permanent identification"],
  },
  {
    title: "Precision Cutting",
    text: "Automated cutting systems ensure clean, square cuts to specified lengths with minimal material waste.",
    features: ["Automated cutting", "Precise length control"],
  },
  {
    title: "Protective Packaging",
    text: "Specialized packaging protects pipes during transport and storage while maintaining product integrity.",
    features: ["Protective wrapping", "Secure bundling"],
  },
];

function selectProcessStep(element, stepIndex) {
  // Remove active class from all steps
  document.querySelectorAll(".process-step").forEach((step) => {
    step.classList.remove("active");
  });

  // Add active class to selected step
  element.classList.add("active");

  // Update content
  const step = processSteps[stepIndex];
  document.querySelector(".process-content-title").textContent = step.title;
  document.querySelector(".process-content-text").textContent = step.text;

  // Update features
  const featuresContainer = document.querySelector(".process-features");
  featuresContainer.innerHTML = step.features
    .map(
      (feature) => `
        <div class="process-feature">
          <img src="/images/img_checkcircle.svg" alt="Check" class="feature-icon" width="16" height="16">
          <span class="process-feature-text">${feature}</span>
        </div>
      `,
    )
    .join("");
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Product image carousel and zoom
const mainImageContainer = document.querySelector(".main-image-container");
const thumbnails = document.querySelectorAll(".thumbnail");
const prevButton = document.querySelector(".gallery-controls.prev");
const nextButton = document.querySelector(".gallery-controls.next");

const galleryImages = [
  "./assets/images/img_0x0.png",
  "./assets/images/img_frame_2147223897.png",
  "./assets/images/img_fishnet_manufacturing_image_1_1.png",
  "./assets/images/img_smart_indian_en.png",
  "./assets/images/img_smart_indian_en_174x348.png",
  "./assets/images/img_frame_2147224842.png",
];

let currentGalleryIndex = 0;

function renderGallery() {
  if (!mainImageContainer || thumbnails.length === 0) return;

  const safeIndex =
    ((currentGalleryIndex % galleryImages.length) + galleryImages.length) %
    galleryImages.length;
  const currentSrc = galleryImages[safeIndex];

  mainImageContainer.style.backgroundImage = `url('${currentSrc}')`;

  thumbnails.forEach((thumb, idx) => {
    const imgSrc = galleryImages[idx % galleryImages.length];
    thumb.style.backgroundImage = `url('${imgSrc}')`;
    thumb.classList.toggle("active", idx === safeIndex);
  });
}

if (prevButton && nextButton && mainImageContainer && thumbnails.length) {
  renderGallery();

  prevButton.addEventListener("click", () => {
    currentGalleryIndex -= 1;
    renderGallery();
  });

  nextButton.addEventListener("click", () => {
    currentGalleryIndex += 1;
    renderGallery();
  });

  thumbnails.forEach((thumb, idx) => {
    thumb.addEventListener("click", () => {
      currentGalleryIndex = idx;
      renderGallery();
    });
  });

  mainImageContainer.addEventListener("mouseenter", () => {
    mainImageContainer.classList.add("zoomed");
  });

  mainImageContainer.addEventListener("mouseleave", () => {
    mainImageContainer.classList.remove("zoomed");
    mainImageContainer.style.backgroundPosition = "center";
  });

  mainImageContainer.addEventListener("mousemove", (event) => {
    if (!mainImageContainer.classList.contains("zoomed")) return;
    const rect = mainImageContainer.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    mainImageContainer.style.backgroundPosition = `${x}% ${y}%`;
  });
}

// Form submission
document.querySelector(".form-group").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for your inquiry! We will contact you soon.");
});

// Email signup
document.querySelector(".email-submit").addEventListener("click", function (e) {
  e.preventDefault();
  const email = document.querySelector(".email-input").value;
  if (email) {
    alert("Thank you! We will send you the catalogue shortly.");
    document.querySelector(".email-input").value = "";
  }
});

// Mobile navigation toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

// Sticky header on scroll beyond first fold
const header = document.querySelector(".header");

if (header) {
  const updateHeaderStickyState = () => {
    const triggerPoint = window.innerHeight * 0.7;
    if (window.scrollY > triggerPoint) {
      header.classList.add("header--sticky");
    } else {
      header.classList.remove("header--sticky");
    }
  };

  window.addEventListener("scroll", updateHeaderStickyState);
  window.addEventListener("load", updateHeaderStickyState);
}
