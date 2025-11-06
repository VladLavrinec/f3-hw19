// ===============================
// 1
// ===============================

// Отримуємо всі радіокнопки
    const radios = document.querySelectorAll('input[name="color"]');

    // Додаємо обробник події на кожну кнопку
    radios.forEach(radio => {
      radio.addEventListener('change', () => {
        // Змінюємо колір фону body на обране значення
        document.body.style.backgroundColor = radio.value;
      });
    });

    // Встановлюємо початковий колір (той, що вибраний)
    document.body.style.backgroundColor = document.querySelector('input[name="color"]:checked').value;
// ===============================
// 2
// ===============================
// ===== Перше завдання =====
const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', () => {
  const value = nameInput.value.trim();
  nameOutput.textContent = value === '' ? 'незнайомець' : value;
});

// ===== Друге завдання =====
const validationInput = document.querySelector('#validation-input');
const requiredLength = Number(validationInput.dataset.length);

validationInput.addEventListener('blur', () => {
  if (validationInput.value.length === requiredLength) {
    validationInput.classList.add('valid');
    validationInput.classList.remove('invalid');
  } else {
    validationInput.classList.add('invalid');
    validationInput.classList.remove('valid');
  }
});
// ===============================
// 3
// ===============================
const fontSizeControl = document.querySelector('#font-size-control');
const text = document.querySelector('#text');

// Встановлюємо початковий розмір (щоб одразу відображався)
text.style.fontSize = fontSizeControl.value + 'px';

// Додаємо обробник події input
fontSizeControl.addEventListener('input', () => {
  text.style.fontSize = fontSizeControl.value + 'px';
});