const form = document.querySelector('.form__subscribe');
const formInput = document.querySelector('.footer__input');
const registrationButton = document.querySelector('.registration-button');
const registrationButtonGet = document.querySelector('.modal__registration-button');
const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal-close');
const modalForm = document.querySelector('.modal__form');
const modalInput = document.querySelector('.modal__input');
const overlay = document.querySelector('.overlay')

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const getEmailObject = {email: formInput.value}
    console.log(getEmailObject);
})

// показать модалку
registrationButton.addEventListener('click', () => {
    modal.classList.add('modal--showed');
    overlay.classList.add('overlay--showed')
})
// убрать модалку при нажатии на крестик и оверлей 
function closeModal() {
    modal.classList.remove('modal--showed');
    overlay.classList.remove('overlay--showed');
}
modalClose.addEventListener('click', closeModal)
overlay.addEventListener('click', closeModal)
// проверка валидации и получение формы в виде объекта, убрать модалку после отправки формы
let user;
modalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if(!modalForm.checkValidity()) {
        alert('Введите корректные данные');
        modalForm.reportValidity();
        return;
    } 
    const formData = new FormData(modalForm);
    const formDataValues = Object.fromEntries(formData);
    if(formDataValues.password !== formDataValues.passwordConfirm) {
        alert('Введите пароль еще раз');
        return;
    }
    delete formDataValues.password;
    delete formDataValues.passwordConfirm;
    user = {
        ...formDataValues,
        createdOn: new Date().toISOString()
    };
    saveToLocalBrauser(user)
    modalForm.reset()
    console.log(user);
    closeModal()
})
function saveToLocalBrauser(saver) {
    localStorage.setItem('currentUser', JSON.stringify(saver))
}