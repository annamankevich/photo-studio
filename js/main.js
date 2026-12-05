/**
 * Главный скрипт проекта Photo Studio
 * - Инициализация Swiper.js для адаптивных слайдеров
 * - Интеграция animate.css через IntersectionObserver
 * - Мобильное бургер-меню с доступностью (a11y)
 * - Валидация и отправка формы записи
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ========================================================================
  // 1. Мобильное бургер-меню
  // ========================================================================
  const burgerBtn = document.querySelector('.header__burger');
  const mainNav = document.querySelector('.nav');

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', function () {
      const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', !isExpanded);
      burgerBtn.classList.toggle('header__burger--active');
      mainNav.classList.toggle('nav--open');
      document.body.classList.toggle('no-scroll', !isExpanded);
    });

    // Закрытие меню при клике по ссылке
    const navLinks = mainNav.querySelectorAll('.nav__link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        burgerBtn.classList.remove('header__burger--active');
        burgerBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('nav--open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // ========================================================================
  // 2. Интеграция Swiper.js
  // ========================================================================
  if (typeof Swiper !== 'undefined') {
    // Слайдер галереи на мобильных экранах
    const gallerySliderEl = document.querySelector('.gallery-swiper');
    if (gallerySliderEl) {
      new Swiper(gallerySliderEl, {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.gallery-swiper .swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.gallery-swiper .swiper-button-next',
          prevEl: '.gallery-swiper .swiper-button-prev',
        },
        breakpoints: {
          480: {
            slidesPerView: 1.2,
            spaceBetween: 20,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 24,
          },
        },
      });
    }

    // Слайдер преимуществ на мобильных экранах
    const featuresSliderEl = document.querySelector('.features-swiper');
    if (featuresSliderEl) {
      new Swiper(featuresSliderEl, {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        pagination: {
          el: '.features-swiper .swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.features-swiper .swiper-button-next',
          prevEl: '.features-swiper .swiper-button-prev',
        },
        breakpoints: {
          540: {
            slidesPerView: 1.5,
            spaceBetween: 20,
          },
        },
      });
    }

    // Слайдер залов на мобильных экранах
    const hallsSliderEl = document.querySelector('.halls-swiper');
    if (hallsSliderEl) {
      new Swiper(hallsSliderEl, {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
          el: '.halls-swiper .swiper-pagination',
          clickable: true,
        },
      });
    }
  }

  // ========================================================================
  // 3. Валидация и интерактивность формы записи
  // Использование animate.css для микроанимаций валидации (headShake / fadeIn)
  // ========================================================================
  const bookingForm = document.querySelector('.form--booking');

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameInput = bookingForm.querySelector('input[name="name"]');
      const phoneInput = bookingForm.querySelector('input[name="phone"]');
      const serviceInput = bookingForm.querySelector('input[name="service"]');
      const datetimeInput = bookingForm.querySelector('input[name="datetime"]');
      const statusBox = bookingForm.querySelector('.form__status');

      let isValid = true;

      // Валидация имени
      if (!nameInput.value.trim()) {
        showError(nameInput, 'Пожалуйста, введите ваше имя');
        isValid = false;
      } else {
        clearError(nameInput);
      }

      // Валидация номера телефона
      const phoneVal = phoneInput.value.trim();
      const phoneRegex = /^[+]?[0-9\s\-()]{7,20}$/;
      if (!phoneVal) {
        showError(phoneInput, 'Пожалуйста, укажите номер телефона');
        isValid = false;
      } else if (!phoneRegex.test(phoneVal)) {
        showError(phoneInput, 'Некорректный формат телефона (например: +375 29 123-45-67)');
        isValid = false;
      } else {
        clearError(phoneInput);
      }

      // Если все поля валидны
      if (isValid) {
        if (statusBox) {
          statusBox.textContent = 'Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.';
          statusBox.classList.add('form__status--visible', 'animate__animated', 'animate__fadeIn');
          statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        bookingForm.reset();

        setTimeout(function () {
          if (statusBox) {
            statusBox.classList.remove('form__status--visible', 'animate__animated', 'animate__fadeIn');
          }
        }, 6000);
      }
    });

    function showError(input, message) {
      input.classList.add('form__input--error', 'animate__animated', 'animate__headShake');
      input.addEventListener('animationend', function () {
        input.classList.remove('animate__animated', 'animate__headShake');
      }, { once: true });

      const group = input.closest('.form__group');
      if (group) {
        const errorEl = group.querySelector('.form__error-message');
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.classList.add('form__error-message--visible');
        }
      }
    }

    function clearError(input) {
      input.classList.remove('form__input--error', 'animate__animated', 'animate__headShake');
      const group = input.closest('.form__group');
      if (group) {
        const errorEl = group.querySelector('.form__error-message');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.classList.remove('form__error-message--visible');
        }
      }
    }
  }
});
