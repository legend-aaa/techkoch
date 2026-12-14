document.addEventListener('DOMContentLoaded', function() {
    const burgerBtn = document.getElementById('burger-btn');
    const menu = document.getElementById('main-menu');

    if (burgerBtn && menu) {
        burgerBtn.addEventListener('click', function() {
            burgerBtn.classList.toggle('is-active');
            menu.classList.toggle('is-active');

        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('booking-form');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            let isValid = true;
            let nameInput = document.getElementById('user-name');
            let nameValue = nameInput.value.trim();
            if (nameValue.length < 2 || nameValue.length > 50) {
                showError(nameInput, 'Имя должно быть от 2 до 50 символов');
                isValid = false;
            } else {
                clearError(nameInput);
            }

            let phoneInput = document.getElementById('user-phone');
            let cleanPhone = phoneInput.value.replace(/\D/g, ''); 
            
            if (cleanPhone.length !== 11 || (cleanPhone[0] !== '7' && cleanPhone[0] !== '8')) {
                showError(phoneInput, 'Введите корректный номер (11 цифр, начинается с 8 или 7)');
                isValid = false;
            } else {
                clearError(phoneInput);
            }

            let serviceInput = document.getElementById('user-service');
            let serviceValue = serviceInput.value.trim();
            if (serviceValue.length < 2 || serviceValue.length > 100) {
                showError(serviceInput, 'Услуга должна быть от 2 до 100 символов');
                isValid = false;
            } else {
                clearError(serviceInput);
            }

            let masterInput = document.getElementById('user-master');
            let masterValue = masterInput.value.trim();
            if (masterValue.length < 2 || masterValue.length > 100) {
                showError(masterInput, 'Имя мастера должно быть от 2 до 100 символов');
                isValid = false;
            } else {
                clearError(masterInput);
            }

            let dateInput = document.getElementById('user-date');
            if (dateInput.value === '') {
                showError(dateInput, 'Выберите дату');
                isValid = false;
            } else {
                clearError(dateInput);
            }

            let timeInput = document.getElementById('user-time');
            if (timeInput.value === '') {
                showError(timeInput, 'Выберите время');
                isValid = false;
            } else {
                clearError(timeInput);
            }

            let commentInput = document.getElementById('user-comment');
            if (commentInput.value.trim().length > 500) {
                showError(commentInput, 'Комментарий не должен превышать 500 символов');
                isValid = false;
            } else {
                clearError(commentInput);
            }

            if (isValid) {
                alert('Успешно! Вы записаны.');
                form.reset();
                let allInputs = document.querySelectorAll('.contacts-form__input');
                allInputs.forEach(input => clearError(input));
            }
        });
    }

    function showError(inputElement, message) {
        inputElement.classList.add('error');
        let errorSpan = inputElement.nextElementSibling;
        errorSpan.textContent = message;
        errorSpan.classList.add('visible');
    }

    function clearError(inputElement) {
        inputElement.classList.remove('error');
        let errorSpan = inputElement.nextElementSibling;
        errorSpan.classList.remove('visible');
    }
});