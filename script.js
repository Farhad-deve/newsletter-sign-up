const EmailInput = document.getElementById("email-input");
const SubmitBtn = document.querySelector('.submit-btn');
const ErrorMessage = document.querySelector(".error-message");
const SuccessSection = document.querySelector(".success-sec");
const MainSection = document.querySelector('.sec-1');
const Email = document.querySelector('.email');
const dismissBtn = document.querySelector('.dismiss-btn');

SubmitBtn.addEventListener('click', (e) => {
    const EmailInputValue = EmailInput.value.trim();
    e.preventDefault();
    const forbiddenSymbols = ["!", "$", "%", "&", "'", "(", ")", "*", "+", ",", "/", "<", ">", ":", ";", "=", "?", "[", "]", "^", "_", "`", "{", "}", "|", "~", "№", '"']
    if (EmailInputValue === "" || EmailInputValue.split("").some(symbol => forbiddenSymbols.includes(symbol)) || !EmailInputValue.includes("@") || !EmailInputValue.includes(".") || EmailInputValue.indexOf("@") > EmailInputValue.indexOf(".")) {
        ErrorMessage.classList.remove('hide');
        ErrorMessage.classList.add('show');  
        EmailInput.classList.add('error');    
    } else {
        ErrorMessage.classList.remove('show');
        ErrorMessage.classList.add('hide');
        EmailInput.classList.remove('error');
        SuccessSection.classList.remove('d-none');
        SuccessSection.classList.add('d-flex');
        MainSection.classList.add('d-none');
        MainSection.classList.remove('d-flex');
        Email.textContent = EmailInputValue;
    }
})

dismissBtn.addEventListener('click', () => {
    SuccessSection.classList.remove('d-flex');
    SuccessSection.classList.add('d-none');
    MainSection.classList.remove('d-none');
    MainSection.classList.add('d-flex');
})