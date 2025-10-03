// Captura de envio do formulário
document.getElementById("formContato").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  document.getElementById("mensagem").innerText =
    "Obrigada, " + nome + "! Entraremos em contato no email: " + email;

  this.reset(); // Captura de envio do formulário
  document
    .getElementById("formContato")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;

      document.getElementById("mensagem").innerText =
        "Obrigada, " + nome + "! Entraremos em contato no email: " + email;

      this.reset();
    });

  // Animação de entrada dos cards ao rolar
  const cards = document.querySelectorAll(".card");

  function revelarAoRolar() {
    const triggerBottom = window.innerHeight * 0.8;

    cards.forEach((card) => {
      const cardTop = card.getBoundingClientRect().top;

      if (cardTop < triggerBottom) {
        card.classList.add("show");
      } else {
        card.classList.remove("show");
      }
    });
  }

  window.addEventListener("scroll", revelarAoRolar);
  revelarAoRolar();

  // Header animado ao rolar
  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});

// Animação de entrada dos cards ao rolar
const cards = document.querySelectorAll(".card");

function revelarAoRolar() {
  const triggerBottom = window.innerHeight * 0.8;

  cards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {
      card.classList.add("show");
    } else {
      card.classList.remove("show");
    }
  });
}

window.addEventListener("scroll", revelarAoRolar);
revelarAoRolar();

// Header animado ao rolar
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
