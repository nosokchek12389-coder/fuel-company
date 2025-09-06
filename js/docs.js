document.addEventListener('DOMContentLoaded', () => {
    // Переключатель видимости карусели
    const toggleDocs = document.getElementById('toggleDocs');
    const pdfCarousel = document.getElementById('pdfCarousel');
    
    toggleDocs.addEventListener('change', (e) => {
      pdfCarousel.style.display = e.target.checked ? 'grid' : 'none';
    });
  
    // Модальное окно
    const pdfModal = document.getElementById('pdfModal');
    const pdfCards = document.querySelectorAll('.pdf-card');
    const sendDropdownBtn = document.getElementById('sendDropdownBtn');
    const sendDropdown = document.getElementById('sendDropdown');
  
    // Открытие модалки при клике на PDF
    pdfCards.forEach(card => {
      card.addEventListener('click', () => {
        const title = card.querySelector('p').textContent;
        document.getElementById('modalTitle').textContent = title;
        pdfModal.classList.remove('hidden');
      });
    });
  
    // Управление дропдауном
    sendDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sendDropdown.classList.toggle('hidden');
    });
  
    // Закрытие при клике вне области
    document.addEventListener('click', (e) => {
      if (!sendDropdown.contains(e.target)) {
        sendDropdown.classList.add('hidden');
      }
      if (e.target === pdfModal) {
        pdfModal.classList.add('hidden');
      }
    });
  
    // Кнопки модалки
    document.getElementById('acceptBtn').addEventListener('click', () => {
      alert('Документ принят');
      pdfModal.classList.add('hidden');
    });
  
    document.getElementById('cancelBtn').addEventListener('click', () => {
      pdfModal.classList.add('hidden');
    });
        // Управление видимостью секции
    const toggleStorage = document.getElementById('toggleStorage');
    const storageContent = document.getElementById('storageContent');

    toggleStorage.addEventListener('change', (e) => {
    storageContent.style.display = e.target.checked ? 'block' : 'none';
    });

    // Дропдаун меню
    const storageDropdownBtn = document.getElementById('storageDropdownBtn');
    const storageDropdown = document.getElementById('storageDropdown');

    storageDropdownBtn.addEventListener('click', () => {
    storageDropdown.classList.toggle('hidden');
    const icon = storageDropdownBtn.querySelector('i');
    icon.setAttribute('data-lucide', storageDropdown.classList.contains('hidden') ? 'chevron-down' : 'chevron-up');
    lucide.createIcons(); // Обновить иконку
    });

    // Закрытие дропдауна при клике вне
    document.addEventListener('click', (e) => {
    if (!storageDropdownBtn.contains(e.target) && !storageDropdown.contains(e.target)) {
        storageDropdown.classList.add('hidden');
        const icon = storageDropdownBtn.querySelector('i');
        icon.setAttribute('data-lucide', 'chevron-down');
        lucide.createIcons();
    }
    });
  });