// 1) Простое мобильное меню
var menuButton = document.getElementById('menuButton');
var mainNav = document.getElementById('mainNav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', function () {
    mainNav.classList.toggle('open');
  });
}

// 2) Фильтр авто по цене на странице каталога
var priceFilter = document.getElementById('priceFilter');
var carCards = document.querySelectorAll('.car-card');

if (priceFilter && carCards.length > 0) {
  priceFilter.addEventListener('change', function () {
    var selectedValue = priceFilter.value;

    carCards.forEach(function (card) {
      var carPrice = Number(card.dataset.price);

      if (selectedValue === 'all' || carPrice <= Number(selectedValue)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// 3) Показ/скрытие дополнительной информации в услугах
var serviceInfoButton = document.getElementById('serviceInfoButton');
var serviceInfoText = document.getElementById('serviceInfoText');

if (serviceInfoButton && serviceInfoText) {
  serviceInfoButton.addEventListener('click', function () {
    if (serviceInfoText.style.display === 'block') {
      serviceInfoText.style.display = 'none';
      serviceInfoButton.textContent = 'Показать подробности';
    } else {
      serviceInfoText.style.display = 'block';
      serviceInfoButton.textContent = 'Скрыть подробности';
    }
  });
}

// 4) Очень простая проверка формы контактов
var contactForm = document.getElementById('contactForm');
var formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    var nameInput = document.getElementById('name');
    var phoneInput = document.getElementById('phone');

    if (!nameInput.value.trim() || !phoneInput.value.trim()) {
      formMessage.textContent = 'Пожалуйста, заполните имя и телефон.';
      formMessage.style.color = 'red';
      return;
    }

    formMessage.textContent = 'Спасибо! Ваша заявка отправлена.';
    formMessage.style.color = 'green';
    contactForm.reset();
  });
}
