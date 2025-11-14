const inputpassword = document.getElementById('inputtext');

let passlength = 10;

document.getElementById("range").oninput = function () {
    passlength = this.value;
    document.getElementById("show").textContent = `Password Length:${passlength}`;
};

const upperCheck = document.getElementById("upper");
const lowerCheck = document.getElementById("lower");
const numCheck   = document.getElementById("number");
const symCheck   = document.getElementById("symbol");

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const Symbol = "!@#$%^&*()))_+=-₹";

function createpass() {
    let password = "";
    let store = "";

    if (upperCheck.checked){
    store += upperCase;
    }
    if (lowerCheck.checked){
    store += lowerCase;
    }
    if (numCheck.checked){
    store += number;
    }
    if (symCheck.checked){
    store += Symbol;
    }

    if (store === "") {
    store = upperCase + lowerCase + number + Symbol;
    }
    if (upperCheck.checked){
        password += upperCase[Math.floor(Math.random() * upperCase.length)];
    }
    if (lowerCheck.checked){
        password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    }
    if (numCheck.checked){
        password += number[Math.floor(Math.random() * number.length)];
    }
    if (symCheck.checked){
        password += Symbol[Math.floor(Math.random() * Symbol.length)];
    }
    while (password.length < passlength) {
        password += store[Math.floor(Math.random() * store.length)];
    }

    inputpassword.value = password;
}

function copyPass() {
    if (inputpassword.value === "") {
        alert("please generate password and select!");
        return;
    }
    inputpassword.select();
    document.execCommand('copy');
}
document.getElementById('Gen-btn').addEventListener("click", createpass);
document.getElementById("regen").addEventListener("click", createpass);
