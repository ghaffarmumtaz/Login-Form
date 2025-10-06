let signinBtn = document.querySelector('.signInBtn');
let signupBtn = document.querySelector('.signUpBtn');
let namefield = document.querySelector('.nameField');
let title = document.querySelector('.title');
let underLine = document.querySelector('.underLine');
let text = document.querySelector('.text');

signinBtn.addEventListener('click', ()=>{
    namefield.style.display = 'none';
    title.innerHTML = 'Sign in';
    text.innerHTML = 'Forgot Password ';
    signinBtn.classList.remove('disable');
    signupBtn.classList.add('disable');
    underLine.style.transform = 'translateX(35px)';
});

signupBtn.addEventListener('click', ()=>{
    namefield.style.display = 'block';
    title.innerHTML = 'Sign Up';
    text.innerHTML = 'Password Suggestions ';
    signinBtn.classList.add('disable');
    signupBtn.classList.remove('disable');
    underLine.style.transform = 'translateX(0)';
});