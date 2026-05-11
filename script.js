/* ============================================================
   CANVARA — Full Interaction Logic
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Variabel Global
  const connectBtn = document.getElementById("connectWallet");
  const modal = document.getElementById("modalOverlay");
  const fileInput = document.getElementById("fileInput");
  const dropzone = document.getElementById("dropzone");

  // 2. Simulasi Connect Wallet
  connectBtn.addEventListener("click", () => {
    if (!connectBtn.classList.contains("connected")) {
      connectBtn.innerHTML = '<div class="dot"></div><span>0x3FA...291B</span>';
      connectBtn.classList.add("connected");
      showToast("Wallet Connected Successfully", "success");
    } else {
      connectBtn.innerHTML =
        '<div class="dot"></div><span>Connect Wallet</span>';
      connectBtn.classList.remove("connected");
    }
  });

  // 3. Tab Navigation
  window.switchTab = (event, tabId) => {
    document
      .querySelectorAll(".tab-panel")
      .forEach((p) => p.classList.remove("active"));
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    document.getElementById(tabId).classList.add("active");
    event.currentTarget.classList.add("active");
  };

  // 4. Modal Control
  window.openModal = () => modal.classList.add("active");
  window.closeModal = () => modal.classList.remove("active");
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // 5. File Upload Handler
  dropzone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (e) => {
    if (e.target.files[0]) {
      dropzone.innerHTML = `<p class="text-teal">✓ ${e.target.files[0].name}</p>`;
    }
  });

  // 6. Minting Simulation Logic
  window.startMinting = () => {
    const artName = document.getElementById("artName").value;
    if (!artName) return showToast("Masukkan nama karya!", "error");

    const step1 = document.getElementById("mintStep1");
    const step2 = document.getElementById("mintStep2");
    const progressFill = document.getElementById("uploadProgress");

    step1.classList.add("hidden");
    step2.classList.remove("hidden");

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 25;
      if (progress > 100) progress = 100;
      progressFill.style.width = progress + "%";

      if (progress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          showToast(`${artName} Berhasil Di-minting!`, "success");
          closeModal();
          // Reset modal state
          step1.classList.remove("hidden");
          step2.classList.add("hidden");
          progressFill.style.width = "0%";
        }, 800);
      }
    }, 600);
  };

  // 7. Toast System
  function showToast(msg, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${msg}</span><span class="toast-close">&times;</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }
});
