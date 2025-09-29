document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('container');
    const registerBtn = document.getElementById('register');
    const loginBtn = document.getElementById('login');

    registerBtn.addEventListener('click', () => {
        container.classList.add("active");
    });

    loginBtn.addEventListener('click', () => {
        container.classList.remove("active");
    });

    document.getElementById('signUpForm').addEventListener('submit', function (e) {
        e.preventDefault();
        clearErrors('signUp');
        let isValid = true;

        const username = document.getElementById('signUpUsername').value.trim();
        const email = document.getElementById('signUpEmail').value.trim();
        const phoneNumber = document.getElementById('signUpPhoneNumber').value.trim();
        const password = document.getElementById('signUpPassword').value.trim();
        const confirmPassword = document.getElementById('signUpConfirmPassword').value.trim();
        const agreement = document.getElementById('agreement');

        if (username === '') {
            displayError('signUpUsernameError', 'Username is required.');
            isValid = false;
        }
        if (email === '') {
            displayError('signUpEmailError', 'Email is required.');
            isValid = false;
        } else if (!validateEmail(email)) {
            displayError('signUpEmailError', 'Invalid email format.');
            isValid = false;
        }
        if (phoneNumber === '') {
            displayError('signUpPhoneNumberError', 'Phone Number is required.');
            isValid = false;
        }
        if (password === '') {
            displayError('signUpPasswordError', 'Password is required.');
            isValid = false;
        }
        if (confirmPassword === '') {
            displayError('signUpConfirmPasswordError', 'Confirm Password is required.');
            isValid = false;
        } else if (password !== confirmPassword) {
            displayError('signUpConfirmPasswordError', 'Passwords do not match.');
            isValid = false;
        }
        if (!agreement.checked) {
            displayError('signUpAgreementError', 'You must agree to the terms and services.');
            isValid = false;
        }

        if (isValid) {
            alert('Registration successful!');
        }
    });

    document.getElementById('signInForm').addEventListener('submit', function (e) {
        e.preventDefault();
        clearErrors('signIn');
        let isValid = true;

        const username = document.getElementById('signInUsername').value.trim();
        const email = document.getElementById('signInEmail').value.trim();
        const password = document.getElementById('signInPassword').value.trim();

        if (username === '') {
            displayError('signInUsernameError', 'Username is required.');
            isValid = false;
        }
        if (email === '') {
            displayError('signInEmailError', 'Email is required.');
            isValid = false;
        } else if (!validateEmail(email)) {
            displayError('signInEmailError', 'Invalid email format.');
            isValid = false;
        }
        if (password === '') {
            displayError('signInPasswordError', 'Password is required.');
            isValid = false;
        }

        if (isValid) {
            alert('Login successful!');
        }
    });

    function clearErrors(formType) {
        document.getElementById(formType + 'UsernameError').textContent = '';
        document.getElementById(formType + 'EmailError').textContent = '';
        document.getElementById(formType + 'PasswordError').textContent = '';
        if (formType === 'signUp') {
            document.getElementById(formType + 'PhoneNumberError').textContent = '';
            document.getElementById(formType + 'ConfirmPasswordError').textContent = '';
            document.getElementById(formType + 'AgreementError').textContent = '';
        }
    }

    function displayError(elementId, message) {
        document.getElementById(elementId).textContent = message;
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    const menuIcon = document.querySelector('.menu-icon');
    const menu = document.querySelector('.menu');

    menuIcon.addEventListener('click', () => {
        menu.classList.toggle('active');
    });

    function redirectToLogin() {
        window.location.href = 'Login.html';
    }
});