const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const  copyBtn = document.getElementById("copy");
const generateBtn = document.getElementById("generate");

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower ="abcdefghijklmnopqrstuvwxyz";
const numbers ="0123456789";
const symbolChars ="!@#$%^&*()_+[]{}<>?/";

lengthEl.addEventListener("input", ()=>{
    lengthValue.textContent=lengthEl.value;
});

generateBtn.addEventListener("click",generatePassword);

function generatePassword(){
    let chars=""
    if (uppercase.checked) chars += upper;
    if (lowercase.checked) chars += lower;
    if (numbers.checked) chars += numbers;
    if (symbols.checked) chars+= symbolChars;

    if (chars === "") {
        alert ("Select at least one option!");
        return;
    }

    let password ="";
    for (let i =0; i<lengthEl.value;i++){
        password += chars [Math.floor(Math.random()*chars.length)];
    }

    passwordEl.value = password;





}
copyBtn.addEventListener("click",()=>{
    navigator.clipboard.writeText(passwordEl.value);
    setTimeout(()=>(copyBtn.textContent ="Copy"),1500);
});