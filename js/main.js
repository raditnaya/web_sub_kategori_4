// State Sistem & Data In-Memory
let currentUser = null; // Menampung data user login

let currentChatPakar = null;
let chatHistories = {
  "Dr. Alex Budi": [
    { sender: "received", text: "Halo! Saya Alex Budi. Ada kendala seputar DevOps/Cloud yang bisa saya bantu?" }
  ],
  "Siti Aminah": [
    { sender: "received", text: "Halo! Saya Siti Aminah, UI/UX Specialist. Ingin berdiskusi seputar desain?" }
  ]
};

let threadsData = [
  {
    id: 1,
    title: "Bagaimana cara mengoptimalkan state management pada React 18 dengan Context API?",
    category: "Teknologi & Coding",
    author: "Rian Ardianto",
    avatar: "https://i.pravatar.cc/150?img=11",
    repliesCount: 2,
    time: "2 jam yang lalu",
    isVerified: true,
    content: "Saya mengalami kendala re-render berlebihan saat mengoper state global ke komponen anak yang berada di kedalaman bertingkat...",
    replies: [
      { author: "Budi Santoso", avatar: "https://i.pravatar.cc/150?img=12", time: "1 jam lalu", content: "Anda bisa memecah Context menjadi beberapa provider terpisah agar re-render hanya terjadi pada komponen yang membutuhkan." },
      { author: "Eka Rahma", avatar: "https://i.pravatar.cc/150?img=32", time: "30 menit lalu", content: "Gunakan useMemo atau library seperti Zustand jika state global sudah terlalu kompleks." }
    ]
  },
  {
    id: 2,
    title: "Bagaimana menentukan rate harga layanan Jasa Freelance Web Development untuk klien luar negeri?",
    category: "Bisnis & Karir",
    author: "Maya Putri",
    avatar: "https://i.pravatar.cc/150?img=3",
    repliesCount: 0,
    time: "5 jam yang lalu",
    isVerified: false,
    content: "Halo rekan-rekan, saya baru mau mencoba mengambil project di Upwork. Bagaimana perhitungan hourly rate yang ideal?",
    replies: []
  }
];

document.addEventListener("DOMContentLoaded", function () {
  console.log("DevExpert Interactive Engine Loaded.");

  // Session User
  const savedUser = sessionStorage.getItem("devExpertUser");
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    updateNavbarUser();
  }

  renderThreads("all");
  setupTabFilters();
  setupFollowButtons();
  setupFaqAccordion();
  setupSearchEngine();
});

// 1. SYSTEM TOAST NOTIFICATION
function showToast(message, type = "info") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-bell'}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// 2. RENDER THREADS (BERSIH TANPA VOTE BOX)
function renderThreads(filterType = "all", searchQuery = "") {
  const container = document.getElementById("threadListContainer");
  if (!container) return;

  let filtered = [...threadsData];

  if (filterType === "unanswered") {
    filtered = threadsData.filter(t => t.repliesCount === 0);
  } else if (filterType === "verified") {
    filtered = threadsData.filter(t => t.isVerified === true);
  }

  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(q) || 
      t.content.toLowerCase().includes(q) || 
      t.category.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="card" style="text-align: center; padding: 3rem 1rem;">
        <i class="fa-solid fa-folder-open" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
        <h3>Tidak Ada Pertanyaan Ditemukan</h3>
        <p style="color: var(--text-muted);">Coba ubah kata kunci pencarian atau filter Anda.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((t, index) => `
    <div class="card thread-card" data-id="${t.id}">
      <div class="thread-content">
        <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.4rem;">
          <span style="font-weight: 700; color: var(--blue-accent);">#${index + 1}</span>
          <span class="badge badge-tag">${t.category}</span>
          ${t.isVerified ? '<span class="badge badge-verified"><i class="fa-solid fa-check"></i> Verified Answer</span>' : ''}
        </div>
        <h3 class="thread-title" onclick="openDetailModal(${t.id})">${t.title}</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem;">${t.content}</p>
        
        <div class="thread-meta-row">
          <div class="meta-item">
            <img src="${t.avatar}" class="avatar">
            <span style="font-weight: 600; color: var(--navy-primary);">${t.author}</span>
          </div>
          <div class="meta-item" style="cursor: pointer;" onclick="openDetailModal(${t.id})">
            <i class="fa-regular fa-comment"></i>
            <span>${t.repliesCount} Balasan</span>
          </div>
          <div class="meta-item">
            <i class="fa-regular fa-clock"></i>
            <span>${t.time}</span>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// 3. FITUR PENCARIAN GLOBAL
function setupSearchEngine() {
  const searchInputs = document.querySelectorAll(".global-search-input");
  searchInputs.forEach(input => {
    input.addEventListener("input", function () {
      const q = this.value;
      renderThreads("all", q);
    });
  });
}

// 4. TAB FILTER THREADS
function setupTabFilters() {
  const tabs = document.querySelectorAll(".filter-tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", function () {
      tabs.forEach(t => {
        t.classList.remove("btn-primary");
        t.classList.add("btn-outline");
        t.style.color = "var(--text-main)";
        t.style.borderColor = "transparent";
      });

      this.classList.remove("btn-outline");
      this.classList.add("btn-primary");
      this.style.color = "#ffffff";

      const filter = this.getAttribute("data-filter");
      renderThreads(filter);
    });
  });
}

// 5. COUNTER TOPIK DIIKUTI (+1 / -1)
function setupFollowButtons() {
  const followBtns = document.querySelectorAll(".btn-follow");
  followBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const countEl = this.parentElement.querySelector(".thread-count-num");
      let currentCount = countEl ? parseInt(countEl.innerText.replace(/,/g, '')) : 0;

      if (this.classList.contains("following")) {
        this.classList.remove("following");
        this.innerHTML = `<i class="fa-solid fa-plus"></i> Ikuti`;
        if (countEl) countEl.innerText = (currentCount - 1).toLocaleString();
        showToast("Batal mengikuti topik.", "info");
      } else {
        this.classList.add("following");
        this.innerHTML = `<i class="fa-solid fa-check"></i> Diikuti`;
        if (countEl) countEl.innerText = (currentCount + 1).toLocaleString();
        showToast("Berhasil mengikuti topik!", "success");
      }
    });
  });
}

// 6. MODAL DETAIL & MEMBALAS PERTANYAAN
function openDetailModal(threadId) {
  const thread = threadsData.find(t => t.id === threadId);
  if (!thread) return;

  const modal = document.getElementById("detailModal");
  if (!modal) return;

  document.getElementById("detailCategory").innerText = thread.category;
  document.getElementById("detailTitle").innerText = thread.title;
  document.getElementById("detailContent").innerText = thread.content;
  document.getElementById("detailAuthor").innerText = thread.author;
  document.getElementById("detailAvatar").src = thread.avatar;
  document.getElementById("detailTime").innerText = thread.time;

  const repliesContainer = document.getElementById("detailRepliesList");
  if (thread.replies.length === 0) {
    repliesContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem; font-style: italic;">Belum ada balasan pada pertanyaan ini. Jadilah yang pertama membalas!</p>`;
  } else {
    repliesContainer.innerHTML = thread.replies.map(r => `
      <div style="background: var(--bg-light); padding: 10px 14px; border-radius: 8px; margin-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
          <img src="${r.avatar}" class="avatar" style="width: 24px; height: 24px;">
          <strong style="font-size: 0.85rem;">${r.author}</strong>
          <span style="font-size: 0.75rem; color: var(--text-muted);">${r.time}</span>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-main);">${r.content}</p>
      </div>
    `).join("");
  }

  modal.setAttribute("data-active-id", thread.id);
  modal.classList.add("active");
}

function closeDetailModal() {
  const modal = document.getElementById("detailModal");
  if (modal) modal.classList.remove("active");
}

function submitReply(event) {
  event.preventDefault();
  const modal = document.getElementById("detailModal");
  const threadId = parseInt(modal.getAttribute("data-active-id"));
  const input = document.getElementById("replyInput");
  if (!input.value.trim()) return;

  const thread = threadsData.find(t => t.id === threadId);
  if (thread) {
    const authorName = currentUser ? currentUser.name : "Anda (Guest)";
    const authorAvatar = currentUser ? currentUser.avatar : "https://i.pravatar.cc/150?img=60";

    thread.replies.push({
      author: authorName,
      avatar: authorAvatar,
      time: "Baru saja",
      content: input.value
    });
    thread.repliesCount += 1;

    input.value = "";
    openDetailModal(threadId);
    renderThreads("all");
    showToast("Balasan Anda telah terkirim!", "success");
  }
}

// 7. FITUR CHAT DENGAN PAKAR TERPISAH
function openChatModal(pakarName) {
  currentChatPakar = pakarName;
  const modal = document.getElementById("chatModal");
  const title = document.getElementById("chatPakarName");
  if (title) title.innerText = `Chat Langsung dengan ${pakarName}`;

  if (!chatHistories[pakarName]) {
    chatHistories[pakarName] = [
      { sender: "received", text: `Halo! Saya ${pakarName}. Ada yang bisa saya bantu?` }
    ];
  }

  renderChatMessages();
  if (modal) modal.classList.add("active");
  showToast(`Sesi chat terhubung dengan ${pakarName}`, "info");
}

function renderChatMessages() {
  const container = document.getElementById("chatMessages");
  if (!container || !currentChatPakar) return;

  const history = chatHistories[currentChatPakar] || [];
  container.innerHTML = history.map(m => `
    <div class="chat-bubble ${m.sender}">${m.text}</div>
  `).join("");
  container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
  const input = document.getElementById("chatInput");
  if (!input.value.trim() || !currentChatPakar) return;

  const msgText = input.value;
  chatHistories[currentChatPakar].push({ sender: "sent", text: msgText });
  input.value = "";
  renderChatMessages();

  setTimeout(() => {
    chatHistories[currentChatPakar].push({
      sender: "received",
      text: `Terima kasih pesannya! Terkait pertanyaan tersebut, saya sarankan untuk memverifikasi dokumen atau kode terkait.`
    });
    renderChatMessages();
  }, 1000);
}

function closeChatModal() {
  const modal = document.getElementById("chatModal");
  if (modal) modal.classList.remove("active");
}

// 8. AUTENTIKASI MASUK / LOGIN
function openAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.classList.add("active");
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.classList.remove("active");
}

function submitLogin(event) {
  event.preventDefault();
  const emailInput = document.getElementById("loginEmail").value;
  const username = emailInput.split('@')[0] || "Pengguna";

  currentUser = {
    name: username,
    avatar: "https://i.pravatar.cc/150?img=60"
  };

  sessionStorage.setItem("devExpertUser", JSON.stringify(currentUser));
  updateNavbarUser();
  closeAuthModal();
  showToast(`Selamat datang kembali, ${currentUser.name}!`, "success");
}

function updateNavbarUser() {
  const actionsContainers = document.querySelectorAll(".nav-actions");
  actionsContainers.forEach(container => {
    if (currentUser) {
      container.innerHTML = `
        <button class="btn btn-primary" onclick="openQuestionModal()"><i class="fa-solid fa-plus"></i> Tanya</button>
        <div class="user-profile-badge">
          <img src="${currentUser.avatar}" class="avatar" style="width: 24px; height: 24px;">
          <span>${currentUser.name}</span>
        </div>
      `;
    }
  });
}

// 9. MODAL BUAT PERTANYAAN
function openQuestionModal() {
  showToast("Membuka formulir pertanyaan...", "info");
  const modal = document.getElementById("questionModal");
  if (modal) modal.classList.add("active");
}

function closeQuestionModal() {
  const modal = document.getElementById("questionModal");
  if (modal) modal.classList.remove("active");
}

function submitNewQuestion(event) {
  event.preventDefault();
  const title = document.getElementById("qTitle").value;
  const category = document.getElementById("qCategory").value;
  const content = document.getElementById("qContent").value;

  const newThread = {
    id: threadsData.length + 1,
    title: title,
    category: category,
    author: currentUser ? currentUser.name : "Anda (Guest)",
    avatar: currentUser ? currentUser.avatar : "https://i.pravatar.cc/150?img=60",
    repliesCount: 0,
    time: "Baru saja",
    isVerified: false,
    content: content,
    replies: []
  };

  threadsData.unshift(newThread);
  renderThreads("all");
  closeQuestionModal();
  showToast("Pertanyaan berhasil dikirim dan ditampilkan!", "success");
  event.target.reset();
}

// 10. FAQ ACCORDION
function setupFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        item.classList.toggle("active");
        const answer = item.querySelector(".faq-answer");
        if (answer) {
          answer.style.display = answer.style.display === "block" ? "none" : "block";
        }
      });
    }
  });
}