document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("scanModal");
  const openBtn = document.getElementById("openScanModal");
  const closeBtns = document.querySelectorAll("#closeScanModal");
  const dropdownToggle = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const qualityToggle = document.getElementById("qualityCheckToggle");
  const qualitySteps = document.getElementById("qualitySteps");
  const toggle = document.getElementById("storageCheckToggle");
  const content = document.getElementById("storageContent");
  const chatBox = document.getElementById("chatBox");
  const sendMessageButton = document.getElementById("sendMessage");
  const userMessageInput = document.getElementById("userMessage");


  if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
      modal.classList.remove("hidden");
      setTimeout(() => modal.classList.add("show-modal"), 10); 
    });
  }

  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modal.classList.remove("show-modal");
      setTimeout(() => modal.classList.add("hidden"), 300); 
    });
  });

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.add("hidden");
      }
    });
  }

  if (qualityToggle && qualitySteps) {
    qualityToggle.addEventListener("change", () => {
      if (qualityToggle.checked) {
        qualitySteps.classList.remove("hidden");
        qualitySteps.classList.add("animate-fade-in");
      } else {
        qualitySteps.classList.add("hidden");
      }
    });
    qualitySteps.classList.add("hidden");
  }
  function updateVisibility() {
    if (toggle.checked) {
      content.classList.remove("opacity-0", "max-h-0", "pointer-events-none");
      content.classList.add("opacity-100", "max-h-[2000px]");
    } else {
      content.classList.add("opacity-0", "max-h-0", "pointer-events-none");
      content.classList.remove("opacity-100", "max-h-[2000px]");
    }
  }
  sendMessageButton.addEventListener("click", () => {
    const userMessage = userMessageInput.value.trim();
    if (userMessage) {
      const messageDiv = document.createElement("div");
      messageDiv.classList.add("flex", "gap-4", "mb-4");
      messageDiv.innerHTML = `
        <div class="flex flex-col items-end">
          <div class="bg-gray-700 text-white p-2 rounded-lg max-w-xs">
            <span>${userMessage}</span>
          </div>
          <span class="text-xs text-gray-500">Пользователь</span>
        </div>
      `;
      chatBox.appendChild(messageDiv);

      // Скроллинг до последнего сообщения
      chatBox.scrollTop = chatBox.scrollHeight;

      // Очистить поле ввода
      userMessageInput.value = "";

      // Эмуляция ответа техподдержки
      setTimeout(() => {
        const supportMessageDiv = document.createElement("div");
        supportMessageDiv.classList.add("flex", "gap-4", "mb-4", "justify-end");
        supportMessageDiv.innerHTML = `
          <div class="flex flex-col items-end">
            <div class="bg-blue-600 text-white p-2 rounded-lg max-w-xs">
              <span>Ответ от техподдержки: Мы готовы помочь!</span>
            </div>
            <span class="text-xs text-gray-500">Техподдержка</span>
          </div>
        `;
        chatBox.appendChild(supportMessageDiv);

        // Скроллинг до последнего сообщения
        chatBox.scrollTop = chatBox.scrollHeight;
      }, 1500);
    }
  });
  

  if (toggle && content) {
    toggle.addEventListener("change", updateVisibility);
    updateVisibility(); // при загрузке
  }

  if (window.lucide) {
    lucide.createIcons();
  }
});
