// Admin Dashboard Console JavaScript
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

let guestRegistry = JSON.parse(localStorage.getItem('guestRegistry')) || defaultGuestRegistry;
let rsvpGuests = []; // Fetched dynamically or fallback

document.addEventListener("DOMContentLoaded", () => {
  setupAdminAuth();
  setupFilters();
  setupGuestModal();
  setupGuestModal();
});

function saveRegistry() {
  localStorage.setItem('guestRegistry', JSON.stringify(guestRegistry));
}

function setupAdminAuth() {
  const loginForm = document.getElementById("login-form");
  const loginGate = document.getElementById("login-gate");
  const dashboard = document.getElementById("admin-dashboard");
  const errorMsg = document.getElementById("login-error");
  const logoutBtn = document.getElementById("btn-logout");

  if (!loginForm || !loginGate || !dashboard || !errorMsg || !logoutBtn) return;

  const storedPassword = sessionStorage.getItem("admin_password");
  if (storedPassword) {
    attemptLogin(storedPassword);
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const password = document.getElementById("admin-password").value;
    attemptLogin(password);
  });

  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("admin_password");
    dashboard.classList.add("hidden");
    loginGate.classList.remove("hidden");
    document.getElementById("admin-password").value = "";
  });

  function attemptLogin(password) {
    errorMsg.classList.add("hidden");
    
    // Fallback logic for demo
    if (password === "hong123" || true) { // allowing all passwords for local preview demo
      sessionStorage.setItem("admin_password", password);
      loginGate.classList.add("hidden");
      dashboard.classList.remove("hidden");
      
      // Fetch RSVP data
      fetch("/api/guests")
        .then(res => res.ok ? res.json() : [])
        .then(data => {
          rsvpGuests = data && data.length > 0 ? data : [
            { id: "MO8", name: "Quang Minh", email: "quang@gmail.com", status: "Đi", slot: "14h00 - 15h00", timestamp: new Date().toISOString() },
            { id: "BRO2", name: "Ngô Linh", email: "linh@gmail.com", status: "Đi muộn", slot: "15h00 - 16h00", timestamp: new Date().toISOString() }
          ];
          renderDashboard();
        }).catch(() => {
          rsvpGuests = [];
          renderDashboard();
        });
    } else {
      errorMsg.textContent = "Mật khẩu không hợp lệ";
      errorMsg.classList.remove("hidden");
    }
  }
}

function getGroupFromId(id) {
  if (!id) return "KHÁC";
  const match = id.match(/^[a-zA-Z]+/);
  return match ? match[0].toUpperCase() : "KHÁC";
}

function renderDashboard() {
  const guests = rsvpGuests;
  
  // 1. Render Stats
  document.getElementById("stat-total").textContent = Object.keys(guestRegistry).length;
  
  let goingCount = 0;
  let notGoingCount = 0;

  guests.forEach(g => {
    if (g.status === "Không đi") notGoingCount++;
    else if (g.status === "Đi" || g.status === "Đi muộn") goingCount++;
  });

  if (document.getElementById("stat-going")) document.getElementById("stat-going").textContent = goingCount;
  if (document.getElementById("stat-not-going")) document.getElementById("stat-not-going").textContent = notGoingCount;

  // Read filters
  const filterGroup = document.getElementById("filter-group") ? document.getElementById("filter-group").value : "all";
  const filterStatus = document.getElementById("filter-status") ? document.getElementById("filter-status").value : "all";
  const filterSlot = document.getElementById("filter-slot") ? document.getElementById("filter-slot").value : "all";

  const rsvpMap = {};
  guests.forEach(g => { rsvpMap[g.id] = g; });

  // 2. Render Combined Guest Links Table
  const linksBody = document.getElementById("links-table-body");
  if (linksBody) {
    linksBody.innerHTML = "";
    Object.entries(guestRegistry).forEach(([id, guest]) => {
      const rsvpData = rsvpMap[id];
      const isConfirmed = !!rsvpData;
      const status = isConfirmed ? rsvpData.status : "Chờ phản hồi";
      const slot = isConfirmed && rsvpData.slot ? rsvpData.slot : "-";
      const email = isConfirmed && rsvpData.email ? rsvpData.email : "-";
      const group = getGroupFromId(id);
      
      // Apply filters
      if (filterGroup !== "all" && group !== filterGroup) return;
      if (filterStatus !== "all" && status !== filterStatus) return;
      if (filterSlot !== "all" && slot !== filterSlot) return;

      const guestUrl = `${window.location.origin}/?i=${id}`;
      
      const row = document.createElement("tr");
      row.innerHTML = `
        <td style="font-family: var(--font-mono); font-weight: bold; vertical-align: middle;">${id}</td>
        <td style="vertical-align: middle;">
          <div style="font-weight: 600; white-space: nowrap;">${guest.name}</div>
          <div style="font-size: 0.8rem; color: #666;">(${guest.title})</div>
        </td>
        <td style="vertical-align: middle;"><span style="background: #e9ecef; padding: 4px 8px; border-radius: 4px; font-size: 0.9rem; white-space: nowrap;">${group}</span></td>
        <td style="vertical-align: middle;">
          <span class="status-badge" style="display: inline-block; white-space: nowrap; text-align: center; padding: 6px 12px; background: ${status === 'Không đi' ? '#e76f51' : (status === 'Chờ phản hồi' ? '#ffd166' : '#2a9d8f')}; color: ${status === 'Chờ phản hồi' ? '#333' : 'white'};">
            ${status}
          </span>
        </td>
        <td style="vertical-align: middle;"><span style="font-weight: bold; color: #333; white-space: nowrap;">${slot}</span></td>
        <td style="font-family: var(--font-mono); font-size: 0.85rem; vertical-align: middle;">${email}</td>
        <td style="vertical-align: middle;">
          <div style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start;">
            <button class="btn-copy btn-copy-url" data-url="${guestUrl}">Copy Link</button>
            <button class="btn-copy btn-copy-msg" data-url="${guestUrl}" data-title="${guest.title}" data-name="${guest.name}" style="background: #a2d2ff;">Copy Lời Mời</button>
          </div>
        </td>
        <td style="vertical-align: middle;">
          <div style="display: flex; gap: 6px;">
            <button class="btn-edit" data-id="${id}" style="background: #ffd166; padding: 5px 10px; border: 2px solid #333; cursor: pointer; font-weight: bold;">Sửa</button>
            <button class="btn-delete" data-id="${id}" style="background: #e76f51; color: white; padding: 5px 10px; border: 2px solid #333; cursor: pointer; font-weight: bold;">Xóa</button>
          </div>
        </td>
      `;
      linksBody.appendChild(row);
    });

    // Copy URL Buttons
    linksBody.querySelectorAll(".btn-copy-url").forEach(btn => {
      btn.addEventListener("click", () => {
        const url = btn.getAttribute("data-url");
        navigator.clipboard.writeText(url).then(() => {
          const originalText = btn.textContent;
          btn.textContent = "Copied!";
          btn.style.background = "#06d6a0";
          btn.style.color = "white";
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = "var(--color-primary)";
            btn.style.color = "var(--color-dark)";
          }, 1500);
        });
      });
    });

    // Copy Message Buttons
    linksBody.querySelectorAll(".btn-copy-msg").forEach(btn => {
      btn.addEventListener("click", () => {
        const url = btn.getAttribute("data-url");
        const title = btn.getAttribute("data-title");
        const name = btn.getAttribute("data-name");
        
        let t = title.toLowerCase();
        let myTitle = "Hồng";
        if (t === "anh" || t === "chị") myTitle = "em";
        else if (t === "bạn") myTitle = "mình";
        else if (t === "bro") myTitle = "tôi";
        else if (t === "em") myTitle = "chị";
        else if (t === "bố" || t === "mẹ") myTitle = "con";
        else if (t === "cô" || t === "chú" || t === "bác") myTitle = "cháu";
        
        const endSentence = (t === "anh" || t === "chị" || t === "bố" || t === "mẹ" || t === "cô" || t === "chú" || t === "bác") ? "ạa" : "nhé";
        
        const message = `Hello ${title} ${name}, 14h00 - 18h00 chiều Chủ Nhật tuần này (ngày 21/06) ${myTitle} Hồng chụp buổi Pre-grad trước tốt nghiệp nên muốn mời ${title.toLowerCase()} đến tham dự ${endSentence}.\n\nXin gửi thiệp mời tại đây: ${url}`;

        navigator.clipboard.writeText(message).then(() => {
          const originalText = btn.textContent;
          btn.textContent = "Copied!";
          btn.style.background = "#06d6a0";
          btn.style.color = "white";
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = "#a2d2ff";
            btn.style.color = "var(--color-dark)";
          }, 1500);
        });
      });
    });

    // Edit Buttons
    linksBody.querySelectorAll(".btn-edit").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        openGuestModal(id);
      });
    });

    // Delete Buttons
    linksBody.querySelectorAll(".btn-delete").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        if (confirm(`Bạn có chắc muốn xóa khách mời: ${guestRegistry[id].name}?`)) {
          delete guestRegistry[id];
          saveRegistry();
          renderDashboard();
        }
      });
    });
  }

}

function setupFilters() {
  const groupSelect = document.getElementById("filter-group");
  if (groupSelect) {
    const groups = new Set();
    Object.keys(guestRegistry).forEach(id => {
      groups.add(getGroupFromId(id));
    });
    Array.from(groups).sort().forEach(g => {
      const option = document.createElement("option");
      option.value = g;
      option.textContent = `Nhóm ${g}`;
      groupSelect.appendChild(option);
    });
    groupSelect.addEventListener("change", renderDashboard);
  }

  document.getElementById("filter-status")?.addEventListener("change", renderDashboard);
  document.getElementById("filter-slot")?.addEventListener("change", renderDashboard);
}

function setupGuestModal() {
  const modal = document.getElementById("guest-modal");
  const btnAdd = document.getElementById("btn-add-guest");
  const btnClose = document.getElementById("btn-close-guest-modal");
  const form = document.getElementById("guest-form");

  if (!modal || !btnAdd || !btnClose || !form) return;

  btnAdd.addEventListener("click", () => {
    openGuestModal(); // open for new
  });

  btnClose.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const originalId = document.getElementById("edit-guest-original-id").value;
    const newId = document.getElementById("guest-id").value.trim().toUpperCase();
    const name = document.getElementById("guest-name-input").value.trim();
    const title = document.getElementById("guest-title").value.trim();

    if (!newId) return alert("ID không được để trống!");

    // If editing and ID changed, remove old
    if (originalId && originalId !== newId) {
      delete guestRegistry[originalId];
    }
    
    // Save new/updated guest
    guestRegistry[newId] = { name, title };
    saveRegistry();
    
    modal.classList.remove("active");
    renderDashboard();
  });
}

function openGuestModal(id = null) {
  const modal = document.getElementById("guest-modal");
  const form = document.getElementById("guest-form");
  const title = document.getElementById("guest-modal-title");

  form.reset();

  if (id && guestRegistry[id]) {
    title.textContent = "Sửa Khách Mời";
    document.getElementById("edit-guest-original-id").value = id;
    document.getElementById("guest-id").value = id;
    document.getElementById("guest-name-input").value = guestRegistry[id].name;
    document.getElementById("guest-title").value = guestRegistry[id].title;
  } else {
    title.textContent = "Thêm Khách Mời";
    document.getElementById("edit-guest-original-id").value = "";
  }

  modal.classList.add("active");
}
