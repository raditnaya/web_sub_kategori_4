document.addEventListener("DOMContentLoaded", function () {
  console.log("DevExpert JS Ready.");

  // Handler Vote Interaktif
  const voteBtns = document.querySelectorAll(".vote-btn");
  voteBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const parent = this.parentElement;
      const countEl = parent.querySelector(".vote-count");
      let count = parseInt(countEl.innerText);

      if (this.classList.contains("up")) {
        countEl.innerText = count + 1;
        this.style.color = "#10b981";
      } else if (this.classList.contains("down")) {
        countEl.innerText = count - 1;
        this.style.color = "#ef4444";
      }
    });
  });

  // Handler Akordeon FAQ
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

  // Toggle Ikuti Topik
  const followBtns = document.querySelectorAll(".btn-follow");
  followBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      if (this.innerText === "Ikuti") {
        this.innerText = "Diikuti";
        this.style.backgroundColor = "#d1fae5";
        this.style.color = "#10b981";
      } else {
        this.innerText = "Ikuti";
        this.style.backgroundColor = "";
        this.style.color = "";
      }
    });
  });
});

function openQuestionModal() {
  alert("Modal 'Buat Pertanyaan Baru' dipicu!");
}

function openAuthModal() {
  alert("Modal 'Masuk / Daftar' dipicu!");
}
