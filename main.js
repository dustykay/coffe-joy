document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('mob-menu');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeBtn = document.querySelector('.mobile-close-btn');

  burgerBtn.addEventListener('click', () => {
    mobileMenu.classList.add('is-open');
  });

  closeBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
  });
});


      document.addEventListener("DOMContentLoaded", () => {
        const messages = [
          "*Welcome to CoffeJoy!*",
          "*The best coffee in town!*",
          "*One cup makes your day!*",
          "*Enjoy the aroma and taste!*"
        ];
        let messageIndex = 0;
        let charIndex = 0;
        let typing = true;

        function updateTitle() {
          const currentMessage = messages[messageIndex];
          if (typing) {
            charIndex++;
            if (charIndex > currentMessage.length) {
              typing = false;
              setTimeout(updateTitle, 2000); // пауза після повного набору
              return;
            }
          } else {
            charIndex--;
            if (charIndex === 0) {
              typing = true;
              messageIndex = (messageIndex + 1) % messages.length;
              setTimeout(updateTitle, 1000); // пауза перед новим словом
              return;
            }
          }

          document.title = currentMessage.substring(0, charIndex);
          setTimeout(updateTitle, 150); // швидкість набору
        }

        updateTitle();
      });
    
      document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".subscribe-form");
  const modal = document.getElementById("subscription");
  const closeBtn = document.getElementById("subscription-close-btn");
  const closeBigBtn = document.querySelector(".subscription-big-btn-close");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Перевірка валідності через HTML API
    if (form.checkValidity()) {
      modal.classList.add("is-open");
    } else {
      form.reportValidity();
    }
  });

  // Закриття модалки
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("is-open");
  });

  closeBigBtn.addEventListener("click", () => {
    modal.classList.remove("is-open");
  });
});