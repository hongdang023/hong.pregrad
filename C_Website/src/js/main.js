// Pregrad Graduation Invitation SPA Logic


// Guest database imported from CSV for local/offline personalization fallback
const defaultGuestRegistry = {
  "MO1": { name: "Chi Nguyen", title: "Chị" },
  "MO2": { name: "Dương Wendy", title: "Chị" },
  "MO3": { name: "Hương Thảo Phương", title: "Chị" },
  "MO4": { name: "Hà Linh", title: "Chị" },
  "MO5": { name: "Mai Doris", title: "Chị" },
  "MO6": { name: "Phon", title: "Chị" },
  "MO7": { name: "Nhật Anh", title: "Anh" },
  "MO8": { name: "Quang Minh", title: "Anh" },
  "MO9": { name: "Điện Quang", title: "Bạn" },
  "MO10": { name: "Quang The1ight", title: "Anh" },
  "MO11": { name: "Duy Phong", title: "Bạn" },
  "MO12": { name: "Trang", title: "Chị" },
  "MO13": { name: "Quỳnh", title: "Chị" },
  "BRO2": { name: "Ngô Linh", title: "Bro" },
  "BRO3": { name: "Hoàng Anh", title: "Bro" },
  "BRO4": { name: "Thảo", title: "Bro" },
  "BRO5": { name: "Mai Hồng", title: "Bro" },
  "DDVT2": { name: "Vio", title: "Bạn" },
  "DDVT3": { name: "Hương Quỳnh", title: "Bố" },
  "DDVT4": { name: "Dung Đá", title: "Bạn" },
  "APDUI2": { name: "Hịt", title: "Bạn" },
  "APDUI3": { name: "Meo", title: "Bạn" },
  "APDUI4": { name: "Nguyên", title: "Bạn" },
  "APDUI5": { name: "Duy", title: "Bạn" },
  "APDUI6": { name: "Sịp", title: "Bạn" },
  "APDUI7": { name: "Giang", title: "Bạn" },
  "POC1": { name: "Thanh Mai", title: "Bro" },
  "POC2": { name: "James", title: "Bro" },
  "POC3": { name: "Vân Hà", title: "Bro" },
  "BRODH1": { name: "Dương", title: "Bro" },
  "BRODH2": { name: "Mai Hồng", title: "Bạn" },
  "BRODH3": { name: "Trà My", title: "Bạn" },
  "CONAN1": { name: "Đắc", title: "Anh" },
  "CONAN2": { name: "Thông Phan", title: "Anh" },
  "CONAN3": { name: "Phan Việt", title: "Anh" },
  "VVP1": { name: "Nhi", title: "Chị" },
  "VVP2": { name: "Quỳnh Chi", title: "Em" },
  "UY1": { name: "Lan Phương", title: "Em" },
  "UY2": { name: "Hải Dương", title: "Em" },
  "ODDIE1": { name: "Ngọc", title: "Bạn" },
  "ODDIE2": { name: "Vân Anh", title: "Chị" },
  "ODDIE3": { name: "Trang", title: "Chị" },
  "B1": { name: "Bách", title: "Bạn" },
  "B2": { name: "Cà", title: "Chị" }
};

const guestRegistry = JSON.parse(localStorage.getItem('guestRegistry')) || defaultGuestRegistry;

// Save to local storage for the first time if not exists so admin can edit it
if (!localStorage.getItem('guestRegistry')) {
  localStorage.setItem('guestRegistry', JSON.stringify(defaultGuestRegistry));
}

// Initial Mock RSVP'd Guest List
let rsvpGuests = [
  { id: "MO1", name: "Chi Nguyen", group: "Khác", slot: "Cả buổi", status: "Đi" },
  { id: "MO8", name: "Quang Minh", group: "Đại học", slot: "Khung giờ 1", status: "Đi" },
  { id: "BRO2", name: "Ngô Linh", group: "Cấp 3", slot: "Khung giờ 2", status: "Đi" },
  { id: "DDVT2", name: "Vio", group: "Cấp 3", slot: "Khung giờ 3", status: "Đi" },
  { id: "APDUI3", name: "Meo", group: "Đại học", slot: "Cả buổi", status: "Đi" },
  { id: "BRODH1", name: "Dương", group: "Đại học", slot: "Khung giờ 2", status: "Đi" }
];

let currentGuestInfo = { id: "", name: "bạn", title: "bạn", groupPrefix: "" };

document.addEventListener("DOMContentLoaded", () => {
  setupPersonalization();
  setupIntroScreen();
  setupAudioPlayer();
  setupAccordion();
  setupRsvpForm();
  setupGuestList();
  
  // Loader Fade Out
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.style.opacity = "0";
      loader.style.visibility = "hidden";
    }
  }, 1200);

  // Footer Back To Top
  document.getElementById("back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// 1. Personalization from URL parameters
function setupPersonalization() {
  const urlParams = new URLSearchParams(window.location.search);
  const guestId = urlParams.get("i") || urlParams.get("guest");
  
  if (guestId && guestRegistry[guestId]) {
    const guest = guestRegistry[guestId];
    currentGuestInfo = { 
      id: guestId, 
      name: guest.name, 
      title: guest.title, 
      groupPrefix: guestId.replace(/[0-9]/g, '') // Extract prefix like 'MO', 'BRO'
    };
    
    // Update Greeting text in RSVP Form
    const greetingText = `Xác Nhận Tham Dự | Chào ${guest.title} ${guest.name}!`;
    const formTitle = document.getElementById("invitation-text");
    if (formTitle) formTitle.textContent = greetingText;
    
    // Update Invitation Letter text in Section 1
    const inviteGreeting = document.getElementById("invitation-greeting");
    if (inviteGreeting) inviteGreeting.textContent = `Thân gửi ${guest.title} ${guest.name},`;

    const inviteBody = document.getElementById("invitation-body");
    if (inviteBody) {
      inviteBody.innerHTML = inviteBody.innerHTML.replace(/bạn/g, `${guest.title} ${guest.name}`);
    }
  }
}

// 2. Responsive Intro Screen Video Setup & Navigation
function setupIntroScreen() {
  const isMobile = window.innerWidth < 768;
  const videoEl = document.getElementById("intro-video");
  if (videoEl) {
    videoEl.src = isMobile ? "/B_Input/Website (mobile).mp4" : "/B_Input/Website (laptop).mp4";
  }

  // Set correct Section 2 photo paths based on device size
  const sqPhoto = document.getElementById("photo-sq");
  const vertPhoto = document.getElementById("photo-vert");
  if (isMobile && sqPhoto && vertPhoto) {
    sqPhoto.src = "/assets/mobile_photo_square.jpg";
    vertPhoto.src = "/assets/mobile_photo_vertical.jpg";
  }

  // CTA Click -> Hide intro, unlock scroll
  const btnOpen = document.getElementById("btn-open-invite");
  if (btnOpen) {
    btnOpen.addEventListener("click", () => {
      const introScreen = document.getElementById("intro-screen");
      if (introScreen) introScreen.classList.add("hidden");
      document.body.classList.remove("locked");
      
      // Auto-play music if not playing yet
      const music = document.getElementById("bg-music");
      if (music && music.paused) {
        document.getElementById("music-toggle").click();
      }
    });
  }
}

// 2. Responsive Hero SVG loader
function loadHeroSvg() {
  const container = document.getElementById("hero-svg-container");
  if (!container) return;

  const isMobile = window.innerWidth < 768;
  const svgPath = isMobile ? "/assets/mobile_4.svg" : "/assets/laptop_1.svg";
  
  // Set correct Section 2 photo paths based on device size
  const sqPhoto = document.getElementById("photo-sq");
  const vertPhoto = document.getElementById("photo-vert");
  if (isMobile && sqPhoto && vertPhoto) {
    sqPhoto.src = "/assets/mobile_photo_square.jpg";
    vertPhoto.src = "/assets/mobile_photo_vertical.jpg";
  }

  fetch(svgPath)
    .then(response => {
      if (!response.ok) throw new Error("SVG load failed");
      return response.text();
    })
    .then(svgText => {
      container.innerHTML = svgText;
      animateHeroElements();
    })
    .catch(err => {
      console.error("Error loading Hero SVG:", err);
      // Fallback plain layout if SVG fails
      container.innerHTML = `
        <div style="padding: 100px 20px; text-align: center;">
          <h1 style="font-family: var(--font-title); font-size: 4rem; color: var(--color-secondary);">PRE GRAD</h1>
          <h2 style="font-family: var(--font-sans); font-size: 1.8rem; margin-top: 15px; background: var(--color-primary); display: inline-block; padding: 10px 20px; border: var(--border-thick);">You are invited!</h2>
        </div>
      `;
    });
}

// 3. GSAP animations (removed inside hero, now handling scroll only)
function animateHeroElements() {
  // Kept for backward compatibility if needed elsewhere
}

// 4. Audio Player Manager
function setupAudioPlayer() {
  const music = document.getElementById("bg-music");
  const btn = document.getElementById("music-toggle");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  
  if (!music || !btn) return;
  
  let hasInteracted = false;

  function togglePlay() {
    if (music.paused) {
      music.play().then(() => {
        btn.classList.add("playing");
        iconPlay.style.display = "none";
        iconPause.style.display = "block";
      }).catch(err => console.log("Audio play blocked:", err));
    } else {
      music.pause();
      btn.classList.remove("playing");
      iconPlay.style.display = "block";
      iconPause.style.display = "none";
    }
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    hasInteracted = true;
    togglePlay();
  });

  // Autoplay fallback: start playing on first click anywhere on page
  document.body.addEventListener("click", () => {
    if (!hasInteracted && music.paused) {
      hasInteracted = true;
      togglePlay();
    }
  }, { once: true });
}

// 5. Accordion (FAQs)
function setupAccordion() {
  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const content = header.nextElementSibling;
      const isActive = item.classList.contains("active");

      // Close all other items
      document.querySelectorAll(".accordion-item").forEach(el => {
        el.classList.remove("active");
        el.querySelector(".accordion-content").style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

// 6. RSVP Form & Google Calendar Redirect
function setupRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const modal = document.getElementById("success-modal");
  const closeModal = document.getElementById("close-modal");
  const gcalBtn = document.getElementById("gcal-btn");
  
  if (!form || !modal || !closeModal || !gcalBtn) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const status = document.getElementById("guest-status").value;
    const email = document.getElementById("guest-email").value.trim();
    const slot = document.getElementById("guest-time").value;
    
    const submitBtn = form.querySelector("button[type='submit']");
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi đăng ký...";

    const rsvpData = { 
      id: currentGuestInfo.id,
      name: currentGuestInfo.name, 
      email, 
      status, 
      slot 
    };

    // Async submission to serverless function
    fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rsvpData)
    })
    .then(res => {
      return res.ok ? res.json() : { success: true };
    })
    .then(() => {
      // Add guest to local grid list for instantaneous feedback
      rsvpGuests.unshift({ id: currentGuestInfo.id, name: currentGuestInfo.name, slot, status });
      renderGuestList();
      
      // Configure dynamic Google Calendar URL
      const encodedTitle = encodeURIComponent("Lễ Tốt Nghiệp của Hồng 🎓");
      const encodedDetails = encodeURIComponent(`Đến chúc mừng và chụp ảnh kỷ yếu cùng Hồng nhé!\nKhung giờ đã chọn: ${slot}\nSố điện thoại liên hệ: 0985.679.417\nLối vào: Cổng Trần Đại Nghĩa hoặc Phố Vọng.`);
      const encodedLoc = encodeURIComponent("Đại học Kinh tế Quốc dân (NEU), Trần Đại Nghĩa, Đồng Tâm, Hai Bà Trưng, Hà Nội");
      const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodedTitle}&dates=20260621T140000/20260621T180000&details=${encodedDetails}&location=${encodedLoc}`;
      
      gcalBtn.href = gcalUrl;
      
      // Reset form and show modal
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      modal.classList.add("active");
    })
    .catch(err => {
      console.warn("API error, using fallback offline mode:", err);
      rsvpGuests.unshift({ id: currentGuestInfo.id, name: currentGuestInfo.name, slot, status });
      renderGuestList();
      modal.classList.add("active");
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    });
  });

  closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
  });
}

// 7. Guest List Rendering and Filter Tabs
function setupGuestList() {
  // Load actual guests from API on load
  fetch("/api/guests")
    .then(res => res.ok ? res.json() : [])
    .then(data => {
      if (data && data.length > 0) {
        rsvpGuests = data;
      }
      renderGuestList();
    })
    .catch(() => {
      // Offline fallback already loaded in memory
      // Ensure the status is set so filtering doesn't exclude them
      rsvpGuests = rsvpGuests.map((g, idx) => ({...g, id: g.id || ("MO" + idx), status: g.status || "Đi"}));
      renderGuestList();
    });
}

function renderGuestList() {
  const container = document.getElementById("guest-grid-container");
  if (!container) return;

  container.innerHTML = "";

  // FR1.6 Logic: Filter only guests belonging to the same group prefix
  // If no guest is logged in (no prefix), show none or show all? We show none.
  const prefix = currentGuestInfo.groupPrefix;
  
  const filtered = rsvpGuests.filter(g => {
    // Only show if the guest is attending and has the same ID prefix
    if (!prefix) return false; // Prevent unauthorized viewing
    if (g.status === "Không đi") return false;
    if (g.id && g.id.startsWith(prefix)) return true;
    return false;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="guest-card" style="grid-column: 1/-1; min-height: 50px;">Chưa có khách mời nhóm này xác nhận.</div>`;
    return;
  }

  filtered.forEach(guest => {
    const card = document.createElement("div");
    card.className = "guest-card";
    
    // Set random slight rotation for retro sticker collage aesthetic
    const randomRotation = Math.random();
    card.style.setProperty("--random-rotation", randomRotation);
    
    card.innerHTML = `
      <div style="font-weight: 800; font-size: 1.1rem; color: var(--color-dark);">${guest.name}</div>
      <div style="font-size: 0.8rem; font-family: var(--font-mono); color: #666; margin-top: 5px; background: rgba(30,30,30,0.05); padding: 2px 8px; border-radius: 4px;">
        ${guest.slot}
      </div>
    `;
    container.appendChild(card);
  });
}

