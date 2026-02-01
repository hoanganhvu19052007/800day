// Tạo hiệu ứng trái tim rơi
function createFallingHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.top = "-50px";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heart.style.opacity = "0.6";
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "999";
  heart.style.transition = "all 1s linear";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.top = "100vh";
    heart.style.opacity = "0";
  }, 100);

  setTimeout(() => {
    document.body.removeChild(heart);
  }, 1100);
}

// Tạo trái tim rơi liên tục
setInterval(createFallingHeart, 800);

// Hiệu ứng đếm số
function animateCounter() {
  const counter = document.getElementById("days");
  const target = 800;
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      counter.textContent = target;
      clearInterval(timer);
    } else {
      counter.textContent = Math.floor(current);
    }
  }, 16);
}

// Gọi animation khi trang load
window.addEventListener("load", () => {
  animateCounter();
});

// Modal xử lý
const modal = document.getElementById("loveModal");
const btn = document.getElementById("loveBtn");
const span = document.getElementsByClassName("close")[0];

btn.onclick = function () {
  modal.style.display = "block";
  // Tạo hiệu ứng pháo hoa trái tim
  for (let i = 0; i < 20; i++) {
    setTimeout(createFallingHeart, i * 100);
  }
};

span.onclick = function () {
  modal.style.display = "none";
};

window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

// Thêm hiệu ứng parallax cho timeline
document.addEventListener("scroll", () => {
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item, index) => {
    const rect = item.getBoundingClientRect();
    const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;

    if (scrollPercent > 0 && scrollPercent < 1) {
      item.style.opacity = scrollPercent;
      item.style.transform = `translateX(${10 - scrollPercent * 10}px)`;
    }
  });
});

// Thêm hiệu ứng cho ảnh
const photoItems = document.querySelectorAll(".photo-item");
photoItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    // Hiệu ứng khi click vào ảnh
    item.style.animation = "none";
    setTimeout(() => {
      item.style.animation = "pulse 0.5s";
    }, 10);

    // Tạo trái tim từ vị trí ảnh
    const rect = item.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "💕";
        heart.style.position = "fixed";
        heart.style.left = rect.left + rect.width / 2 + "px";
        heart.style.top = rect.top + rect.height / 2 + "px";
        heart.style.fontSize = "30px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "1000";
        heart.style.transition = "all 1s ease-out";

        document.body.appendChild(heart);

        setTimeout(() => {
          const angle = (Math.random() - 0.5) * Math.PI;
          const distance = 100 + Math.random() * 100;
          heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`;
          heart.style.opacity = "0";
        }, 50);

        setTimeout(() => {
          document.body.removeChild(heart);
        }, 1100);
      }, i * 100);
    }
  });
});

// Hiệu ứng hover cho tên
const names = document.querySelectorAll(".name");
names.forEach((name) => {
  name.addEventListener("mouseenter", () => {
    name.style.color = "#f5576c";
  });

  name.addEventListener("mouseleave", () => {
    name.style.color = "white";
  });
});

// Thêm thông điệp ngẫu nhiên
const loveMessages = [
  "800 ngày và mỗi ngày anh đều yêu em nhiều hơn!",
  "Em là lý do anh mỉm cười mỗi ngày!",
  "800 ngày chưa đủ, anh muốn trọn đời bên em!",
  "Cảm ơn em đã làm cuộc đời anh ý nghĩa hơn!",
  "Em là món quà đẹp nhất anh từng có!",
];

// Hiển thị thông điệp ngẫu nhiên khi hover vào số ngày
document.querySelector(".counter").addEventListener("mouseenter", function () {
  const randomMessage =
    loveMessages[Math.floor(Math.random() * loveMessages.length)];
  const tempMessage = document.createElement("div");
  tempMessage.textContent = randomMessage;
  tempMessage.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(245, 87, 108, 0.95);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 1em;
        font-weight: normal;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10;
        white-space: nowrap;
        animation: fadeIn 0.3s;
    `;

  this.style.position = "relative";
  this.appendChild(tempMessage);

  setTimeout(() => {
    if (tempMessage.parentNode) {
      tempMessage.style.animation = "fadeOut 0.3s";
      setTimeout(() => {
        if (tempMessage.parentNode) {
          this.removeChild(tempMessage);
        }
      }, 300);
    }
  }, 3000);
});

console.log("💝 800 ngày yêu nhau - Vũ & Thương 💝");
