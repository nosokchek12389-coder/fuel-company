// Переключение темы светлая / тёмная
const toggleBtn = document.getElementById("theme-toggle");
const root = document.documentElement;

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    root.setAttribute("data-theme", currentTheme === "light" ? "dark" : "light");
  });
}

// Построение графиков Chart.js
window.addEventListener("DOMContentLoaded", () => {
  const pieColors = ["#007bff", "#3399ff", "#66b2ff", "#cce6ff"];

  new Chart(document.getElementById("storageChart"), {
    type: "doughnut",
    data: {
      labels: ["НПЗ-1", "НПЗ-2", "Арендованный склад", "Свободно"],
      datasets: [{
        data: [40, 30, 20, 10],
        backgroundColor: pieColors
      }]
    }
  });

  new Chart(document.getElementById("deliveryChart"), {
    type: "bar",
    data: {
      labels: ["До AI", "После AI"],
      datasets: [{
        label: "Своевременность доставки (%)",
        data: [82, 96],
        backgroundColor: ["#66b2ff", "#007bff"]
      }]
    }
  });

  new Chart(document.getElementById("savingsChart"), {
    type: "bar",
    data: {
      labels: ["До AI", "После AI"],
      datasets: [{
        label: "Стоимость логистики (в усл. ед.)",
        data: [100, 78],
        backgroundColor: ["#66b2ff", "#007bff"]
      }]
    },
    options: {
      indexAxis: "y"
    }
  });

  new Chart(document.getElementById("profitChart"), {
    type: "line",
    data: {
      labels: ["Q1", "Q2", "Q3", "Q4"],
      datasets: [
        {
          label: "С AI",
          data: [100, 130, 160, 200],
          borderColor: "#007bff",
          fill: false
        },
        {
          label: "Без AI",
          data: [100, 110, 120, 130],
          borderColor: "#aaa",
          borderDash: [5, 5],
          fill: false
        }
      ]
    }
  });

  new Chart(document.getElementById("roiChart"), {
    type: "line",
    data: {
      labels: ["Старт", "6 мес", "12 мес", "24 мес"],
      datasets: [{
        label: "ROI маркетинга (%)",
        data: [0, 15, 25, 35],
        borderColor: "#007bff",
        fill: false
      }]
    }
  });

  new Chart(document.getElementById("storageChartDetailed"), {
    type: "bar",
    data: {
      labels: ["НПЗ-1", "НПЗ-2", "Склад А", "Склад Б", "Свободно"],
      datasets: [{
        label: "Загрузка (%)",
        data: [92, 78, 65, 40, 25],
        backgroundColor: "#007bff"
      }]
    }
  });

  new Chart(document.getElementById("logisticsCompareChart"), {
    type: "line",
    data: {
      labels: ["Янв", "Фев", "Мар", "Апр"],
      datasets: [
        {
          label: "С AI",
          data: [100, 120, 135, 155],
          borderColor: "#007bff",
          fill: false
        },
        {
          label: "Без AI",
          data: [100, 105, 107, 110],
          borderColor: "#aaa",
          borderDash: [5, 5],
          fill: false
        }
      ]
    }
  });

  new Chart(document.getElementById("contractsSpeedChart"), {
    type: "bar",
    data: {
      labels: ["До AI", "После AI"],
      datasets: [{
        label: "Время заключения контракта (дней)",
        data: [5, 1],
        backgroundColor: ["#66b2ff", "#007bff"]
      }]
    }
  });

  // Анимация появления по скроллу
const scrollElements = document.querySelectorAll('.fade-on-scroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

scrollElements.forEach(el => observer.observe(el));
// Анимация счётчиков при прокрутке
const counters = document.querySelectorAll(".counter");
let statsStarted = false;

function animateCounters() {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const increment = target / 100;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };

    updateCount();
  });
}

// Срабатывание при появлении в зоне видимости
const statsSection = document.getElementById("stats");
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsStarted) {
      animateCounters();
      statsStarted = true;
    }
  }, { threshold: 0.3 });

  statsObserver.observe(statsSection);
}
// Модальное окно
const modal = document.getElementById("modal");
const modalClose = document.querySelector(".modal-close");
const modalTrigger = document.querySelector(".btn-open-modal");

if (modalTrigger && modalClose && modal) {
  modalTrigger.addEventListener("click", () => modal.classList.remove("hidden"));
  modalClose.addEventListener("click", () => modal.classList.add("hidden"));
}


lucide.createIcons();

});